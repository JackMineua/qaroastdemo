'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { quizApi, Quiz } from '@/services/api';

export default function QuizListPage() {
    const [quizzes, setQuizzes] = useState<Quiz[]>([]);

    const loadQuizzes = async () => {
        const data = await quizApi.getAll();
        setQuizzes(data);
    };

    useEffect(() => { loadQuizzes(); }, []);

    const handleDelete = async (id: number) => {
        if (confirm('Are you sure?')) {
            await quizApi.delete(id);
            loadQuizzes();
        }
    };

    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Available Quizzes</h1>
                <Link href="/create" className="bg-green-600 text-white px-4 py-2 rounded-lg">
                    + Create Quiz
                </Link>
            </div>

            <div className="grid gap-4">
                {quizzes.map((quiz) => (
                    <div key={quiz.id} className="flex justify-between items-center p-4 border rounded-xl hover:shadow-md transition">
                        <Link href={`/quizzes/${quiz.id}`} className="flex-1">
                            <h2 className="text-xl font-semibold text-blue-600">{quiz.title}</h2>
                            <p className="text-gray-500">{quiz.questionsCount || 0} Questions</p>
                        </Link>
                        <button
                            onClick={() => handleDelete(quiz.id)}
                            className="ml-4 p-2 text-red-600 hover:bg-red-50 rounded"
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}