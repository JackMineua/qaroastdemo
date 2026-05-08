import express from 'express';
import cors from 'cors';
import { Quiz, Question, sequelize } from './models.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/quizzes', async (req, res) => {
  const quizzes = await Quiz.findAll({
    include: [{ model: Question, attributes: [] }],
    attributes: { 
      include: [[sequelize.fn("COUNT", sequelize.col("questions.id")), "questionsCount"]] 
    },
    group: ['quiz.id']
  });
  res.json(quizzes);
});

app.post('/quizzes', async (req, res) => {
  const { title, questions } = req.body;
  const quiz = await Quiz.create({ title });
  if (questions) {
    const quizId = quiz.get('id') as number;
    for (const q of questions) {
      await Question.create({ ...q, quizId, options: JSON.stringify(q.options || []) });
    }
  }
  res.status(201).json(quiz);
});

app.get('/quizzes/:id', async (req, res) => {
  const quiz = await Quiz.findByPk(req.params.id, { include: [Question] });
  if (!quiz) return res.status(404).send('Not found');
  res.json(quiz);
});

app.delete('/quizzes/:id', async (req, res) => {
  await Quiz.destroy({ where: { id: req.params.id } });
  res.status(204).send();
});

sequelize.sync().then(() => app.listen(4000, () => console.log('Backend on port 4000')));