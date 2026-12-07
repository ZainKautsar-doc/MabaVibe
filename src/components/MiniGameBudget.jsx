import React, { useState } from 'react';
import { Coins, Minus, Plus, RotateCcw, ArrowRight } from 'lucide-react';
import { BUDGET_POSTS } from '../data/minigames';
import { createEmptyScores } from '../utils/scoring';
import { playCoinAdd, playCoinRemove, playClick } from '../utils/sound';

const TOTAL_COINS = 10;

export default function MiniGameBudget({ onComplete }) {
  const [allocations, setAllocations] = useState(() => createEmptyScores());

  const usedCoins = Object.values(allocations).reduce((sum, v) => sum + v, 0);
  const remaining = TOTAL_COINS - usedCoins;

  const handleAdd = (faculty) => {
    if (remaining <= 0) return;
    playCoinAdd();
    setAllocations((prev) => ({ ...prev, [faculty]: prev[faculty] + 1 }));
  };

  const handleRemove = (faculty) => {
    if (allocations[faculty] <= 0) return;
    playCoinRemove();
    setAllocations((prev) => ({ ...prev, [faculty]: prev[faculty] - 1 }));
  };

  const handleReset = () => {
    playClick();
    setAllocations(createEmptyScores());
  };

  const handleSubmit = () => {
    if (remaining > 0) return;
    playClick();
    onComplete(allocations);
  };

  return (
    <div className="w-full max-w-md mx-auto px-4 pt-5 pb-10 animate-slide-up">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-bold">
          <Coins className="w-3.5 h-3.5" />
          Mini-Game 2 • Atur Budget Pensi
        </span>
        {usedCoins > 0 && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-white transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        )}
      </div>

      {/* Coin Bank Banner */}
      <div className="rounded-3xl bg-slate-900/90 border border-white/15 p-4 mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-base font-bold text-white">Bagi 10 Koin Anggaran Pensi</h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Prioritaskan pos divisi yang menurutmu paling penting!
          </p>
        </div>
        <div
          className={`px-3.5 py-2 rounded-2xl border text-center shrink-0 transition ${
            remaining === 0
              ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
              : 'bg-amber-400/15 border-amber-400/40 text-amber-300'
          }`}
        >
          <div className="text-[10px] font-bold uppercase tracking-wider">Sisa Koin</div>
          <div className="font-display text-2xl font-bold leading-none mt-0.5">{remaining}</div>
        </div>
      </div>

      {/* 7 Division Rows */}
      <div className="space-y-2.5 mb-5">
        {BUDGET_POSTS.map((post) => {
          const count = allocations[post.faculty] || 0;
          return (
            <div
              key={post.id}
              className={`rounded-2xl p-3 border transition flex items-center justify-between gap-3 ${
                count > 0
                  ? 'bg-slate-800/90 border-amber-400/35'
                  : 'bg-slate-900/75 border-white/10'
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl shrink-0"
                  style={{ backgroundColor: `${post.color}22`, border: `1px solid ${post.color}44` }}
                >
                  {post.emoji}
                </div>
                <div className="min-w-0">
                  <div className="text-xs sm:text-sm font-bold text-white leading-tight truncate">
                    {post.label}
                  </div>
                  <div className="text-[11px] text-slate-400 truncate mt-0.5">{post.shortDesc}</div>
                  {count > 0 && (
                    <div className="flex items-center gap-1 mt-1.5 flex-wrap">
                      {Array.from({ length: count }).map((_, i) => (
                        <span
                          key={i}
                          className="w-2.5 h-2.5 rounded-full inline-block"
                          style={{ backgroundColor: post.color }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleRemove(post.faculty)}
                  disabled={count <= 0}
                  aria-label={`Kurangi koin ${post.label}`}
                  className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-30 flex items-center justify-center text-white active:scale-90 transition"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-5 text-center font-display font-bold text-base text-white">
                  {count}
                </span>
                <button
                  type="button"
                  onClick={() => handleAdd(post.faculty)}
                  disabled={remaining <= 0}
                  aria-label={`Tambah koin ${post.label}`}
                  className="w-8 h-8 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-30 flex items-center justify-center text-slate-950 active:scale-90 transition"
                >
                  <Plus className="w-4 h-4" strokeWidth={2.5} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Confirm Button */}
      <button
        type="button"
        onClick={handleSubmit}
        disabled={remaining > 0}
        className={`w-full py-4 px-5 rounded-2xl font-display font-bold text-base flex items-center justify-center gap-2 transition ${
          remaining === 0
            ? 'bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-slate-950 shadow-xl shadow-orange-500/25 active:scale-[0.98]'
            : 'bg-slate-800 text-slate-400 border border-white/10 cursor-not-allowed'
        }`}
      >
        <span>
          {remaining === 0
            ? 'Kunci Anggaran & Lanjut!'
            : `Alokasikan ${remaining} Koin Lagi`}
        </span>
        {remaining === 0 && <ArrowRight className="w-5 h-5" strokeWidth={2.5} />}
      </button>
    </div>
  );
}
