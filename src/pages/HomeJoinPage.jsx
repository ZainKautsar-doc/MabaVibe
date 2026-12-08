import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { QrCode, ArrowRight, Sparkles, Monitor, Play } from 'lucide-react';
import TopBar from '../components/TopBar';
import { getMuted, setMuted, playClick } from '../utils/sound';

export default function HomeJoinPage() {
  const navigate = useNavigate();
  const [roomCode, setRoomCode] = useState('');
  const [error, setError] = useState('');
  const [muted, setMutedState] = useState(() => getMuted());

  const handleToggleMute = () => {
    const next = setMuted(!muted);
    setMutedState(next);
    if (!next) playClick();
  };

  const handleJoin = (e) => {
    e.preventDefault();
    const cleaned = roomCode.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '');
    if (cleaned.length < 3) {
      setError('Masukkan kode room dari layar proyektor (minimal 3 karakter).');
      return;
    }
    playClick();
    navigate(`/join/${cleaned}`);
  };

  return (
    <div className="min-h-dvh flex flex-col bg-grid-dots">
      <TopBar muted={muted} onToggleMute={handleToggleMute} />

      <main className="flex-1 w-full max-w-md mx-auto px-4 pt-8 pb-12 flex flex-col items-center animate-slide-up">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-bold tracking-wide mb-5">
          <Sparkles className="w-3.5 h-3.5" />
          <span>KKN 55 KARANGRESIK • UNSIL</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white text-center leading-tight">
          Maba<span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400">Vibe</span>
        </h1>
        <p className="mt-2 text-sm text-slate-300 text-center max-w-xs leading-relaxed mb-7">
          Scan <span className="text-amber-300 font-semibold">QR Code</span> di proyektor kelas untuk langsung masuk room, atau ketik kode room di bawah!
        </p>

        {/* Join Room Form */}
        <form
          onSubmit={handleJoin}
          className="w-full rounded-3xl bg-slate-900/90 border border-white/15 p-5 shadow-2xl shadow-black/40 space-y-4 mb-5"
        >
          <div>
            <label htmlFor="room-code" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
              Kode Room Kelas
            </label>
            <div className="relative">
              <QrCode className="w-5 h-5 text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="room-code"
                type="text"
                maxLength={12}
                value={roomCode}
                onChange={(e) => {
                  setRoomCode(e.target.value.toUpperCase());
                  if (error) setError('');
                }}
                placeholder="Contoh: UNSIL5"
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-950/90 border border-slate-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/25 outline-none text-white placeholder:text-slate-500 font-display text-lg font-bold tracking-widest uppercase transition"
              />
            </div>
          </div>

          {error && (
            <div className="text-xs font-semibold text-rose-300 bg-rose-500/15 border border-rose-500/30 rounded-xl px-3.5 py-2.5 text-center">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full py-4 px-5 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 hover:brightness-110 active:scale-[0.98] transition font-display font-bold text-base text-slate-950 shadow-xl shadow-orange-500/25 flex items-center justify-center gap-2"
          >
            <span>Masuk Room Kelas</span>
            <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
          </button>
        </form>

        {/* Secondary Links */}
        <div className="w-full grid grid-cols-1 gap-3">
          <Link
            to="/solo"
            onClick={() => playClick()}
            className="w-full py-3.5 px-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 font-display font-bold text-sm flex items-center justify-center gap-2 transition"
          >
            <Play className="w-4 h-4 text-emerald-400" />
            <span>Main Mode Solo (Tanpa Room)</span>
          </Link>

          <Link
            to="/admin"
            onClick={() => playClick()}
            className="w-full py-3 px-4 rounded-2xl bg-slate-900/70 hover:bg-slate-800/80 border border-white/10 text-slate-400 hover:text-amber-300 font-semibold text-xs flex items-center justify-center gap-2 transition"
          >
            <Monitor className="w-4 h-4" />
            <span>Dashboard Admin Panitia KKN (/admin)</span>
          </Link>
        </div>

        <p className="mt-8 text-[11px] text-slate-500 text-center">
          @kkn55karangresik • #NextMabaUnsil • Universitas Siliwangi
        </p>
      </main>
    </div>
  );
}
