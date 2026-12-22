import React from 'react';
import { Link } from 'react-router-dom';
import { Terminal, BookOpen, Code2, Trophy, Rocket, ExternalLink, CheckCircle2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { COMPILER_URL } from '../services/supabase';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200 mb-4">
            <Terminal className="w-3.5 h-3.5" />
            ABOUT PYSTART
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Your Python Journey Starts Here.
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            PyStart is a structured, gamified Python learning platform built for school students, college learners, and career switchers starting from zero programming experience.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: BookOpen, title: '22 Structured Modules', desc: 'From Print & Variables to OOP, APIs, SQLite, and Testing.', color: 'bg-emerald-50 text-emerald-600' },
            { icon: Code2, title: 'Hands-On Practice', desc: 'Curated exercises across 8 core topics with hints & solutions.', color: 'bg-purple-50 text-purple-600' },
            { icon: Trophy, title: 'Gamified Progress', desc: 'Earn XP, level up, maintain streaks, and unlock 10 badges.', color: 'bg-amber-50 text-amber-600' },
            { icon: Rocket, title: '15 Mini-Projects', desc: 'Build calculators, games, trackers, and management systems.', color: 'bg-sky-50 text-sky-600' },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
                <div className={`w-11 h-11 rounded-xl ${item.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-bold text-slate-900 mb-1.5">{item.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xs space-y-5">
          <h2 className="text-2xl font-bold text-slate-900">How Code Execution Works</h2>
          <p className="text-slate-600 leading-relaxed">
            PyStart focuses on clear explanations, line-by-line breakdowns, interactive quizzes, and structured practice. When you are ready to write and run live Python code, PyStart connects you directly to the free{' '}
            <a href={COMPILER_URL} target="_blank" rel="noreferrer" className="text-emerald-600 font-semibold hover:underline inline-flex items-center gap-1">
              Programiz Online Python Compiler <ExternalLink className="w-3.5 h-3.5" />
            </a>{' '}
            in a new browser tab—no paid APIs or local setup required.
          </p>
          <ul className="grid sm:grid-cols-2 gap-3 pt-2">
            {[
              '100% free to learn with no hidden paywalls',
              'Progress saved securely in Supabase PostgreSQL',
              'Accessible on mobile, tablet, and desktop',
              'Designed for absolute beginners and self-learners',
            ].map((point) => (
              <li key={point} className="flex items-center gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                {point}
              </li>
            ))}
          </ul>
          <div className="pt-4 flex flex-wrap gap-3">
            <Link
              to="/register"
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
            >
              Create Free Account
            </Link>
            <Link
              to="/learning-path"
              className="px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-semibold transition-colors"
            >
              Browse Curriculum
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
