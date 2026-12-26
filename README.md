<h1 align="center">🐍 PyStart – Your Python Journey Starts Here!</h1>

<p align="center">
  <strong>Learn Python. Build Skills. Create Possibilities.</strong>
</p>

<p align="center">
  An interactive, gamified Python learning platform designed to help everyone learn programming from absolute beginner to advanced level.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
</p>

---

## 📌 About PyStart

PyStart is a beginner-friendly Python learning platform that makes programming simple, interactive, and enjoyable.

Whether someone is writing their first Python program or exploring advanced programming concepts, PyStart provides structured lessons, practical exercises, quizzes, and hands-on challenges to support their learning journey.

Instead of simply reading programming tutorials, learners can understand concepts, practise problems, and track their progress through a gamified learning experience.

**Our Mission:** Make Python programming accessible to everyone, regardless of their technical background.

---

## ✨ Key Features

### 📚 Structured Python Learning

- Organised learning modules from beginner to advanced.
- Easy-to-understand explanations.
- Python syntax and code examples.
- Expected program outputs.
- Step-by-step concept explanations.

### 💻 Programming Practice

- Topic-wise programming exercises.
- Beginner, intermediate, and advanced challenges.
- Input/output-based questions.
- Hints and reference solutions.
- Practical coding problems.

### 🎯 Interactive Quizzes

- Multiple-choice questions.
- Predict-the-output questions.
- Find-the-error challenges.
- Instant feedback and explanations.
- Quiz scores and learning assessments.

### 🏆 Gamified Learning

- XP and experience points.
- Learning levels.
- Daily learning streaks.
- Achievement badges.
- Lesson completion tracking.
- Progress indicators.

### 👤 User Authentication

- Email and password registration.
- Secure login and logout.
- Password recovery.
- Personalised learning dashboard.
- Saved learning progress.

### 🚀 Python Code Playground

- Integrated access to an external online Python compiler.
- Write and execute Python programs.
- Experiment with code while learning.
- No paid compiler API required.

---

## 📖 Python Learning Curriculum

PyStart covers the following major Python topics:

| Level | Topics |
| :--- | :--- |
| 1. Foundations | Introduction, Syntax, Variables, Data Types, Input/Output |
| 2. Fundamentals | Operators, Conditions, Loops |
| 3. Data Structures | Strings, Lists, Tuples, Sets, Dictionaries |
| 4. Functions | Functions, Arguments, Recursion, Modules, Packages |
| 5. Intermediate Python | File Handling, Exceptions, OOP |
| 6. Advanced Python | Iterators, Generators, Decorators, Comprehensions |
| 7. Practical Python | Libraries, APIs, Databases, Testing and Debugging |
| 8. Projects | Real-world beginner and intermediate Python projects |

---

## 🧩 Programming Practice

Practice programming through problems organised by topic and difficulty.

Some example challenges include:

- Hello World
- Simple Calculator
- Even or Odd Number
- Largest of Three Numbers
- Prime Number Checker
- Fibonacci Series
- Factorial Calculator
- Palindrome Checker
- Number Guessing Game
- Student Grade Calculator
- List Operations
- String Manipulation
- Function-based Problems
- Object-Oriented Programming Exercises

---

## 🛠️ Technology Stack

| Technology | Purpose |
| :--- | :--- |
| React.js | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| Tailwind CSS / CSS | User interface styling |
| Framer Motion | UI animations |
| React Router | Page navigation |
| Lucide React | Icons |
| Supabase | Authentication and database |
| Programiz | External Python compiler |

---

## 📂 Project Structure

```text
PyStart/
├── src/
│   ├── components/
│   │   ├── AppShell.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   └── ProtectedRoute.jsx
│   │
│   ├── context/
│   │   ├── AuthContext.jsx
│   │   └── ProgressContext.jsx
│   │
│   ├── data/
│   │   ├── exercises.js
│   │   ├── lessons.js
│   │   ├── lessonsPart1.js
│   │   ├── lessonsPart2.js
│   │   ├── modules.js
│   │   ├── projects.js
│   │   └── quizzes.js
│   │
│   ├── pages/
│   │   ├── AboutPage.jsx
│   │   ├── AchievementsPage.jsx
│   │   ├── Dashboard.jsx
│   │   ├── ExerciseDetailPage.jsx
│   │   ├── ForgotPasswordPage.jsx
│   │   ├── LandingPage.jsx
│   │   ├── LearningPath.jsx
│   │   ├── LessonPage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── PlaygroundPage.jsx
│   │   ├── PracticePage.jsx
│   │   ├── ProfilePage.jsx
│   │   ├── ProjectsPage.jsx
│   │   ├── QuizPage.jsx
│   │   ├── QuizzesPage.jsx
│   │   ├── RegisterPage.jsx
│   │   └── ResetPasswordPage.jsx
│   │
│   ├── services/
│   │   ├── authService.js
│   │   ├── progressService.js
│   │   └── supabase.js
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── supabase/
│   └── schema.sql
│
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Installation and Setup

### Prerequisites

- Node.js
- npm
- Git
- Supabase account

### 1. Clone the Repository

```bash
git clone https://github.com/mariaspatani/PyStart.git
```

### 2. Navigate to the Project

```bash
cd PyStart
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root and add your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

Get these values from your Supabase project settings.

> **Important:** Never commit your actual `.env` file or service-role keys to GitHub.

### 5. Configure Supabase

1. Create a Supabase project.
2. Configure email/password authentication.
3. Disable email confirmation if immediate registration is desired.
4. Open the SQL Editor.
5. Execute the SQL script provided in `supabase/schema.sql`.
6. Configure the required database tables and Row Level Security policies.

### 6. Run the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

### 7. Build for Production

```bash
npm run build
```

To preview the production build:

```bash
npm run preview
```

---

## 🔐 Authentication

PyStart uses Supabase Authentication for user account management.

Supported authentication features:

- Email and password registration.
- Email and password login.
- User sessions.
- Password recovery.
- Logout.
- Protected application routes.

Email confirmation is configured according to the project's Supabase authentication settings.

---

## 🌐 Online Python Compiler

PyStart provides access to an external Python compiler:

- [Programiz Online Python Compiler](https://www.programiz.com/python-programming/online-compiler/)

Learners can write and execute Python programs using the external compiler without requiring a paid compiler API integration.

---

## 🚀 Deployment

PyStart can be deployed using platforms such as:

- [Vercel](https://vercel.com/)
- [Netlify](https://www.netlify.com/)

Configure the required Supabase environment variables in the deployment platform before publishing.

---

## 🎯 Project Goals

- Make programming easier for beginners.
- Encourage learning through practical coding.
- Build problem-solving and logical thinking skills.
- Make programming education interactive and engaging.
- Provide a structured pathway from Python basics to advanced concepts.

---

## 🔮 Future Enhancements

- More advanced programming challenges.
- Additional Python projects.
- Improved learning analytics.
- Expanded achievement system.
- More interactive assessments.
- Additional programming language learning paths.

---

## 👩‍💻 Author

**Maria S. Patani**

- GitHub: [@mariaspatani](https://github.com/mariaspatani)
- Project Repository: [PyStart](https://github.com/mariaspatani/PyStart)

---

<p align="center">
  <strong>🐍 Start Small. Code More. Grow with PyStart!</strong>
</p>

<p align="center">
  Made with ❤️ for aspiring programmers.
</p>
