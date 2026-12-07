import React, { useEffect, useRef, useState } from 'react';
import { Gamepad2, Timer, Sparkles, ArrowRight } from 'lucide-react';
import { ARCADE_ITEMS } from '../data/minigames';
import { createEmptyScores } from '../utils/scoring';
import { playCatch, playClick, playTick } from '../utils/sound';

const GAME_DURATION = 15; // seconds
const CANVAS_WIDTH = 360;
const CANVAS_HEIGHT = 420;
const BAG_WIDTH = 76;
const BAG_HEIGHT = 44;

export default function MiniGameArcade({ onComplete }) {
  const [phase, setPhase] = useState('ready'); // 'ready' | 'playing' | 'done'
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [caughtCount, setCaughtCount] = useState(0);

  const canvasRef = useRef(null);
  const scoresRef = useRef(createEmptyScores());
  const bagXRef = useRef(CANVAS_WIDTH / 2);
  const itemsRef = useRef([]);
  const popupsRef = useRef([]);
  const comboRef = useRef(0);
  const lastSpawnRef = useRef(0);
  const startTimeRef = useRef(0);
  const lastSecTickRef = useRef(GAME_DURATION);
  const rafRef = useRef(null);

  const startGame = () => {
    playClick();
    scoresRef.current = createEmptyScores();
    bagXRef.current = CANVAS_WIDTH / 2;
    itemsRef.current = [];
    popupsRef.current = [];
    comboRef.current = 0;
    lastSpawnRef.current = 0;
    lastSecTickRef.current = GAME_DURATION;
    setCaughtCount(0);
    setTimeLeft(GAME_DURATION);
    setPhase('playing');
  };

  useEffect(() => {
    if (phase !== 'playing') return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = CANVAS_WIDTH * dpr;
    canvas.height = CANVAS_HEIGHT * dpr;
    ctx.scale(dpr, dpr);

    startTimeRef.current = performance.now();
    let prevTime = startTimeRef.current;

    const spawnItem = () => {
      const template = ARCADE_ITEMS[Math.floor(Math.random() * ARCADE_ITEMS.length)];
      itemsRef.current.push({
        ...template,
        x: 30 + Math.random() * (CANVAS_WIDTH - 60),
        y: -24,
        speed: 145 + Math.random() * 95,
        radius: 22,
      });
    };

    const drawRoundRect = (c, x, y, w, h, r) => {
      c.beginPath();
      c.moveTo(x + r, y);
      c.arcTo(x + w, y, x + w, y + h, r);
      c.arcTo(x + w, y + h, x, y + h, r);
      c.arcTo(x, y + h, x, y, r);
      c.arcTo(x, y, x + w, y, r);
      c.closePath();
    };

    const loop = (now) => {
      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;

      const elapsed = (now - startTimeRef.current) / 1000;
      const remaining = Math.max(0, GAME_DURATION - elapsed);
      const ceilSec = Math.ceil(remaining);

      if (ceilSec !== lastSecTickRef.current) {
        lastSecTickRef.current = ceilSec;
        setTimeLeft(ceilSec);
        if (ceilSec > 0 && ceilSec <= 3) {
          playTick();
        }
      }

      if (remaining <= 0) {
        setPhase('done');
        return;
      }

      // Spawn every ~0.58s
      if (now - lastSpawnRef.current > 580) {
        spawnItem();
        lastSpawnRef.current = now;
      }

      // Clear background
      const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
      grad.addColorStop(0, '#0F172A');
      grad.addColorStop(1, '#1E1B4B');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      // Subtle vertical lane lines
      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      ctx.lineWidth = 1;
      for (let lx = 60; lx < CANVAS_WIDTH; lx += 60) {
        ctx.beginPath();
        ctx.moveTo(lx, 0);
        ctx.lineTo(lx, CANVAS_HEIGHT);
        ctx.stroke();
      }

      // Bag bounds
      const bagLeft = bagXRef.current - BAG_WIDTH / 2;
      const bagTop = CANVAS_HEIGHT - BAG_HEIGHT - 16;

      // Update & draw falling items
      const nextItems = [];
      for (let i = 0; i < itemsRef.current.length; i += 1) {
        const item = itemsRef.current[i];
        item.y += item.speed * dt;

        // Check catch collision
        const hitX = item.x + item.radius * 0.7 >= bagLeft && item.x - item.radius * 0.7 <= bagLeft + BAG_WIDTH;
        const hitY = item.y + item.radius >= bagTop && item.y - item.radius <= bagTop + BAG_HEIGHT;

        if (hitX && hitY) {
          scoresRef.current[item.faculty] = (scoresRef.current[item.faculty] || 0) + 1;
          comboRef.current += 1;
          playCatch(comboRef.current);
          setCaughtCount((c) => c + 1);
          popupsRef.current.push({
            x: item.x,
            y: bagTop - 6,
            text: `+1 ${item.label}`,
            color: item.color,
            life: 0.7,
          });
          continue;
        }

        if (item.y - item.radius <= CANVAS_HEIGHT + 10) {
          // Draw glowing orb
          ctx.save();
          ctx.beginPath();
          ctx.arc(item.x, item.y, item.radius, 0, Math.PI * 2);
          ctx.fillStyle = `${item.color}33`;
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = item.color;
          ctx.stroke();

          ctx.font = '20px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(item.emoji, item.x, item.y + 1);
          ctx.restore();

          nextItems.push(item);
        }
      }
      itemsRef.current = nextItems;

      // Draw committee bag (player)
      ctx.save();
      drawRoundRect(ctx, bagLeft, bagTop, BAG_WIDTH, BAG_HEIGHT, 14);
      const bagGrad = ctx.createLinearGradient(bagLeft, bagTop, bagLeft, bagTop + BAG_HEIGHT);
      bagGrad.addColorStop(0, '#FBBF24');
      bagGrad.addColorStop(1, '#F97316');
      ctx.fillStyle = bagGrad;
      ctx.fill();
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = '#FEF3C7';
      ctx.stroke();

      ctx.font = 'bold 13px "Plus Jakarta Sans", sans-serif';
      ctx.fillStyle = '#0F172A';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('🎒 TAS', bagXRef.current, bagTop + BAG_HEIGHT / 2 + 1);
      ctx.restore();

      // Update & draw floating popups
      const nextPopups = [];
      for (let i = 0; i < popupsRef.current.length; i += 1) {
        const p = popupsRef.current[i];
        p.life -= dt;
        p.y -= 42 * dt;
        if (p.life > 0) {
          ctx.save();
          ctx.globalAlpha = Math.min(1, p.life * 1.6);
          ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
          ctx.fillStyle = '#FFFFFF';
          ctx.textAlign = 'center';
          ctx.fillText(p.text, p.x, p.y);
          ctx.restore();
          nextPopups.push(p);
        }
      }
      popupsRef.current = nextPopups;

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [phase]);

  const updateBagFromPointer = (clientX) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const relX = ((clientX - rect.left) / rect.width) * CANVAS_WIDTH;
    bagXRef.current = Math.max(BAG_WIDTH / 2 + 6, Math.min(CANVAS_WIDTH - BAG_WIDTH / 2 - 6, relX));
  };

  return (
    <div className="w-full max-w-md mx-auto px-4 pt-5 pb-10 flex flex-col items-center animate-slide-up">
      {/* Header */}
      <div className="w-full flex items-center justify-between mb-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/15 border border-rose-400/30 text-rose-300 text-xs font-bold">
          <Gamepad2 className="w-3.5 h-3.5" />
          Mini-Game 3 • Tangkap Gear
        </span>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-white/10 text-xs font-bold text-amber-300">
            🎒 {caughtCount}
          </span>
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
              timeLeft <= 3 && phase === 'playing'
                ? 'bg-rose-500/25 text-rose-300 animate-pulse'
                : 'bg-white/10 text-white'
            }`}
          >
            <Timer className="w-3.5 h-3.5" />
            {timeLeft}d
          </span>
        </div>
      </div>

      {/* Canvas Container */}
      <div className="relative w-full max-w-[360px] rounded-3xl overflow-hidden border-2 border-white/15 shadow-2xl shadow-black/50 bg-slate-900">
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          onPointerDown={(e) => {
            if (phase !== 'playing') return;
            e.currentTarget.setPointerCapture?.(e.pointerId);
            updateBagFromPointer(e.clientX);
          }}
          onPointerMove={(e) => {
            if (phase !== 'playing') return;
            if (e.buttons > 0 || e.pointerType === 'touch') {
              updateBagFromPointer(e.clientX);
            }
          }}
          className="w-full aspect-[360/420] block touch-none select-none cursor-ew-resize"
        />

        {/* Ready Overlay */}
        {phase === 'ready' && (
          <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center">
            <div className="text-5xl mb-3 animate-float-slow">🎒</div>
            <h2 className="font-display text-2xl font-bold text-white mb-2">
              Tangkap Gear Panitia!
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
              Geser tas panitia ke kiri &amp; kanan selama <span className="text-amber-300 font-bold">15 detik</span>{' '}
              untuk menangkap perlengkapan Pensi favoritmu!
            </p>
            <div className="flex flex-wrap justify-center gap-1.5 mb-6">
              {ARCADE_ITEMS.map((it) => (
                <span
                  key={it.faculty}
                  className="text-[11px] px-2 py-1 rounded-lg bg-white/10 text-slate-200 font-medium"
                >
                  {it.emoji} {it.label}
                </span>
              ))}
            </div>
            <button
              type="button"
              onClick={startGame}
              className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-slate-950 font-display font-bold text-base shadow-lg shadow-orange-500/25 active:scale-95 transition"
            >
              Mulai 15 Detik! 🚀
            </button>
          </div>
        )}

        {/* Done Overlay */}
        {phase === 'done' && (
          <div className="absolute inset-0 bg-slate-950/88 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-center animate-pop-in">
            <div className="w-16 h-16 rounded-2xl bg-amber-400/20 border border-amber-400/40 flex items-center justify-center mb-3">
              <Sparkles className="w-8 h-8 text-amber-300" />
            </div>
            <h3 className="font-display text-2xl font-bold text-white mb-1">Waktu Habis!</h3>
            <p className="text-sm text-slate-300 mb-6">
              Keren! Kamu berhasil menangkap{' '}
              <span className="text-amber-300 font-bold">{caughtCount} gear panitia</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                playClick();
                onComplete(scoresRef.current);
              }}
              className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-slate-950 font-display font-bold text-base shadow-lg shadow-orange-500/25 flex items-center justify-center gap-2 active:scale-95 transition"
            >
              <span>Lihat Hasil Peranku!</span>
              <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
            </button>
          </div>
        )}
      </div>

      {phase === 'playing' && (
        <p className="mt-3 text-xs text-slate-400 text-center">
          Sentuh &amp; geser jarimu di layar untuk menggerakkan tas panitia 👆
        </p>
      )}
    </div>
  );
}
