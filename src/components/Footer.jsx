import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Terminal, ExternalLink, X } from 'lucide-react';
import { COMPILER_URL } from '../services/supabase';

export default function Footer() {
  const [modalContent, setModalContent] = useState(null);

  const openModal = (type) => {
    if (type === 'privacy') {
      setModalContent({
        title: 'Privacy Policy',
        body: 'PyStart stores only the account details and learning progress you explicitly create (name, email, completed lessons, exercises, quiz scores, XP, and achievements) securely in Supabase PostgreSQL with Row Level Security. We never sell your personal data or share it with third-party advertisers.',
      });
    } else if (type === 'terms') {
      setModalContent({
        title: 'Terms and Conditions',
        body: 'PyStart is an educational Python learning platform. All curriculum lessons, quizzes, and exercises are provided for personal and classroom learning. External code execution links open the Programiz Online Python Compiler in a separate tab under their respective terms of service.',
      });
    } else if (type === 'contact') {
      setModalContent({
        title: 'Contact PyStart',
        body: 'Have questions, curriculum suggestions, or feedback? Reach out to the PyStart team at hello@pystart.edu or open an issue in the project repository.',
      });
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white">
                <Terminal className="w-4 h-4" />
              </div>
              <span className="font-bold text-lg text-white">
                Py<span className="text-emerald-400">Start</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed">
              Your Python Journey Starts Here. Structured lessons from absolute beginner to advanced Python, paired with hands-on exercises, quizzes, and real projects.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Learn</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="hover:text-emerald-400 transition-colors">
                  About PyStart
                </Link>
              </li>
              <li>
                <Link to="/learning-path" className="hover:text-emerald-400 transition-colors">
                  Learning Modules
                </Link>
              </li>
              <li>
                <Link to="/practice" className="hover:text-emerald-400 transition-colors">
                  Practice Arena
                </Link>
              </li>
              <li>
                <a
                  href={COMPILER_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-emerald-400 transition-colors"
                >
                  Python Compiler <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">Support & Legal</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => openModal('contact')} className="hover:text-emerald-400 transition-colors">
                  Contact
                </button>
              </li>
              <li>
                <button onClick={() => openModal('privacy')} className="hover:text-emerald-400 transition-colors">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => openModal('terms')} className="hover:text-emerald-400 transition-colors">
                  Terms and Conditions
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} PyStart. Built for curious learners everywhere.</p>
          <p>Powered by React, Tailwind CSS, Framer Motion & Supabase</p>
        </div>
      </div>

      {modalContent && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-modal-title"
        >
          <div className="bg-white text-slate-900 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between mb-3">
              <h4 id="footer-modal-title" className="font-bold text-lg text-slate-900">
                {modalContent.title}
              </h4>
              <button
                onClick={() => setModalContent(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed mb-5">{modalContent.body}</p>
            <button
              onClick={() => setModalContent(null)}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition-colors"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </footer>
  );
}
