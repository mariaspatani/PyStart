# PyStart — Your Python Journey Starts Here

PyStart is a modern, responsive, gamified Python learning platform built with **React, Vite, Tailwind CSS, Framer Motion, Lucide React, React Router DOM, and Supabase**.

## Features

- **Animated Programming Landing Page**: Floating Python motifs, animated code terminal, 9 structured sections, sample testimonials, FAQ, and mobile-first navigation.
- **Full Supabase Authentication**: Email and password registration & login, immediate session creation, forgot/reset password flow, session persistence, and protected routes.
- **Complete 7-Level Python Curriculum**:
  - Level 1: Foundations (Intro, Variables & Data Types, Input/Output, Operators)
  - Level 2: Control Flow (Conditionals, Loops & Patterns)
  - Level 3: Data Structures (Strings, Lists, Tuples, Sets, Dictionaries)
  - Level 4: Modular Programming (Functions, Modules & Packages)
  - Level 5: Intermediate Python (Files, Exceptions, OOP, Iterators/Generators, Decorators/Dataclasses)
  - Level 6: Applied Python (Standard Libraries, APIs, SQLite, Testing & Debugging)
  - Level 7: 15 Guided Mini-Projects
- **Programming Practice Arena**: 53 exercises across 8 categories (Easy / Medium / Hard) with hints, attempt scratchpads, and toggleable reference solutions.
- **External Python Compiler Integration**: Seamless integration with the free [Programiz Online Python Compiler](https://www.programiz.com/python-programming/online-compiler/) in a new tab—no paid compiler APIs or keys required.
- **Interactive Module Quizzes**: Randomized quizzes for all 22 modules with instant explanations and saved quiz history.
- **Gamification & Progress Tracking**: Secure server-side PostgreSQL RPCs award XP (+25/lesson, +10/+20/+30/exercise, +100/module), track daily streaks, compute 6 ranks, and unlock 10 achievement badges without duplicate XP.

---

## Local Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and add your Supabase project URL and anon/publishable key:

```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-or-publishable-key
```

> **Security:** Never commit `.env` or any `service_role` secret key to GitHub. `.gitignore` excludes `.env` automatically.

### 3. Set Up Supabase Database & RLS

1. Open your [Supabase Dashboard](https://supabase.com/dashboard) and select your project.
2. Go to **SQL Editor** → **New Query**.
3. Copy the entire contents of [`supabase/schema.sql`](supabase/schema.sql) and click **Run**.
   This creates all 10 tables (`profiles`, `modules`, `lessons`, `lesson_progress`, `exercises`, `exercise_submissions`, `quiz_attempts`, `user_stats`, `achievements`, `user_achievements`), enables Row Level Security (RLS), seeds the 10 achievements, and creates secure `SECURITY DEFINER` RPC functions (`complete_lesson`, `complete_exercise`, `submit_quiz_attempt`, `record_daily_activity`, `unlock_project_achievement`) so XP cannot be forged from the client.
4. In **Authentication → Providers → Email**, disable **Confirm email** so new registrations create an active session immediately and redirect straight to `/dashboard`. Also configure your Site URL (`http://localhost:5173` for local dev, or your production URL) for password recovery links.

### 4. Run Development Server

```bash
npm run dev
```

### 5. Build for Production

```bash
npm run build
```

---

## Deployment (Vercel / Netlify)

- **Build Command:** `npm run build`
- **Output Directory:** `dist`
- **Environment Variables:** Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in your hosting provider's dashboard.
- **SPA Routing:** On Vercel or Netlify, configure rewrites so all routes fall back to `/index.html`.
