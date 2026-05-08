Quiz Builder
Quick Start
1. Backend (Express + Sequelize)

Bash
cd backend
npm install
npm run dev
Database: SQLite (automatic setup). database.sqlite is generated on start.

URL: http://localhost:4000

2. Frontend (Next.js)

Bash
cd frontend
npm install
# Ensure .env.local has NEXT_PUBLIC_API_URL=http://localhost:4000
npm run dev
URL: http://localhost:3000

Database Setup
No manual setup required. Sequelize automatically creates the tables and the SQLite file upon the first launch. To reset the database, simply delete backend/database.sqlite.

Creating a Sample Quiz
Navigate to http://localhost:3000/create.

Enter a title (e.g., "JS Basics").

Click "+ Add Question".

Select a type: Boolean (True/False), Input (Text), or Checkbox (Multiple Choice).

Enter your question text and click "Save Quiz".

View and manage your quiz on the /quizzes dashboard.