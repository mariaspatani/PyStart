import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, XCircle, RotateCcw, Trophy, ArrowRight } from 'lucide-react';
import AppShell from '../components/AppShell';
import { useProgress } from '../context/ProgressContext';
import { getQuizByModuleId } from '../data/quizzes';

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function QuizPage() {
  const { id } = useParams();
  const quiz = getQuizByModuleId(id);
  const { submitQuizAttempt } = useProgress();

  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');

  const initQuiz = () => {
    if (!quiz) return;
    setQuestions(shuffleArray(quiz.questions));
    setCurrentIndex(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setFinished(false);
    setSavedMsg('');
  };

  useEffect(() => {
    initQuiz();
  }, [id]);

  if (!quiz || questions.length === 0) {
    return (
      <AppShell title="Quiz">
        <div className="bg-white rounded-2xl p-10 text-center border border-slate-200">
          <h2 className="text-xl font-bold text-slate-900">Quiz not found</h2>
          <Link
            to="/quizzes"
            className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold"
          >
            Back to Quizzes
          </Link>
        </div>
      </AppShell>
    );
  }

  const currentQ = questions[currentIndex];

  const handleConfirm = () => {
    if (selected === null || answered) return;
    setAnswered(true);
    if (selected === currentQ.correct) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = async () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((i) => i + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      setFinished(true);
      try {
        await submitQuizAttempt(quiz.moduleId, score, questions.length);
        setSavedMsg('Quiz attempt saved to your profile!');
      } catch (err) {
        setSavedMsg(err.message || 'Could not save quiz attempt.');
      }
    }
  };

  const percent = Math.round((score / questions.length) * 100);

  return (
    <AppShell title={quiz.title}>
      <div className="max-w-3xl mx-auto space-y-6">
        <Link
          to="/quizzes"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft className="w-4 h-4" /> All Module Quizzes
        </Link>

        {finished ? (
          <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-xs text-center space-y-5">
            <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
              <Trophy className="w-8 h-8" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Quiz Complete!</h2>
            <p className="text-slate-600">
              You scored <strong className="text-slate-900">{score}</strong> out of{' '}
              <strong className="text-slate-900">{questions.length}</strong> ({percent}%)
            </p>
            {savedMsg && (
              <p className="text-xs font-semibold text-emerald-700 bg-emerald-50 inline-block px-4 py-1.5 rounded-full">
                {savedMsg}
              </p>
            )}
            <div className="flex flex-wrap justify-center gap-3 pt-3">
              <button
                type="button"
                onClick={initQuiz}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold"
              >
                <RotateCcw className="w-4 h-4" /> Retake Quiz
              </button>
              <Link
                to="/learning-path"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-bold"
              >
                Back to Learning Path
              </Link>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-xs space-y-5">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="px-2.5 py-1 rounded-lg bg-purple-50 text-purple-700">{currentQ.type}</span>
              <span className="text-slate-400">
                Question {currentIndex + 1} of {questions.length}
              </span>
            </div>

            <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-purple-600 rounded-full transition-all"
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              />
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-slate-900">{currentQ.prompt}</h2>

            {currentQ.code && (
              <pre className="p-4 rounded-2xl bg-slate-900 text-emerald-300 text-xs sm:text-sm overflow-x-auto">
                <code>{currentQ.code}</code>
              </pre>
            )}

            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selected === idx;
                const isCorrect = idx === currentQ.correct;
                let cls = 'border-slate-200 hover:border-purple-300 bg-white text-slate-700';
                if (answered && isCorrect) {
                  cls = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                } else if (answered && isSelected && !isCorrect) {
                  cls = 'border-rose-400 bg-rose-50 text-rose-900';
                } else if (isSelected) {
                  cls = 'border-purple-500 bg-purple-50/60 text-slate-900';
                }

                return (
                  <button
                    key={opt}
                    type="button"
                    disabled={answered}
                    onClick={() => setSelected(idx)}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm flex items-center justify-between gap-3 transition-colors ${cls}`}
                  >
                    <span>{opt}</span>
                    {answered && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                    {answered && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-rose-500 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {answered && (
              <div
                className={`p-4 rounded-xl text-sm ${
                  selected === currentQ.correct
                    ? 'bg-emerald-50 text-emerald-900 border border-emerald-200'
                    : 'bg-amber-50 text-amber-900 border border-amber-200'
                }`}
              >
                <strong className="block mb-1">
                  {selected === currentQ.correct ? 'Correct!' : 'Incorrect'}
                </strong>
                {currentQ.explanation}
              </div>
            )}

            <div className="pt-2 flex justify-end">
              {!answered ? (
                <button
                  type="button"
                  disabled={selected === null}
                  onClick={handleConfirm}
                  className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 disabled:opacity-40 text-white text-sm font-bold"
                >
                  Check Answer
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold"
                >
                  {currentIndex + 1 < questions.length ? 'Next Question' : 'Finish Quiz'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
