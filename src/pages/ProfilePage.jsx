import React, { useState } from 'react';
import { User, Mail, Zap, Flame, BookOpen, Code2, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import AppShell from '../components/AppShell';
import { useAuth } from '../context/AuthContext';
import { useProgress } from '../context/ProgressContext';
import { updateUserProfile } from '../services/authService';

export default function ProfilePage() {
  const { user, signOut } = useAuth();
  const { displayName, stats, completedLessons, completedExercises, quizAttempts, refreshProgress } =
    useProgress();
  const [fullName, setFullName] = useState(displayName);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    if (fullName.trim().length < 2) {
      setError('Full name must be at least 2 characters.');
      return;
    }

    setSaving(true);
    try {
      await updateUserProfile(user.id, { fullName });
      await refreshProgress();
      setSuccess('Profile updated successfully.');
    } catch (err) {
      setError(err.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppShell title="Your Profile">
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 pb-6 border-b border-slate-100">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 font-extrabold text-2xl flex items-center justify-center">
              {(displayName || 'S').slice(0, 1).toUpperCase()}
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-slate-900">{displayName}</h2>
              <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-0.5">
                <Mail className="w-4 h-4" /> {user?.email}
              </p>
              <span className="inline-block mt-2 px-3 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                {stats?.current_level || 'Python Beginner'}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-6 border-b border-slate-100">
            <div className="p-3.5 rounded-2xl bg-slate-50">
              <div className="text-xs text-slate-500 flex items-center gap-1">
                <Zap className="w-3.5 h-3.5 text-purple-600" /> XP
              </div>
              <div className="text-xl font-extrabold text-slate-900 mt-1">{stats?.xp || 0}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50">
              <div className="text-xs text-slate-500 flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-amber-500" /> Streak
              </div>
              <div className="text-xl font-extrabold text-slate-900 mt-1">{stats?.current_streak || 1}d</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50">
              <div className="text-xs text-slate-500 flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5 text-emerald-600" /> Lessons
              </div>
              <div className="text-xl font-extrabold text-slate-900 mt-1">{completedLessons.length}</div>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-50">
              <div className="text-xs text-slate-500 flex items-center gap-1">
                <Code2 className="w-3.5 h-3.5 text-sky-600" /> Exercises
              </div>
              <div className="text-xl font-extrabold text-slate-900 mt-1">{completedExercises.length}</div>
            </div>
          </div>

          <form onSubmit={handleSave} className="pt-6 space-y-4">
            <h3 className="font-bold text-slate-900">Account Settings</h3>

            {error && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" /> {error}
              </div>
            )}

            {success && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" /> {success}
              </div>
            )}

            <div>
              <label htmlFor="profile-name" className="block text-xs font-bold text-slate-700 mb-1.5">
                Full Name
              </label>
              <div className="relative max-w-md">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="profile-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold flex items-center gap-2"
              >
                {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                Save Changes
              </button>
              <button
                type="button"
                onClick={signOut}
                className="px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 text-slate-700 text-sm font-semibold transition-colors"
              >
                Sign Out
              </button>
            </div>
          </form>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs">
          <h3 className="font-bold text-slate-900 mb-3">Recent Quiz History</h3>
          {quizAttempts.length === 0 ? (
            <p className="text-sm text-slate-500">No quizzes taken yet.</p>
          ) : (
            <div className="space-y-2">
              {quizAttempts.slice(0, 5).map((q) => (
                <div
                  key={q.id}
                  className="flex items-center justify-between p-3 rounded-xl bg-slate-50 text-sm"
                >
                  <span className="font-semibold text-slate-800">{q.module_id}</span>
                  <span className="font-bold text-emerald-600">
                    {q.score} / {q.total_questions}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
