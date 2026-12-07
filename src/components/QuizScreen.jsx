import React, { useState, useEffect } from 'react';
import { ROUNDS } from '../data/questions';
import { playClick } from '../utils/sound';

export default function QuizScreen({ question, questionIndex, totalQuestions, onAnswer }) {
  const [selectedIdx, setSelectedIdx] = useState(null);
  const round = ROUNDS[question.round];

  useEffect(() => {
    setSelectedIdx(null);
  }, [question.id]);

  const handleSelect = (option, idx) => {
    if (selectedIdx !== null) return;
    playClick();
    setSelectedIdx(idx);
    setTimeout(() => {
      onAnswer(question.id, option.faculty);
    }, 220);
  };

  return (
    <div key={question.id} className="w-full max-w-md mx-auto px-4 pt-5 pb-10 animate-slide-up">
      {/* Round Banner */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-bold">
          {round.badge} • {round.title}
        </span>
        <span className="text-xs font-bold text-slate-400">
          Soal {questionIndex + 1}/{totalQuestions}
        </span>
      </div>

      {/* Question Card */}
      <div className="rounded-3xl bg-slate-900/90 border border-white/15 p-5 sm:p-6 shadow-xl shadow-black/30 mb-5">
        <p className="text-[11px] font-semibold text-slate-400 mb-2">{round.subtitle}</p>
        <h2 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
          {question.prompt}
        </h2>
      </div>

      {/* Options */}
      <div className="space-y-3">
        {question.options.map((opt, idx) => {
          const isSelected = selectedIdx === idx;
          return (
            <button
              key={opt.label}
              type="button"
              onClick={() => handleSelect(opt, idx)}
              disabled={selectedIdx !== null}
              className={`w-full text-left p-4 rounded-2xl border-2 transition-all duration-150 flex items-start gap-3.5 active:scale-[0.98] ${
                isSelected
                  ? 'bg-amber-400/20 border-amber-400 shadow-lg shadow-amber-500/20'
                  : 'bg-slate-900/80 border-white/10 hover:border-amber-400/50 hover:bg-slate-800/80'
              }`}
            >
              <span
                className={`w-8 h-8 rounded-xl flex items-center justify-center font-display font-bold text-sm shrink-0 transition ${
                  isSelected
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-white/10 text-amber-300'
                }`}
              >
                {opt.label}
              </span>
              <span className="text-sm font-medium text-slate-100 leading-relaxed pt-0.5">
                {opt.text}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
