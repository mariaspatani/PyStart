import React, { useState } from 'react';
import { Rocket, ExternalLink, ChevronDown, CheckCircle2, Eye, Sparkles } from 'lucide-react';
import AppShell from '../components/AppShell';
import { projects } from '../data/projects';
import { COMPILER_URL } from '../services/supabase';
import { useProgress } from '../context/ProgressContext';

export default function ProjectsPage() {
  const [expandedId, setExpandedId] = useState('proj-1');
  const [revealedSolutions, setRevealedSolutions] = useState({});
  const [statusMsg, setStatusMsg] = useState('');
  const { unlockProjectAchievement } = useProgress();

  const toggleSolution = (id) => {
    setRevealedSolutions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleMarkBuilt = async (title) => {
    try {
      const res = await unlockProjectAchievement();
      setStatusMsg(
        res?.newly_unlocked
          ? `Awesome! "${title}" completed — Project Builder badge unlocked (+35 XP)!`
          : `"${title}" marked as built!`
      );
    } catch (err) {
      setStatusMsg(err.message || 'Could not update project achievement.');
    }
  };

  return (
    <AppShell title="Python Mini-Projects">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
              Level 7 · Build Real Programs
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
              15 Guided Python Mini-Projects
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              Apply everything you learned by building calculators, games, trackers, and management systems.
            </p>
          </div>
          <a
            href={COMPILER_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold self-start"
          >
            Open Python Compiler <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
          </a>
        </div>

        {statusMsg && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
            {statusMsg}
          </div>
        )}

        <div className="space-y-4">
          {projects.map((proj) => {
            const isOpen = expandedId === proj.id;
            const showSol = Boolean(revealedSolutions[proj.id]);
            return (
              <div
                key={proj.id}
                className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : proj.id)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-slate-50/70 transition-colors"
                  aria-expanded={isOpen}
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 font-extrabold text-sm flex items-center justify-center shrink-0">
                      {proj.number}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-base sm:text-lg text-slate-900 truncate">{proj.title}</h3>
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-600">
                          {proj.difficulty}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-500 truncate mt-0.5">{proj.description}</p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-2 border-t border-slate-100 space-y-5">
                    <div className="flex flex-wrap gap-2">
                      {proj.concepts.map((c) => (
                        <span key={c} className="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700 text-xs font-semibold">
                          {c}
                        </span>
                      ))}
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                        <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
                          Requirements
                        </h4>
                        <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-disc pl-4">
                          {proj.requirements.map((r) => (
                            <li key={r}>{r}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                        <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">
                          Step-by-Step Plan
                        </h4>
                        <ol className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-decimal pl-4">
                          {proj.steps.map((s) => (
                            <li key={s}>{s}</li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs font-bold text-slate-500 mb-1.5">Starter Code</div>
                        <pre className="p-4 rounded-xl bg-slate-900 text-emerald-300 text-xs overflow-x-auto">
                          <code>{proj.starterCode}</code>
                        </pre>
                      </div>
                      <div>
                        <div className="text-xs font-bold text-slate-500 mb-1.5">Expected Output</div>
                        <pre className="p-4 rounded-xl bg-slate-900 text-slate-200 text-xs overflow-x-auto">
                          <code>{proj.expectedOutput}</code>
                        </pre>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950">
                      <strong className="font-bold">Additional Challenge:</strong> {proj.challenge}
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={COMPILER_URL}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold"
                      >
                        Build in Compiler <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => toggleSolution(proj.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        {showSol ? 'Hide Final Solution' : 'Reveal Final Solution'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMarkBuilt(proj.title)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold ml-auto"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Mark Project Built
                      </button>
                    </div>

                    {showSol && (
                      <div>
                        <div className="text-xs font-bold text-emerald-700 mb-1.5">Final Reference Solution</div>
                        <pre className="p-4 rounded-xl bg-slate-900 text-emerald-300 text-xs overflow-x-auto">
                          <code>{proj.solution}</code>
                        </pre>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
