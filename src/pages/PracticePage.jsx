import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, CheckCircle2, Zap, ArrowRight, Code2, ExternalLink } from 'lucide-react';
import AppShell from '../components/AppShell';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { exerciseCategories, exercises } from '../data/exercises';
import { COMPILER_URL } from '../services/supabase';

const DIFFICULTY_STYLES = {
  Easy: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Medium: 'bg-amber-50 text-amber-700 border-amber-200',
  Hard: 'bg-rose-50 text-rose-700 border-rose-200',
};

export default function PracticePage() {
  const { isAuthenticated } = useAuth();
  const { completedExercises } = useProgress();
  const [search, setSearch] = useState('');
  const [topic, setTopic] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = exercises.filter((ex) => {
    const isDone = completedExercises.includes(ex.id);
    const matchesSearch = `${ex.title} ${ex.statement} ${ex.topic}`
      .toLowerCase()
      .includes(search.toLowerCase());
    const matchesTopic = topic === 'All' || ex.topic === topic;
    const matchesDiff = difficulty === 'All' || ex.difficulty === difficulty;
    const matchesStatus =
      statusFilter === 'All' ||
      (statusFilter === 'Completed' && isDone) ||
      (statusFilter === 'Pending' && !isDone);
    return matchesSearch && matchesTopic && matchesDiff && matchesStatus;
  });

  const content = (
    <div className="space-y-7">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
            Programming Practice Arena
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            {exercises.length} Hands-On Python Challenges
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Attempt each problem in the online Python compiler first, use hints if needed, and reveal the solution after trying.
          </p>
        </div>

        <a
          href={COMPILER_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold self-start lg:self-auto transition-colors"
        >
          <Code2 className="w-4 h-4 text-emerald-400" />
          Open Python Compiler
          <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
        </a>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search exercises..."
            aria-label="Search exercises"
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          aria-label="Filter by topic"
          className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <option value="All">All Topics (8 Categories)</option>
          {exerciseCategories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          aria-label="Filter by difficulty"
          className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <option value="All">All Difficulties</option>
          <option value="Easy">Easy (+10 XP)</option>
          <option value="Medium">Medium (+20 XP)</option>
          <option value="Hard">Hard (+30 XP)</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by completion status"
          className="px-3.5 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500"
        >
          <option value="All">All Statuses</option>
          <option value="Pending">Not Completed</option>
          <option value="Completed">Completed</option>
        </select>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 text-slate-500">
          No exercises match your current filters.
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((ex) => {
            const isDone = completedExercises.includes(ex.id);
            return (
              <article
                key={ex.id}
                className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${
                        DIFFICULTY_STYLES[ex.difficulty]
                      }`}
                    >
                      {ex.difficulty}
                    </span>
                    {isDone && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                        <CheckCircle2 className="w-4 h-4" /> Solved
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-purple-600 mb-1">
                    {ex.topic}
                  </div>
                  <h3 className="font-bold text-base text-slate-900">{ex.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600 line-clamp-2">{ex.statement}</p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600">
                    <Zap className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> +{ex.xp} XP
                  </span>
                  <Link
                    to={`/practice/${ex.id}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 hover:text-emerald-700"
                  >
                    Solve Problem <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );

  if (isAuthenticated) {
    return <AppShell title="Practice Arena">{content}</AppShell>;
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-12">{content}</main>
      <Footer />
    </div>
  );
}
