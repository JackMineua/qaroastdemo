import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css"; 
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Quiz Builder",
  description: "Create and manage your custom quizzes",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 min-h-screen`}>
        <nav className="bg-white border-b sticky top-0 z-10">
          <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
            <Link href="/quizzes" className="text-xl font-bold text-blue-600">
              QuizBuilder
            </Link>
            <div className="space-x-6 text-sm font-medium">
              <Link href="/quizzes" className="text-gray-600 hover:text-blue-600">
                Dashboard
              </Link>
              <Link href="/create" className="text-gray-600 hover:text-blue-600">
                Create Quiz
              </Link>
            </div>
          </div>
        </nav>
        <main className="max-w-5xl mx-auto py-8">
          {children}
        </main>
      </body>
    </html>
  );
}