'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { quizApi, Question } from '@/services/api';

export default function CreateQuizPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [questions, setQuestions] = useState<Partial<Question>[]>([
    { type: 'input', content: '', options: [] }
  ]);

  const addQuestion = () => {
    setQuestions([...questions, { type: 'input', content: '', options: [] }]);
  };

  const removeQuestion = (index: number) => {
    setQuestions(questions.filter((_, i) => i !== index));
  };

  const updateQuestion = (index: number, field: keyof Question, value: any) => {
    const newQs = [...questions];
    newQs[index] = { ...newQs[index], [field]: value };
    setQuestions(newQs);
  };

  const addOption = (qIndex: number) => {
    const newQs = [...questions];
    const currentOptions = newQs[qIndex].options || [];
    newQs[qIndex].options = [...currentOptions, ''];
    setQuestions(newQs);
  };

  const updateOption = (qIndex: number, optIndex: number, value: string) => {
    const newQs = [...questions];
    const newOpts = [...(newQs[qIndex].options || [])];
    newOpts[optIndex] = value;
    newQs[qIndex].options = newOpts;
    setQuestions(newQs);
  };

  const removeOption = (qIndex: number, optIndex: number) => {
    const newQs = [...questions];
    newQs[qIndex].options = (newQs[qIndex].options || []).filter((_, i) => i !== optIndex);
    setQuestions(newQs);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await quizApi.create({ title, questions });
    router.push('/quizzes');
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">Create New Quiz</h1>
      <form onSubmit={handleSubmit} className="space-y-8">
        <input
          type="text"
          placeholder="Enter Quiz Title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="input-field text-xl font-semibold"
          required
        />

        {questions.map((q, qIndex) => (
          <div key={qIndex} className="p-6 border rounded-xl bg-white shadow-sm relative border-l-4 border-l-blue-500">
            <button 
              type="button" 
              onClick={() => removeQuestion(qIndex)}
              className="absolute top-4 right-4 text-gray-400 hover:text-red-500"
            >
              Remove Question
            </button>
            
            <div className="flex gap-4 mb-4 items-center">
              <span className="font-bold text-gray-400">#{qIndex + 1}</span>
              <select 
                value={q.type}
                onChange={(e) => updateQuestion(qIndex, 'type', e.target.value)}
                className="p-2 border rounded-md bg-gray-50 text-sm outline-none"
              >
                <option value="input">Text Input</option>
                <option value="boolean">True/False</option>
                <option value="checkbox">Multiple Choice (Checkboxes)</option>
              </select>
            </div>

            <input
              type="text"
              placeholder="Question Title (e.g. 'What is React?')"
              value={q.content}
              onChange={(e) => updateQuestion(qIndex, 'content', e.target.value)}
              className="input-field mb-4"
              required
            />

            {q.type === 'checkbox' && (
              <div className="mt-4 ml-6 space-y-3">
                <p className="text-sm font-medium text-gray-600">Answer Options:</p>
                {q.options?.map((opt, optIndex) => (
                  <div key={optIndex} className="flex gap-2 items-center">
                    <input type="checkbox" disabled className="rounded" />
                    <input
                      type="text"
                      placeholder={`Option ${optIndex + 1}`}
                      value={opt}
                      onChange={(e) => updateOption(qIndex, optIndex, e.target.value)}
                      className="flex-1 p-2 border-b focus:border-blue-500 outline-none text-sm"
                      required
                    />
                    <button 
                      type="button"
                      onClick={() => removeOption(qIndex, optIndex)}
                      className="text-gray-400 hover:text-red-500 px-2"
                    >
                      &times;
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() => addOption(qIndex)}
                  className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                >
                  + Add Option
                </button>
              </div>
            )}

            {q.type === 'boolean' && (
              <p className="text-sm text-gray-400 italic ml-2">Users will see True/False radio buttons.</p>
            )}
          </div>
        ))}

        <div className="flex gap-4 pt-4">
          <button 
            type="button" 
            onClick={addQuestion}
            className="px-6 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition font-medium"
          >
            + Add Question
          </button>
          <button 
            type="submit"
            className="btn-primary flex-1"
          >
            Save Quiz
          </button>
        </div>
      </form>
    </div>
  );
}