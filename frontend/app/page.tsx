import Link from 'next/link';

export default function RootPage() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
        Welcome to Quiz Builder
      </h1>
      <p className="text-xl text-gray-600 mb-8 max-w-md">
        Create, manage, and preview custom quizzes with multiple question types.
      </p>
      <div className="flex gap-4">
        <Link
          href="/quizzes"
          className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
        >
          View All Quizzes
        </Link>
        <Link
          href="/create"
          className="px-8 py-3 bg-white text-blue-600 border border-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition"
        >
          Build a Quiz
        </Link>
      </div>
    </div>
  );
}