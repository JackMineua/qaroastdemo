const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export interface Question {
    id?: number;
    type: 'boolean' | 'input' | 'checkbox';
    content: string;
    options?: string[];
}

export interface Quiz {
    id: number;
    title: string;
    questionsCount?: number;
    questions?: Question[];
}

export const quizApi = {
    async getAll(): Promise<Quiz[]> {
        const res = await fetch(`${API_BASE}/quizzes`);
        return res.json();
    },
    async getById(id: string): Promise<Quiz> {
        const res = await fetch(`${API_BASE}/quizzes/${id}`);
        return res.json();
    },
    async create(data: { title: string; questions: Partial<Question>[] }) {
        return fetch(`${API_BASE}/quizzes`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
    },
    async delete(id: number) {
        return fetch(`${API_BASE}/quizzes/${id}`, { method: 'DELETE' });
    }
};