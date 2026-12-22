import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Terminal,
  Sparkles,
  ArrowRight,
  Brain,
  Globe,
  BarChart3,
  Cpu,
  CheckCircle2,
  BookOpen,
  Code2,
  Trophy,
  Flame,
  Zap,
  Award,
  ChevronDown,
  Play,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';

const CODE_LINES = [
  'print("Hello, World!")',
  'name = "Future Developer"',
  'print(name)',
];

const WHY_PYTHON = [
  {
    icon: Sparkles,
    title: 'Beginner-Friendly Syntax',
    desc: 'Reads almost like plain English, making it the ideal first programming language.',
    color: 'bg-emerald-50 text-emerald-600 border-emerald-200/60',
  },
  {
    icon: Brain,
    title: 'AI & Machine Learning',
    desc: 'Powers modern neural networks, LLMs, computer vision, and intelligent systems.',
    color: 'bg-purple-50 text-purple-600 border-purple-200/60',
  },
  {
    icon: Globe,
    title: 'Web Development',
    desc: 'Build fast, scalable backends and APIs with Django, Flask, and FastAPI.',
    color: 'bg-sky-50 text-sky-600 border-sky-200/60',
  },
  {
    icon: BarChart3,
    title: 'Data Science & Analytics',
    desc: 'Analyze millions of rows, visualize trends, and uncover insights effortlessly.',
    color: 'bg-amber-50 text-amber-600 border-amber-200/60',
  },
  {
    icon: Cpu,
    title: 'Everyday Automation',
    desc: 'Automate repetitive file handling, spreadsheets, emails, and daily workflows.',
    color: 'bg-rose-50 text-rose-600 border-rose-200/60',
  },
];

const HOW_IT_WORKS = [
  { step: '01', title: 'Learn Concepts', desc: 'Bite-sized explanations with clear syntax and zero jargon.' },
  { step: '02', title: 'Understand Examples', desc: 'Line-by-line code breakdowns and expected outputs.' },
  { step: '03', title: 'Practise Coding', desc: 'Run programs directly in the Programiz Online Python Compiler.' },
  { step: '04', title: 'Solve Challenges', desc: 'Tackle Easy, Medium, and Hard exercises with hints.' },
  { step: '05', title: 'Track Progress', desc: 'Earn XP, build daily streaks, and unlock achievement badges.' },
];

const CURRICULUM_PREVIEW = [
  { level: 'Level 1', title: 'Python Foundations', modules: '4 Modules', desc: 'Intro, Variables, Data Types, Input/Output & Operators.', color: 'from-emerald-500 to-teal-600' },
  { level: 'Level 2', title: 'Decisions & Loops', modules: '2 Modules', desc: 'if/elif/else branching, for/while loops & patterns.', color: 'from-teal-500 to-cyan-600' },
  { level: 'Level 3', title: 'Data Structures', modules: '5 Modules', desc: 'Strings, Lists, Tuples, Sets & Dictionaries.', color: 'from-purple-500 to-indigo-600' },
  { level: 'Level 4', title: 'Functions & Modules', modules: '2 Modules', desc: 'Parameters, *args/**kwargs, Lambdas, Recursion & pip.', color: 'from-indigo-500 to-blue-600' },
  { level: 'Level 5', title: 'Intermediate Python', modules: '5 Modules', desc: 'Files, Exceptions, OOP, Iterators, Generators & Decorators.', color: 'from-slate-700 to-slate-900' },
  { level: 'Level 6 & 7', title: 'APIs, DBs & Projects', modules: '4 Modules + 15 Projects', desc: 'Standard library, HTTP APIs, SQLite, Testing & Mini-Projects.', color: 'from-emerald-600 to-slate-900' },
];

const PRACTICE_PREVIEW = [
  { title: 'Even or Odd Checker', topic: 'Conditionals', difficulty: 'Easy', xp: 10, prompt: 'Read an integer and print whether it is Even or Odd.' },
  { title: 'Palindrome String', topic: 'Strings', difficulty: 'Medium', xp: 20, prompt: 'Check if a given word reads the same forwards and backwards.' },
  { title: 'Bank Account Class', topic: 'OOP', difficulty: 'Hard', xp: 30, prompt: 'Create a class with deposit, withdraw, and balance methods.' },
];

const SAMPLE_TESTIMONIALS = [
  {
    name: 'Aarav Patel',
    role: 'High School Student (Sample)',
    quote: 'The line-by-line explanations finally made loops and functions click for me. Earning XP kept me coming back every evening.',
  },
  {
    name: 'Maya Lin',
    role: 'Biology Undergraduate (Sample)',
    quote: 'I had zero coding background. Starting with print() and building up to data files and mini-projects felt completely natural.',
  },
  {
    name: 'Daniel Brooks',
    role: 'Operations Analyst (Sample)',
    quote: 'Having structured exercises right next to an instant online compiler meant I could practice from any laptop without setup headaches.',
  },
];

