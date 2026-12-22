import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  ExternalLink,
  Lightbulb,
  AlertTriangle,
  Target,
  Loader2,
  Sparkles,
  HelpCircle,
} from 'lucide-react';
import AppShell from '../components/AppShell';
import { useProgress } from '../context/ProgressContext';
import { allLessons, getModuleById, lessonsById } from '../data/lessons';
import { COMPILER_URL } from '../services/supabase';

export default function LessonPage() {
  const { id } = useParams();
  const lesson = lessonsById[id];
  const mod = lesson ? getModuleById(lesson.moduleId) : null;

  const { completedLessons, completeLesson } = useProgress();
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [checked, setChecked] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [saveError, setSaveError] = useState('');

  useEffect(() => {
    setSelectedChoice(null);
    setChecked(false);
    setSaveMessage('');
    setSaveError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  if (!lesson) {
    return (
      <AppShell title="Lesson Not Found">
        <div className="bg-white rounded-2xl p-10 text-center border border-slate-200">
          <h2 className="text-xl font-bold text-slate-900">Lesson not found</h2>
          <p className="text-sm text-slate-500 mt-2">The requested lesson does not exist.</p>
          <Link
            to="/learning-path"
            className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold"
          >
            Back to Learning Path
          </Link>
        </div>
      </AppShell>
    );
  }

  const isCompleted = completedLessons.includes(lesson.id);
  const currentIdx = allLessons.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentIdx > 0 ? allLessons[currentIdx - 1] : null;
  const nextLesson = currentIdx < allLessons.length - 1 ? allLessons[currentIdx + 1] : null;

  const handleMarkComplete = async () => {
    setSaving(true);
    setSaveError('');
    setSaveMessage('');
    try {
      const otherLessonsInMod = (mod?.lessonIds || []).filter((lid) => lid !== lesson.id);
      const moduleCompleted = otherLessonsInMod.every((lid) => completedLessons.includes(lid));
      const res = await completeLesson(lesson.id, moduleCompleted);

      if (res?.already_completed) {
        setSaveMessage('You already completed this lesson!');
      } else {
        setSaveMessage(
          `Lesson completed! +${res?.xp_earned || 25} XP earned${
            moduleCompleted ? ' (including +100 XP Module Master bonus!)' : ''
          }`
        );
      }
    } catch (err) {
      setSaveError(err.message || 'Could not save lesson progress. Ensure Supabase schema is installed.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <AppShell title={mod ? `Module ${mod.number}: ${mod.title}` : 'Lesson'}>
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to="/learning-path"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Learning Path
          </Link>
          <a
            href={COMPILER_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-colors"
          >
            <Code2 className="w-4 h-4 text-emerald-400" />
            Try in Python Compiler
            <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
          </a>
        </div>

        {/* Lesson Header */}
        <article className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-extrabold">
                {mod?.title}
              </span>
              <span className="text-xs text-slate-400 font-medium">· {lesson.duration}</span>
              {isCompleted && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-xs font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{lesson.title}</h1>
            <p className="mt-3 text-slate-600 leading-relaxed">{lesson.intro}</p>
          </div>

          {/* Learning Objectives */}
          <div className="rounded-2xl bg-emerald-50/60 border border-emerald-200/70 p-5">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 mb-2.5">
              Learning Objectives
            </h2>
            <ul className="space-y-1.5">
              {lesson.objectives.map((obj) => (
                <li key={obj} className="flex items-start gap-2 text-sm text-emerald-950">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Concept Explanations */}
          <div className="space-y-4">
            {lesson.concepts.map((c) => (
              <div key={c.heading}>
                <h2 className="text-lg font-bold text-slate-900 mb-1.5">{c.heading}</h2>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{c.body}</p>
              </div>
            ))}
          </div>

          {/* Syntax */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
              Syntax Pattern
            </h3>
            <pre className="rounded-2xl bg-slate-900 text-emerald-300 p-4 text-xs sm:text-sm overflow-x-auto">
              <code>{lesson.syntax}</code>
            </pre>
          </div>

          {/* Examples */}
          <div className="space-y-5">
            {lesson.examples.map((ex) => (
              <div key={ex.title} className="rounded-2xl border border-slate-200 overflow-hidden">
                <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                  <span className="font-bold text-xs sm:text-sm text-slate-800 flex items-center gap-2">
                    <Code2 className="w-4 h-4 text-emerald-600" /> {ex.title}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Python 3
                  </span>
                </div>
                <pre className="p-4 sm:p-5 bg-slate-900 text-slate-100 text-xs sm:text-sm overflow-x-auto">
                  <code>{ex.code}</code>
                </pre>
                <div className="p-4 sm:p-5 bg-white space-y-3">
                  <div>
                    <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5">
                      Line-by-Line Explanation
                    </div>
                    <ul className="space-y-1 text-xs sm:text-sm text-slate-600 list-disc pl-5">
                      {ex.explanation.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                    <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1">
                      Expected Output
                    </div>
                    <pre className="text-xs sm:text-sm text-slate-800 font-mono whitespace-pre-wrap">
                      {ex.output}
                    </pre>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Common Mistakes & Notes */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-rose-50/70 border border-rose-200/70 p-4">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-rose-700 flex items-center gap-1.5 mb-2">
                <AlertTriangle className="w-4 h-4" /> Common Mistakes
              </h3>
              <ul className="space-y-1.5 text-xs sm:text-sm text-rose-900 list-disc pl-4">
                {lesson.commonMistakes.map((m) => (
                  <li key={m}>{m}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-amber-50/70 border border-amber-200/70 p-4">
              <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-800 flex items-center gap-1.5 mb-2">
                <Lightbulb className="w-4 h-4" /> Important Note
              </h3>
              <p className="text-xs sm:text-sm text-amber-950 leading-relaxed">{lesson.notes}</p>
            </div>
          </div>
        </article>

        {/* Quick Check MCQ */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-purple-600">
                Quick Check
              </span>
              <h2 className="font-bold text-lg text-slate-900">Test Your Understanding</h2>
            </div>
          </div>

          <p className="text-sm sm:text-base font-medium text-slate-800">{lesson.quickCheck.question}</p>

          <div className="space-y-2.5">
            {lesson.quickCheck.choices.map((choice, idx) => {
              const isSelected = selectedChoice === idx;
              const isCorrect = idx === lesson.quickCheck.correct;
              let style = 'border-slate-200 hover:border-emerald-300 bg-white text-slate-700';
              if (checked && isCorrect) {
                style = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
              } else if (checked && isSelected && !isCorrect) {
                style = 'border-rose-400 bg-rose-50 text-rose-900';
              } else if (isSelected) {
                style = 'border-emerald-500 bg-emerald-50/50 text-slate-900';
              }

              return (
                <button
                  key={choice}
                  type="button"
                  onClick={() => {
                    setSelectedChoice(idx);
                    setChecked(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm flex items-center gap-3 transition-colors ${style}`}
                >
                  <span className="w-6 h-6 rounded-lg bg-slate-100 text-slate-600 font-bold text-xs flex items-center justify-center shrink-0">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span>{choice}</span>
                </button>
              );
            })}
          </div>

          {checked && (
            <div
              className={`p-4 rounded-xl text-sm ${
                selectedChoice === lesson.quickCheck.correct
                  ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                  : 'bg-amber-50 text-amber-900 border border-amber-200'
              }`}
            >
              <strong className="block mb-1">
                {selectedChoice === lesson.quickCheck.correct ? 'Correct!' : 'Not quite — try again!'}
              </strong>
              {lesson.quickCheck.explanation}
            </div>
          )}

          {saveMessage && (
            <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
              {saveMessage}
            </div>
          )}

          {saveError && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm">
              {saveError}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              disabled={selectedChoice === null}
              onClick={() => setChecked(true)}
              className="px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 disabled:opacity-40 text-slate-800 font-bold text-sm"
            >
              Check Answer
            </button>

            <button
              type="button"
              disabled={saving || isCompleted}
              onClick={handleMarkComplete}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold text-sm transition-colors"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
              {isCompleted ? 'Lesson Completed' : 'Complete Lesson (+25 XP)'}
            </button>

            {mod && (
              <Link
                to={`/quiz/${mod.id}`}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 font-bold text-sm ml-auto"
              >
                <HelpCircle className="w-4 h-4" /> Take Module Quiz
              </Link>
            )}
          </div>
        </section>

        {/* Bottom Prev / Next Navigation */}
        <div className="flex items-center justify-between gap-4 pt-2">
          {prevLesson ? (
            <Link
              to={`/lesson/${prevLesson.id}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-sm font-semibold text-slate-700"
            >
              <ArrowLeft className="w-4 h-4" /> Previous Lesson
            </Link>
          ) : (
            <div />
          )}

          {nextLesson && (
            <Link
              to={`/lesson/${nextLesson.id}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold"
            >
              Next Lesson <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    </AppShell>
  );
}
