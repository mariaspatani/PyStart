import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Sparkles,
  BookOpen,
  Code2,
  HelpCircle,
  Layers,
  Cpu,
  Flame,
  Zap,
  Award,
  Rocket,
  Lock,
  CheckCircle2,
} from 'lucide-react';
import AppShell from '../components/AppShell';
import { useProgress } from '../context/ProgressContext';
import { LEVELS } from '../services/progressService';

const ALL_ACHIEVEMENTS = [
  { id: 'first-login', title: 'First Login', description: 'Started your Python journey on PyStart.', xp: 10, icon: Sparkles },
  { id: 'first-lesson', title: 'First Lesson', description: 'Completed your very first Python lesson.', xp: 15, icon: BookOpen },
  { id: 'first-program', title: 'First Program', description: 'Solved your first Python practice exercise.', xp: 15, icon: Code2 },
  { id: 'first-quiz', title: 'First Quiz', description: 'Completed your first module quiz.', xp: 20, icon: HelpCircle },
  { id: 'five-lessons', title: '5 Lessons Completed', description: 'Completed 5 Python lessons across modules.', xp: 30, icon: Layers },
  { id: 'ten-problems', title: '10 Problems Solved', description: 'Solved 10 programming practice exercises.', xp: 40, icon: Cpu },
  { id: 'streak-3', title: '3-Day Streak', description: 'Practised Python for 3 consecutive days.', xp: 25, icon: Flame },
  { id: 'streak-7', title: '7-Day Streak', description: 'Practised Python for 7 consecutive days.', xp: 50, icon: Zap },
  { id: 'module-master', title: 'Module Master', description: 'Completed every lesson in a learning module.', xp: 50, icon: Award },
  { id: 'project-builder', title: 'Project Builder', description: 'Built and completed a Python mini-project.', xp: 35, icon: Rocket },
];

export default function AchievementsPage() {
  const { unlockedAchievements, stats, levelInfo } = useProgress();
  const shouldReduceMotion = useReducedMotion();
  const unlockedIds = new Set(unlockedAchievements.map((a) => a.id));

  return (
    <AppShell title="Achievements & Levels">
      <div className="space-y-8">
        {/* Level Progress Banner */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-purple-600">
                Your Rank Progression
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 mt-1">
                {stats?.current_level || levelInfo.current.name}
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Total XP: <strong className="text-slate-900">{stats?.xp || 0}</strong> ·{' '}
                {unlockedIds.size} of {ALL_ACHIEVEMENTS.length} achievements unlocked
              </p>
            </div>
            {levelInfo.next && (
              <div className="px-4 py-2.5 rounded-2xl bg-purple-50 border border-purple-200 text-xs font-bold text-purple-800">
                Next Rank: {levelInfo.next.name} ({levelInfo.next.minXp} XP)
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {LEVELS.map((lvl) => {
              const reached = (stats?.xp || 0) >= lvl.minXp;
              return (
                <div
                  key={lvl.name}
                  className={`p-3.5 rounded-2xl border text-center ${
                    reached
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : 'bg-slate-50 border-slate-200 text-slate-400'
                  }`}
                >
                  <div className="text-xs font-extrabold">{lvl.name}</div>
                  <div className="text-[11px] mt-1 font-semibold">{lvl.minXp}+ XP</div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Achievement Gallery */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {ALL_ACHIEVEMENTS.map((ach, idx) => {
            const unlocked = unlockedIds.has(ach.id);
            const Icon = ach.icon;
            return (
              <motion.div
                key={ach.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03 }}
                className={`rounded-2xl p-5 border transition-all ${
                  unlocked
                    ? 'bg-white border-emerald-200 shadow-xs'
                    : 'bg-slate-100/70 border-slate-200/80 opacity-75'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                      unlocked ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  {unlocked ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Unlocked
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-200 text-slate-600 text-[11px] font-bold">
                      <Lock className="w-3 h-3" /> Locked
                    </span>
                  )}
                </div>

                <h3 className="mt-4 font-bold text-base text-slate-900">{ach.title}</h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-600">{ach.description}</p>
                <div className="mt-4 pt-3 border-t border-slate-100 text-xs font-bold text-amber-600">
                  Reward: +{ach.xp} XP
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
