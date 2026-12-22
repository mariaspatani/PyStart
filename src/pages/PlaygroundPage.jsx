import React from 'react';
import { Link } from 'react-router-dom';
import { Terminal, ExternalLink, ArrowLeft, CheckCircle2, Code2, Sparkles } from 'lucide-react';
import AppShell from '../components/AppShell';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { COMPILER_URL } from '../services/supabase';
import { exercises } from '../data/exercises';

export default function PlaygroundPage() {
  const { isAuthenticated } = useAuth();
  const sampleExercises = exercises.slice(0, 6);

  const content = (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
            External Python Compiler
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            PyStart Code Playground
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Write and run live Python 3 programs using the free Programiz Online Python Compiler in a new browser tab.
          </p>
        </div>

        <Link
          to="/learning-path"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Learning Path
        </Link>
      </div>

      {/* Main Compiler Launch Card */}
      <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 text-white p-7 sm:p-10 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3 max-w-xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" /> Free · No API Keys · Instant Python 3
          </div>
          <h3 className="text-2xl font-extrabold">Launch Programiz Online Python Compiler</h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            PyStart does not run Python inside the page. Clicking the button opens Programiz’s official online Python compiler in a new tab so you can code, test inputs, and see real output immediately.
          </p>
        </div>

        <a
          href={COMPILER_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm shadow-lg shrink-0 transition-all"
        >
          <Terminal className="w-5 h-5" />
          Open Online Python Compiler
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>

      {/* Instructions + Practice Questions side-by-side */}
      <div className="grid lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <h3 className="font-bold text-lg text-slate-900">How to Write & Run Programs</h3>
          <ol className="space-y-3 text-sm text-slate-600">
            {[
              'Click "Open Online Python Compiler" above to open Programiz in a new tab.',
              'Clear the default starter code or edit it in the left editor pane.',
              'Type or paste your Python solution from any PyStart lesson or exercise.',
              'Click the blue "Run" button at the top of Programiz.',
              'If your code uses input(), type your input into the right terminal pane and press Enter.',
              'Return to PyStart to mark your lesson or exercise as completed and claim XP!',
            ].map((step, i) => (
              <li key={step} className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
          <div className="pt-2 text-xs text-slate-500 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            Compiler URL:{' '}
            <a href={COMPILER_URL} target="_blank" rel="noreferrer" className="text-emerald-600 underline truncate">
              programiz.com/python-programming/online-compiler
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-lg text-slate-900 flex items-center gap-2">
              <Code2 className="w-5 h-5 text-emerald-600" /> Quick Practice Prompts
            </h3>
            <Link to="/practice" className="text-xs font-bold text-emerald-600 hover:underline">
              All {exercises.length} problems →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {sampleExercises.map((ex) => (
              <Link
                key={ex.id}
                to={`/practice/${ex.id}`}
                className="p-4 rounded-xl bg-slate-50 hover:bg-emerald-50/70 border border-slate-200/70 transition-colors"
              >
                <div className="flex items-center justify-between text-[11px] font-bold mb-1">
                  <span className="text-purple-600">{ex.topic}</span>
                  <span className="text-amber-600">+{ex.xp} XP</span>
                </div>
                <div className="font-bold text-sm text-slate-900">{ex.title}</div>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2">{ex.statement}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  if (isAuthenticated) {
    return <AppShell title="Code Playground">{content}</AppShell>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1 px-4 sm:px-6 lg:px-8 py-12">{content}</main>
      <Footer />
    </div>
  );
}
