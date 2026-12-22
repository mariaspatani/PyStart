import React from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import AppShell from '../components/AppShell';
import { useProgress } from '../context/ProgressContext';
import { quizzes } from '../data/quizzes';

export default function QuizzesPage() {
  const { quizAttempts } = useProgress();

  const bestScoreFor = (moduleId) => {
    const attempts = quizAttempts.filter((a) => a.module_id === moduleId);
    if (attempts.length === 0) return null;
    return attempts.reduce((best, cur) => (cur.score > best.score ? cur : best), attempts[0]);
  };

  return (
    <AppShell title="Module Quizzes">
      <div className="space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-purple-600">
            Knowledge Checks
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Interactive Quizzes for All 22 Modules
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Randomized questions covering output prediction, error finding, syntax, and core Python concepts.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {quizzes.map((qz) => {
            const best = bestScoreFor(qz.moduleId);
            return (
              <article
                key={qz.moduleId}
                className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700 text-xs font-extrabold">
                      MODULE {qz.moduleNumber}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      {qz.questions.length} Questions
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-slate-900">{qz.title}</h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600">{qz.description}</p>
                </div>

                <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between">
                  {best ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
                      <CheckCircle2 className="w-4 h-4" />
                      Best: {best.score}/{best.total_questions}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs text-slate-400 font-medium">
                      <HelpCircle className="w-3.5 h-3.5" /> Not attempted
                    </span>
                  )}

                  <Link
                    to={`/quiz/${qz.moduleId}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-purple-600 hover:text-purple-700"
                  >
                    {best ? 'Retake Quiz' : 'Start Quiz'} <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
