'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { quizApi, Quiz } from '@/services/api';
import Link from 'next/link';

export default function QuizDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [quiz, setQuiz] = useState<Quiz | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (params.id) {
            quizApi.getById(params.id as string)
                .then((data) => {
                    setQuiz(data);
                    setLoading(false);
                })
                .catch((err) => {
                    console.error('Error fetching quiz:', err);
                    setLoading(false);
                });
        }
    }, [params.id]);

    if (loading) return <div className="p-10 text-center">Loading quiz details...</div>;
    if (!quiz) return <div className="p-10 text-center text-red-500">Quiz not found.</div>;

    return (
        <div className="max-w-3xl mx-auto p-6">
            <Link
                href="/quizzes"
                className="text-blue-600 hover:underline mb-6 inline-block"
            >
                ← Back to Dashboard
            </Link>

            <header className="mb-8 border-b pb-4">
                <h1 className="text-4xl font-extrabold text-gray-900">{quiz.title}</h1>
                <p className="text-gray-500 mt-2">
                    Structure Preview — {quiz.questions?.length || 0} Questions
                </p>
            </header>

            <div className="space-y-8">
                {quiz.questions?.map((q, index) => (
                    <div key={q.id || index} className="p-6 border rounded-xl bg-white shadow-sm">
                        <div className="flex items-center gap-3 mb-4">
                            <span className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-700 font-bold rounded-full text-sm">
                                {index + 1}
                            </span>
                            <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 bg-gray-100 px-2 py-1 rounded">
                                {q.type}
                            </span>
                        </div>

                        <h3 className="text-xl font-medium text-gray-800 mb-4">
                            {q.content}
                        </h3>

                        <div className="mt-4 pointer-events-none opacity-70">
                            {q.type === 'boolean' && (
                                <div className="flex gap-4">
                                    <label className="flex items-center gap-2">
                                        <input type="radio" disabled className="w-4 h-4" /> True
                                    </label>
                                    <label className="flex items-center gap-2">
                                        <input type="radio" disabled className="w-4 h-4" /> False
                                    </label>
                                </div>
                            )}

                            {q.type === 'input' && (
                                <input
                                    type="text"
                                    disabled
                                    placeholder="Short answer text"
                                    className="w-full p-2 border border-dashed rounded bg-gray-50"
                                />
                            )}

                            {q.type === 'checkbox' && (
                                <div className="space-y-2">
                                    {JSON.parse((q.options as any) || '[]').length > 0 ? (
                                        JSON.parse((q.options as any) || '[]').map((opt: string, i: number) => (
                                            <label key={i} className="flex items-center gap-2">
                                                <input type="checkbox" disabled className="w-4 h-4" /> {opt}
                                            </label>
                                        ))
                                    ) : (
                                        <p className="text-sm italic text-gray-400">Multiple choice options placeholder</p>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {quiz.questions?.length === 0 && (
                <div className="text-center py-20 bg-gray-50 rounded-xl border-2 border-dashed">
                    <p className="text-gray-500">This quiz has no questions yet.</p>
                </div>
            )}
        </div>
    );
}