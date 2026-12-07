import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

const STATUS_MESSAGES = [
  'Menganalisis Peranmu...',
  'Menghitung skor 14 skenario & 3 mini-game...',
  'Mencocokkan vibemu dengan 7 Fakultas Unsil...',
];

export default function LoadingScreen({ playerName, onDone }) {
  const [msgIdx, setMsgIdx] = useState(0);
  const [pct, setPct] = useState(12);

  useEffect(() => {
    const t1 = setTimeout(() => {
      setMsgIdx(1);
      setPct(56);
    }, 650);

    const t2 = setTimeout(() => {
      setMsgIdx(2);
      setPct(92);
    }, 1350);

    const t3 = setTimeout(() => {
      setPct(100);
      onDone();
    }, 2050);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onDone]);

  return (
    <div className="w-full max-w-md mx-auto px-6 min-h-[75dvh] flex flex-col items-center justify-center text-center animate-pop-in">
      {/* Animated Glowing Emblem */}
      <div className="relative w-28 h-28 mb-7 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-amber-400 via-orange-500 to-rose-500 opacity-30 blur-xl animate-pulse" />
        <div className="absolute inset-0 rounded-full border-4 border-amber-400/20 border-t-amber-400 animate-spin" />
        <div className="w-20 h-20 rounded-full bg-slate-900 border border-white/15 flex items-center justify-center shadow-2xl">
          <Sparkles className="w-9 h-9 text-amber-400 animate-pulse-soft" />
        </div>
      </div>

      <h2 className="font-display text-2xl font-bold text-white mb-2">
        {STATUS_MESSAGES[msgIdx]}
      </h2>
      <p className="text-sm text-slate-400 mb-6">
        Sebentar lagi hasil untuk <span className="text-amber-300 font-bold">{playerName}</span> siap!
      </p>

      {/* Progress Bar */}
      <div className="w-full max-w-xs h-2.5 rounded-full bg-slate-800 overflow-hidden border border-white/10">
        <div
          className="h-full bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 transition-all duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
