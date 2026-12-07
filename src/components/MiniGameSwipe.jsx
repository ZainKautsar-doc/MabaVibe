import React, { useState, useRef } from 'react';
import { ThumbsUp, X, Sparkles } from 'lucide-react';
import { SWIPE_CARDS } from '../data/minigames';
import { createEmptyScores } from '../utils/scoring';
import { playSwipeYes, playSwipeNo } from '../utils/sound';

export default function MiniGameSwipe({ onComplete }) {
  const [index, setIndex] = useState(0);
  const [scores, setScores] = useState(() => createEmptyScores());
  const [dragX, setDragX] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [exitDir, setExitDir] = useState(null);
  const startXRef = useRef(0);
  const lockedRef = useRef(false);

  const currentCard = SWIPE_CARDS[index];
  const nextCard = SWIPE_CARDS[index + 1];

  const commitChoice = (approved) => {
    if (lockedRef.current || !currentCard) return;
    lockedRef.current = true;

    if (approved) {
      playSwipeYes();
    } else {
      playSwipeNo();
    }

    const updatedScores = approved
      ? { ...scores, [currentCard.faculty]: (scores[currentCard.faculty] || 0) + 1 }
      : scores;

    setScores(updatedScores);
    setExitDir(approved ? 'right' : 'left');
    setIsDragging(false);

    setTimeout(() => {
      if (index + 1 >= SWIPE_CARDS.length) {
        onComplete(updatedScores);
      } else {
        setIndex((prev) => prev + 1);
        setDragX(0);
        setExitDir(null);
        lockedRef.current = false;
      }
    }, 240);
  };

  const handlePointerDown = (e) => {
    if (lockedRef.current) return;
    startXRef.current = e.clientX;
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging || lockedRef.current) return;
    const dx = e.clientX - startXRef.current;
    setDragX(dx);
  };

  const handlePointerUp = () => {
    if (!isDragging || lockedRef.current) return;
    setIsDragging(false);
    if (dragX > 75) {
      commitChoice(true);
    } else if (dragX < -75) {
      commitChoice(false);
    } else {
      setDragX(0);
    }
  };

  const rotation = exitDir === 'right' ? 18 : exitDir === 'left' ? -18 : Math.max(-16, Math.min(16, dragX / 12));
  const translateX = exitDir === 'right' ? 380 : exitDir === 'left' ? -380 : dragX;
  const opacity = exitDir ? 0 : 1;

  const yesOpacity = exitDir === 'right' ? 1 : Math.min(1, Math.max(0, (dragX - 20) / 80));
  const noOpacity = exitDir === 'left' ? 1 : Math.min(1, Math.max(0, (-dragX - 20) / 80));

  return (
    <div className="w-full max-w-md mx-auto px-4 pt-5 pb-10 flex flex-col items-center animate-slide-up">
      {/* Header */}
      <div className="w-full flex items-center justify-between mb-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-400/15 border border-cyan-400/30 text-cyan-300 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          Mini-Game 1 • Rapat Kilat
        </span>
        <span className="text-xs font-bold text-slate-400">
          Ide {Math.min(index + 1, SWIPE_CARDS.length)}/{SWIPE_CARDS.length}
        </span>
      </div>

      <p className="text-xs sm:text-sm text-slate-300 text-center mb-5 max-w-xs">
        Geser <span className="text-emerald-400 font-bold">KANAN</span> jika setuju ide Pensi ini, atau{' '}
        <span className="text-rose-400 font-bold">KIRI</span> untuk skip!
      </p>

      {/* Card Stack */}
      <div className="relative w-full h-[320px] sm:h-[340px] mb-6 select-none">
        {/* Background Next Card */}
        {nextCard && (
          <div className="absolute inset-0 rounded-3xl bg-slate-900/60 border border-white/10 p-6 flex flex-col justify-center items-center text-center scale-95 translate-y-3 opacity-60 pointer-events-none">
            <div className="text-4xl mb-3">{nextCard.emoji}</div>
            <div className="font-display text-lg font-bold text-white/80">{nextCard.title}</div>
          </div>
        )}

        {/* Active Draggable Card */}
        {currentCard && (
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{
              transform: `translateX(${translateX}px) rotate(${rotation}deg)`,
              opacity,
              transition: isDragging ? 'none' : 'transform 0.25s ease-out, opacity 0.24s ease-out',
              touchAction: 'none',
            }}
            className="absolute inset-0 rounded-3xl bg-gradient-to-b from-slate-800 to-slate-900 border-2 border-white/15 p-6 shadow-2xl shadow-black/50 flex flex-col justify-between cursor-grab active:cursor-grabbing overflow-hidden"
          >
            {/* Swipe Stamp Overlays */}
            <div
              style={{ opacity: yesOpacity }}
              className="pointer-events-none absolute top-5 left-5 px-3 py-1 rounded-xl border-2 border-emerald-400 bg-emerald-500/20 text-emerald-300 font-display font-bold text-sm -rotate-12"
            >
              SETUJU! ✓
            </div>
            <div
              style={{ opacity: noOpacity }}
              className="pointer-events-none absolute top-5 right-5 px-3 py-1 rounded-xl border-2 border-rose-400 bg-rose-500/20 text-rose-300 font-display font-bold text-sm rotate-12"
            >
              SKIP ✕
            </div>

            <div className="flex justify-center mt-2">
              <span
                className="px-3 py-1 rounded-full text-xs font-bold border"
                style={{
                  backgroundColor: `${currentCard.color}25`,
                  borderColor: `${currentCard.color}66`,
                  color: '#F8FAFC',
                }}
              >
                {currentCard.tag}
              </span>
            </div>

            <div className="text-center my-auto px-1">
              <div
                className="w-20 h-20 rounded-3xl mx-auto mb-4 flex items-center justify-center text-4xl shadow-lg"
                style={{ backgroundColor: `${currentCard.color}28`, border: `1px solid ${currentCard.color}55` }}
              >
                {currentCard.emoji}
              </div>
              <h3 className="font-display text-xl font-bold text-white leading-snug mb-2">
                {currentCard.title}
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">{currentCard.description}</p>
            </div>

            <div className="text-center text-[11px] font-semibold text-slate-500">
              ← Geser Kiri (Skip) • Geser Kanan (Setuju) →
            </div>
          </div>
        )}
      </div>

      {/* Tap Controls */}
      <div className="grid grid-cols-2 gap-4 w-full">
        <button
          type="button"
          onClick={() => commitChoice(false)}
          className="py-3.5 px-4 rounded-2xl bg-rose-500/15 hover:bg-rose-500/25 border-2 border-rose-500/40 text-rose-300 font-display font-bold text-base flex items-center justify-center gap-2 active:scale-95 transition"
        >
          <X className="w-5 h-5" strokeWidth={2.5} />
          <span>Skip</span>
        </button>
        <button
          type="button"
          onClick={() => commitChoice(true)}
          className="py-3.5 px-4 rounded-2xl bg-emerald-500/20 hover:bg-emerald-500/30 border-2 border-emerald-400/50 text-emerald-300 font-display font-bold text-base flex items-center justify-center gap-2 active:scale-95 transition"
        >
          <ThumbsUp className="w-5 h-5" strokeWidth={2.5} />
          <span>Setuju!</span>
        </button>
      </div>
    </div>
  );
}
