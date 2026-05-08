import { Sequelize, DataTypes, Model } from 'sequelize';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '../database.sqlite'),
  logging: false,
});

export class Quiz extends Model { }

Quiz.init({
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    title: { type: DataTypes.STRING, allowNull: false },
}, { sequelize, modelName: 'quiz' });


export class Question extends Model { }

Question.init({
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    type: { type: DataTypes.ENUM('boolean', 'input', 'checkbox'), allowNull: false },
    content: { type: DataTypes.TEXT, allowNull: false },
    options: { type: DataTypes.TEXT, defaultValue: '[]' },
}, { sequelize, modelName: 'question' });

Quiz.hasMany(Question, { onDelete: 'CASCADE' });
Question.belongsTo(Quiz);

export { sequelize };