const FAQS = [
  {
    q: 'Do I need any prior programming experience?',
    a: 'Not at all! PyStart starts from "What is programming?" and walks you step-by-step through variables, loops, functions, OOP, and real projects.',
  },
  {
    q: 'Do I have to install Python on my computer first?',
    a: 'No installation is required to start. PyStart integrates with the free Programiz Online Python Compiler in a new tab so you can run code immediately.',
  },
  {
    q: 'Is my learning progress saved?',
    a: 'Yes! When you create a free PyStart account, your completed lessons, exercises, quiz scores, XP, streaks, and badges are saved securely in Supabase.',
  },
  {
    q: 'Is PyStart completely free?',
    a: 'Yes. PyStart uses zero paid compiler APIs and provides all 22 learning modules, quizzes, practice exercises, and 15 mini-projects for free.',
  },
];

export default function LandingPage() {
  const { isAuthenticated } = useAuth();
  const shouldReduceMotion = useReducedMotion();
  const [typedLines, setTypedLines] = useState(shouldReduceMotion ? CODE_LINES.length : 0);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setTypedLines(CODE_LINES.length);
      return;
    }
    const timer = setInterval(() => {
      setTypedLines((prev) => (prev < CODE_LINES.length ? prev + 1 : prev));
    }, 650);
    return () => clearInterval(timer);
  }, [shouldReduceMotion]);

  const floatTransition = (duration, delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          y: [0, -10, 0],
          transition: { duration, repeat: Infinity, ease: 'easeInOut', delay },
        };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-emerald-50/30 to-slate-50 pt-12 pb-20 lg:pt-20 lg:pb-28 border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <motion.div
              className="lg:col-span-6 space-y-6"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold tracking-wide">
                <Sparkles className="w-3.5 h-3.5" />
                YOUR PYTHON JOURNEY STARTS HERE
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-slate-900 tracking-tight leading-[1.1]">
                Learn Python.{' '}
                <span className="text-emerald-600">Build Skills.</span>{' '}
                <span className="text-slate-800">Create Possibilities.</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                Start your programming journey with simple lessons, hands-on practice and exciting coding challenges. No previous experience required.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  to={isAuthenticated ? '/dashboard' : '/register'}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5"
                >
                  Start Learning
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/learning-path"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm border border-slate-200 shadow-xs transition-all"
                >
                  <BookOpen className="w-4 h-4 text-emerald-600" />
                  Explore Courses
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-6 pt-3 text-xs font-medium text-slate-500">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 22 Structured Modules
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 50+ Practice Exercises
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> 15 Guided Mini-Projects
                </span>
              </div>
            </motion.div>

            {/* Animated Hero Illustration */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              <div className="relative w-full max-w-lg">
                {/* Decorative floating elements */}
                <motion.div
                  animate={floatTransition(4, 0)}
                  className="hidden sm:flex absolute -top-6 -left-4 z-20 px-3.5 py-2 rounded-2xl bg-white border border-slate-200 shadow-lg items-center gap-2"
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-xs">
                    Py
                  </div>
                  <span className="text-xs font-bold text-slate-800">Python 3.12</span>
                </motion.div>

                <motion.div
                  animate={floatTransition(4.5, 0.6)}
                  className="hidden sm:flex absolute -top-4 right-4 z-20 px-3 py-2 rounded-xl bg-purple-600 text-white font-mono text-xs font-bold shadow-lg"
                >
                  {'{ }'}
                </motion.div>

                <motion.div
                  animate={floatTransition(5, 1.1)}
                  className="hidden sm:flex absolute -bottom-5 -left-2 z-20 px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 font-mono text-xs font-bold shadow-lg items-center gap-1.5"
                >
                  <span className="text-emerald-600">∑</span> + % ==
                </motion.div>

                <motion.div
                  animate={floatTransition(4.2, 0.3)}
                  className="hidden sm:flex absolute -bottom-4 right-2 z-20 px-3.5 py-2 rounded-2xl bg-slate-900 text-emerald-400 text-xs font-semibold shadow-xl items-center gap-2 border border-slate-700"
                >
                  <Zap className="w-3.5 h-3.5 fill-emerald-400" />
                  +25 XP Earned
                </motion.div>

                {/* Laptop / Code Editor Mockup */}
                <div className="relative rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl overflow-hidden">
                  <div className="h-10 px-4 bg-slate-800/90 border-b border-slate-700/80 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full bg-rose-400" />
                      <span className="w-3 h-3 rounded-full bg-amber-400" />
                      <span className="w-3 h-3 rounded-full bg-emerald-400" />
                    </div>
                    <span className="text-[11px] font-mono text-slate-400">hello_world.py</span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-emerald-400">
                      <Play className="w-2.5 h-2.5 fill-emerald-400" /> Run
                    </span>
                  </div>

                  <div className="p-6 font-mono text-sm sm:text-base space-y-2.5 min-h-[168px]">
                    {CODE_LINES.map((line, idx) => (
                      <motion.div
                        key={line}
                        initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
                        animate={{
                          opacity: idx < typedLines ? 1 : 0.15,
                          x: idx < typedLines ? 0 : -8,
                        }}
                        transition={{ duration: 0.3 }}
                        className="flex items-center gap-4"
                      >
                        <span className="text-slate-600 select-none text-xs w-4">{idx + 1}</span>
                        <span className="text-emerald-300">
                          {line}
                          {idx === Math.min(typedLines - 1, CODE_LINES.length - 1) && (
                            <span className="inline-block w-2 h-4 ml-1 bg-emerald-400 align-middle animate-pulse" />
                          )}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Animated Terminal Output */}
                  <div className="bg-slate-950/90 border-t border-slate-800 px-6 py-4 font-mono text-xs sm:text-sm">
                    <div className="text-[10px] uppercase tracking-wider text-slate-500 mb-1.5 flex items-center gap-1.5">
                      <Terminal className="w-3 h-3 text-emerald-400" /> Terminal Output
                    </div>
                    <div className="text-slate-200 space-y-1">
                      <div>Hello, World!</div>
                      <div className="text-emerald-400">Future Developer</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1. WHY LEARN PYTHON */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">Why Python?</span>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900">One Language. Endless Doors.</h2>
          <p className="mt-3 text-slate-600">
            Python is the #1 recommended language for beginners and one of the most in-demand skills across tech.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {WHY_PYTHON.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: idx * 0.06 }}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-4 ${item.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 text-base mb-1.5">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 2. HOW PYSTART WORKS */}
      <section className="py-20 bg-white border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-purple-600">How PyStart Works</span>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900">A Proven 5-Step Learning Loop</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl p-6 bg-slate-50 border border-slate-200/80 hover:border-emerald-300 transition-colors"
              >
                <span className="text-xs font-extrabold font-mono text-emerald-600 bg-emerald-100/80 px-2.5 py-1 rounded-lg">
                  STEP {item.step}
                </span>
                <h3 className="mt-4 font-bold text-slate-900 text-base">{item.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. LEARNING PATH PREVIEW */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">Complete Curriculum</span>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900">From Absolute Beginner to Confident Builder</h2>
          </div>
          <Link
            to="/learning-path"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-600 hover:text-emerald-700"
          >
            View all 22 modules <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CURRICULUM_PREVIEW.map((mod) => (
            <div
              key={mod.level}
              className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:-translate-y-1 transition-all"
            >
              <div className="flex items-center justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${mod.color}`}>
                  {mod.level}
                </span>
                <span className="text-xs font-semibold text-slate-500">{mod.modules}</span>
              </div>
              <h3 className="font-bold text-lg text-slate-900">{mod.title}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{mod.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. PROGRAMMING PRACTICE PREVIEW & 5. GAMIFICATION PREVIEW */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Practice Preview */}
          <div>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Hands-On Practice</span>
                <h2 className="mt-2 text-3xl font-extrabold">Practice Challenges at Every Step</h2>
                <p className="mt-2 text-slate-400 text-sm max-w-xl">
                  Attempt problems first, check hints when stuck, run your code in Programiz, and reveal detailed solutions after trying.
                </p>
              </div>
              <Link
                to="/practice"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-400 hover:text-emerald-300"
              >
                Explore Practice Arena <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {PRACTICE_PREVIEW.map((ex) => (
                <div
                  key={ex.title}
                  className="rounded-2xl bg-slate-800/80 border border-slate-700 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-semibold text-emerald-400">{ex.topic}</span>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-700 text-slate-200">
                        {ex.difficulty}
                      </span>
                    </div>
                    <h3 className="font-bold text-lg text-white">{ex.title}</h3>
                    <p className="mt-2 text-sm text-slate-300">{ex.prompt}</p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-slate-700/80 flex items-center justify-between text-xs">
                    <span className="text-amber-400 font-bold flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5 fill-amber-400" /> +{ex.xp} XP
                    </span>
                    <Link to="/practice" className="text-emerald-400 font-semibold hover:underline">
                      Try Problem →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Gamification Preview */}
          <div className="grid lg:grid-cols-12 gap-10 items-center bg-slate-800/60 border border-slate-700/80 rounded-3xl p-8 sm:p-10">
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-purple-400">Gamified Learning</span>
              <h2 className="text-3xl font-extrabold">Stay Motivated with XP, Streaks & Badges</h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Every completed lesson (+25 XP), solved exercise (+10 to +30 XP), and finished module (+100 XP) levels you up from{' '}
                <strong className="text-white">Python Beginner</strong> to <strong className="text-emerald-400">Python Master</strong>.
              </p>
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="bg-slate-900/80 rounded-2xl p-4 border border-slate-700">
                  <Flame className="w-5 h-5 text-amber-400 mb-1.5" />
                  <div className="font-bold text-lg">Daily Streaks</div>
                  <div className="text-xs text-slate-400">Build consistency</div>
                </div>
                <div className="bg-slate-900/80 rounded-2xl p-4 border border-slate-700">
                  <Trophy className="w-5 h-5 text-emerald-400 mb-1.5" />
                  <div className="font-bold text-lg">10 Badges</div>
                  <div className="text-xs text-slate-400">Unlock milestones</div>
                </div>
                <div className="bg-slate-900/80 rounded-2xl p-4 border border-slate-700">
                  <Layers className="w-5 h-5 text-purple-400 mb-1.5" />
                  <div className="font-bold text-lg">6 Ranks</div>
                  <div className="text-xs text-slate-400">Level up skills</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              {[
                { icon: Sparkles, title: 'First Login', xp: '+10 XP', color: 'text-emerald-400 bg-emerald-500/10' },
                { icon: BookOpen, title: 'First Lesson', xp: '+15 XP', color: 'text-sky-400 bg-sky-500/10' },
                { icon: Code2, title: 'First Program', xp: '+15 XP', color: 'text-purple-400 bg-purple-500/10' },
                { icon: Award, title: 'Module Master', xp: '+50 XP', color: 'text-amber-400 bg-amber-500/10' },
              ].map((badge) => {
                const Icon = badge.icon;
                return (
                  <div key={badge.title} className="bg-slate-900 border border-slate-700 rounded-2xl p-4 flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${badge.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-bold text-sm text-white">{badge.title}</div>
                      <div className="text-xs text-emerald-400 font-semibold">{badge.xp}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. SAMPLE TESTIMONIALS */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
            Sample Learner Stories (Demo)
          </span>
          <h2 className="mt-2 text-3xl font-extrabold text-slate-900">Designed for Every Kind of Beginner</h2>
          <p className="mt-2 text-xs text-slate-500">
            Note: The stories below are sample/demo illustrations representing our target learners.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {SAMPLE_TESTIMONIALS.map((t) => (
            <div key={t.name} className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
              <p className="text-sm text-slate-600 leading-relaxed italic">“{t.quote}”</p>
              <div className="mt-5 pt-4 border-t border-slate-100">
                <div className="font-bold text-sm text-slate-900">{t.name}</div>
                <div className="text-xs text-slate-500">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. FAQ SECTION */}
      <section className="py-20 bg-white border-t border-slate-200/80">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-purple-600">FAQ</span>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => (
              <div key={faq.q} className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50/50">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-slate-900 hover:bg-slate-50"
                  aria-expanded={openFaq === idx}
                >
                  {faq.q}
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`}
                  />
                </button>
                {openFaq === idx && (
                  <div className="px-5 pb-4 text-sm text-slate-600 leading-relaxed">{faq.a}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-r from-emerald-600 via-teal-600 to-slate-900 p-10 sm:p-14 text-center text-white shadow-xl">
          <ShieldCheck className="w-10 h-10 text-emerald-200 mx-auto mb-4" />
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Your first Python program is just one click away.
          </h2>
          <p className="mt-3 text-emerald-100 max-w-xl mx-auto text-sm sm:text-base">
            Create your free account to track your XP, unlock achievements, and master Python at your own pace.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to={isAuthenticated ? '/dashboard' : '/register'}
              className="px-7 py-3.5 rounded-2xl bg-white text-emerald-800 font-bold text-sm shadow-lg hover:bg-emerald-50 transition-colors"
            >
              {isAuthenticated ? 'Go to Dashboard' : 'Get Started Free'}
            </Link>
            <Link
              to="/playground"
              className="px-7 py-3.5 rounded-2xl bg-slate-900/50 border border-white/20 text-white font-bold text-sm hover:bg-slate-900/70 transition-colors"
            >
              Open Code Playground
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
