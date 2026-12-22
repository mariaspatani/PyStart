import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, CheckCircle2, BookOpen, HelpCircle, ArrowRight, Clock } from 'lucide-react';
import AppShell from '../components/AppShell';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { levels, modules } from '../data/modules';
import { lessonsById } from '../data/lessons';

export default function LearningPath() {
  const { isAuthenticated } = useAuth();
  const { completedLessons } = useProgress();
  const [search, setSearch] = useState('');
  const [selectedLevel, setSelectedLevel] = useState('all');

  const filteredModules = modules.filter((mod) => {
    const matchesLevel = selectedLevel === 'all' || mod.level === Number(selectedLevel);
    const haystack = `${mod.title} ${mod.description} ${mod.topics.join(' ')}`.toLowerCase();
    const matchesSearch = haystack.includes(search.toLowerCase());
    return matchesLevel && matchesSearch;
  });

  const content = (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
            Complete Python Curriculum
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            6 Levels · 22 Modules · Step-by-Step
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Master Python from your very first <code className="text-emerald-700 font-semibold">print()</code> to OOP, APIs, SQLite, and Unit Testing.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search modules or topics..."
              aria-label="Search modules"
              className="pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm w-full sm:w-64 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            aria-label="Filter by level"
            className="px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="all">All Levels</option>
            {levels.map((lvl) => (
              <option key={lvl.id} value={lvl.id}>
                {lvl.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {filteredModules.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 text-slate-500">
          No modules matched “{search}”. Try another keyword or clear your filter.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {filteredModules.map((mod) => {
            const doneInMod = mod.lessonIds.filter((id) => completedLessons.includes(id)).length;
            const totalInMod = mod.lessonIds.length;
            const percent = totalInMod ? Math.round((doneInMod / totalInMod) * 100) : 0;

            return (
              <article
                key={mod.id}
                className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-extrabold">
                      MODULE {mod.number} · LEVEL {mod.level}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-400 font-medium">
                      <Clock className="w-3.5 h-3.5" /> {mod.duration}
                    </span>
                  </div>

                  <h3 className="text-lg font-extrabold text-slate-900">{mod.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{mod.description}</p>

                  {/* Lesson list */}
                  <div className="mt-4 space-y-2">
                    {mod.lessonIds.map((lesId) => {
                      const lesson = lessonsById[lesId];
                      if (!lesson) return null;
                      const isDone = completedLessons.includes(lesId);
                      return (
                        <Link
                          key={lesId}
                          to={`/lesson/${lesId}`}
                          className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50/70 border border-slate-200/60 transition-colors group"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {isDone ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            ) : (
                              <BookOpen className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 shrink-0" />
                            )}
                            <span className="text-xs font-semibold text-slate-800 truncate">
                              {lesson.title}
                            </span>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-600 shrink-0" />
                        </Link>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  {isAuthenticated && (
                    <div className="mb-3">
                      <div className="flex justify-between text-xs text-slate-500 mb-1">
                        <span>
                          {doneInMod} of {totalInMod} lessons completed
                        </span>
                        <span className="font-bold text-emerald-600">{percent}%</span>
                      </div>
                      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 rounded-full transition-all"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-3">
                    <Link
                      to={`/lesson/${mod.lessonIds[0]}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700"
                    >
                      {doneInMod > 0 ? 'Continue Module' : 'Start Module'} <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link
                      to={`/quiz/${mod.id}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold transition-colors"
                    >
                      <HelpCircle className="w-3.5 h-3.5" /> Module Quiz
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );

  if (isAuthenticated) {
    return <AppShell title="Learning Path">{content}</AppShell>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">{content}</main>
      <Footer />
    </div>
  );
}
