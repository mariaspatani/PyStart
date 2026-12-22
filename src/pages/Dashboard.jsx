import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Zap,
  Flame,
  BookOpen,
  Trophy,
  ArrowRight,
  CheckCircle2,
  Code2,
  Sparkles,
  Target,
  Layers,
} from 'lucide-react';
import AppShell from '../components/AppShell';
import { useProgress } from '../context/ProgressContext';
import { modules } from '../data/modules';
import { allLessons } from '../data/lessons';

export default function Dashboard() {
  const {
    displayName,
    stats,
    levelInfo,
    completedLessons,
    completedExercises,
    unlockedAchievements,
    loading,
  } = useProgress();
  const shouldReduceMotion = useReducedMotion();

  const totalLessons = allLessons.length;
  const completedCount = completedLessons.length;
  const remainingCount = Math.max(0, totalLessons - completedCount);
  const overallPercent = totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0;

  const nextLesson = allLessons.find((l) => !completedLessons.includes(l.id)) || allLessons[0];
  const currentModule = modules.find((m) => m.id === nextLesson?.moduleId) || modules[0];

  return (
    <AppShell title="Student Dashboard">
      <div className="space-y-8">
        {/* Welcome Banner */}
        <motion.section
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 text-white p-7 sm:p-9 shadow-xl"
        >
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
                <Sparkles className="w-4 h-4" />
                Welcome back, {displayName}
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {completedCount === 0
                  ? 'Ready to write your first Python program?'
                  : `You have completed ${completedCount} of ${totalLessons} lessons!`}
              </h2>
              <p className="text-sm text-slate-300">
                Current Module: <strong className="text-white">{currentModule?.title}</strong> · Level:{' '}
                <strong className="text-emerald-400">{stats?.current_level || levelInfo.current.name}</strong>
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                to={`/lesson/${nextLesson.id}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-sm shadow-lg transition-all"
              >
                Continue Learning
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/learning-path"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm border border-white/15 transition-colors"
              >
                View Roadmap
              </Link>
            </div>
          </div>
        </motion.section>

        {/* Stats Cards */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
              <span>Total XP</span>
              <Zap className="w-4 h-4 text-purple-600" />
            </div>
            <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">
              {loading ? '...' : stats?.xp || 0}
            </div>
            <div className="mt-2 text-xs text-slate-500">
              {levelInfo.next
                ? `${levelInfo.next.minXp - (stats?.xp || 0)} XP to ${levelInfo.next.name}`
                : 'Max level reached!'}
            </div>
            <div className="mt-2 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-purple-600 rounded-full transition-all duration-500"
                style={{ width: `${levelInfo.progressPercent}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
              <span>Current Level</span>
              <Layers className="w-4 h-4 text-emerald-600" />
            </div>
            <div className="mt-2 text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
              {stats?.current_level || levelInfo.current.name}
            </div>
            <div className="mt-2 text-xs text-emerald-600 font-semibold">
              {completedExercises.length} exercises solved
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
              <span>Daily Streak</span>
              <Flame className="w-4 h-4 text-amber-500" />
            </div>
            <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">
              {stats?.current_streak || 1} <span className="text-sm font-semibold text-slate-500">days</span>
            </div>
            <div className="mt-2 text-xs text-slate-500">Keep showing up daily!</div>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs">
            <div className="flex items-center justify-between text-slate-500 text-xs font-bold uppercase">
              <span>Lessons Progress</span>
              <BookOpen className="w-4 h-4 text-sky-600" />
            </div>
            <div className="mt-2 text-2xl sm:text-3xl font-extrabold text-slate-900">{overallPercent}%</div>
            <div className="mt-2 text-xs text-slate-500">
              {completedCount} completed · {remainingCount} remaining
            </div>
            <div className="mt-2 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                style={{ width: `${overallPercent}%` }}
              />
            </div>
          </div>
        </section>

        {/* Recommended Next Lesson + Daily Coding Challenge */}
        <section className="grid lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600">
                  <Target className="w-4 h-4" /> Recommended Next Lesson
                </span>
                <span className="text-xs font-semibold text-slate-400">{nextLesson.duration}</span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">{nextLesson.title}</h3>
              <p className="mt-2 text-sm text-slate-600 line-clamp-2">{nextLesson.intro}</p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-600">+25 XP on completion</span>
              <Link
                to={`/lesson/${nextLesson.id}`}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors"
              >
                Open Lesson <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-purple-600">
                  <Code2 className="w-4 h-4" /> Daily Coding Challenge
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-purple-50 text-purple-700">
                  +20 XP
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900">Palindrome String Checker</h3>
              <p className="mt-2 text-sm text-slate-600">
                Write a Python program that checks if a given string reads the same forwards and backwards, ignoring case.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">Topic: Strings & Slicing</span>
              <Link
                to="/practice/ex-str-2"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
              >
                Solve Challenge <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Recent Achievements */}
        <section className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-xs">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-amber-500" /> Recent Achievements
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {unlockedAchievements.length} of 10 badges unlocked
              </p>
            </div>
            <Link to="/achievements" className="text-xs font-bold text-emerald-600 hover:underline">
              View all badges →
            </Link>
          </div>

          {unlockedAchievements.length === 0 ? (
            <div className="p-6 rounded-xl bg-slate-50 text-center text-sm text-slate-500">
              Complete your first lesson or exercise to start unlocking achievements!
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {unlockedAchievements.slice(0, 4).map((ach) => (
                <div
                  key={ach.id}
                  className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200/70 flex items-start gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-sm text-slate-900">{ach.title || ach.id}</div>
                    <div className="text-xs text-slate-600 mt-0.5">{ach.description}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
}
