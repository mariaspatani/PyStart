import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ExternalLink,
  Lightbulb,
  Eye,
  CheckCircle2,
  Zap,
  Terminal,
  Loader2,
  Sparkles,
} from 'lucide-react';
import AppShell from '../components/AppShell';
import { useProgress } from '../context/ProgressContext';
import { exercises } from '../data/exercises';
import { COMPILER_URL } from '../services/supabase';

export default function ExerciseDetailPage() {
  const { id } = useParams();
  const exercise = exercises.find((e) => e.id === id);
  const { completedExercises, completeExercise } = useProgress();

  const [attempted, setAttempted] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [scratchCode, setScratchCode] = useState('');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setAttempted(false);
    setShowHint(false);
    setShowSolution(false);
    setScratchCode('# Draft your Python approach here, then test it in Programiz!\n');
    setMessage('');
    setError('');
  }, [id]);

  if (!exercise) {
    return (
      <AppShell title="Exercise Not Found">
        <div className="bg-white rounded-2xl p-10 text-center border border-slate-200">
          <h2 className="text-xl font-bold text-slate-900">Exercise not found</h2>
          <Link
            to="/practice"
            className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold"
          >
            Back to Practice Arena
          </Link>
        </div>
      </AppShell>
    );
  }

  const isDone = completedExercises.includes(exercise.id);

  const handleMarkSolved = async () => {
    setSaving(true);
    setMessage('');
    setError('');
    try {
      const res = await completeExercise(exercise.id, exercise.difficulty);
      if (res?.already_completed) {
        setMessage('You already earned XP for this exercise!');
      } else {
        setMessage(`Great job! +${res?.xp_earned || exercise.xp} XP awarded.`);
      }
    } catch (err) {
      setError(err.message || 'Failed to save exercise completion.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppShell title={exercise.title}>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/practice"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Practice Arena
          </Link>
          <a
            href={COMPILER_URL}
            target="_blank"
            rel="noreferrer"
            onClick={() => setAttempted(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm transition-colors"
          >
            <Terminal className="w-4 h-4" />
            Open Online Python Compiler
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700 text-xs font-bold">
                {exercise.topic}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-bold">
                {exercise.difficulty}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-600">
                <Zap className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> +{exercise.xp} XP
              </span>
            </div>
            {isDone && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                <CheckCircle2 className="w-4 h-4" /> Solved
              </span>
            )}
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{exercise.title}</h1>
            <p className="mt-3 text-slate-600 leading-relaxed">{exercise.statement}</p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                Input Format
              </div>
              <p className="text-sm text-slate-700">{exercise.inputFormat}</p>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                Output Format
              </div>
              <p className="text-sm text-slate-700">{exercise.outputFormat}</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-900 text-slate-100">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5">
                Example Input
              </div>
              <pre className="text-xs sm:text-sm font-mono whitespace-pre-wrap">{exercise.exampleInput}</pre>
            </div>
            <div className="p-4 rounded-2xl bg-slate-900 text-emerald-300">
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5">
                Example Output
              </div>
              <pre className="text-xs sm:text-sm font-mono whitespace-pre-wrap">{exercise.exampleOutput}</pre>
            </div>
          </div>

          <div>
            <div className="text-xs font-bold text-slate-500 mb-2">Concepts Required:</div>
            <div className="flex flex-wrap gap-2">
              {exercise.conceptsRequired.map((c) => (
                <span key={c} className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold">
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* Draft Pad (encourages attempting first) */}
          <div className="space-y-2">
            <label htmlFor="draft-pad" className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              Your Attempt Scratchpad (Run in Programiz Compiler to test)
            </label>
            <textarea
              id="draft-pad"
              rows={5}
              value={scratchCode}
              onChange={(e) => {
                setScratchCode(e.target.value);
                if (e.target.value.trim().length > 55) setAttempted(true);
              }}
              className="w-full rounded-2xl bg-slate-900 text-emerald-300 font-mono text-xs sm:text-sm p-4 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setShowHint(!showHint)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold transition-colors"
            >
              <Lightbulb className="w-4 h-4" />
              {showHint ? 'Hide Hints' : 'Show Hints'}
            </button>

            <button
              type="button"
              onClick={() => {
                setAttempted(true);
                setShowSolution(!showSolution);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors"
            >
              <Eye className="w-4 h-4" />
              {showSolution
                ? 'Hide Solution'
                : attempted
                ? 'Reveal Reference Solution'
                : 'Attempt First (or Reveal Solution)'}
            </button>

            <button
              type="button"
              disabled={saving || isDone}
              onClick={handleMarkSolved}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-xs font-bold ml-auto transition-colors"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
              {isDone ? 'Completed' : `Mark as Solved (+${exercise.xp} XP)`}
            </button>
          </div>

          {message && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600" /> {message}
            </div>
          )}

          {error && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm">{error}</div>
          )}

          {showHint && (
            <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 space-y-1.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-800">Hints</div>
              <ul className="list-disc pl-5 text-sm text-amber-950 space-y-1">
                {exercise.hints.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          )}

          {showSolution && (
            <div className="rounded-2xl border border-emerald-200 overflow-hidden">
              <div className="px-4 py-3 bg-emerald-50 border-b border-emerald-200 text-xs font-extrabold uppercase tracking-wider text-emerald-800">
                Reference Solution & Explanation
              </div>
              <pre className="p-4 sm:p-5 bg-slate-900 text-emerald-300 text-xs sm:text-sm overflow-x-auto">
                <code>{exercise.solution}</code>
              </pre>
              <div className="p-4 bg-white text-sm text-slate-700">{exercise.solutionExplanation}</div>
            </div>
          )}
        </div>
      </div>
    </AppShell>
  );
}
