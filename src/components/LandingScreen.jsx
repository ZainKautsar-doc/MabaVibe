import React, { useState } from 'react';
import { ArrowRight, Sparkles, Gamepad2, Clock, Award, User } from 'lucide-react';
import { playClick } from '../utils/sound';

export default function LandingScreen({ initialName = '', initialGender = '', onStart }) {
  const [name, setName] = useState(initialName);
  const [gender, setGender] = useState(initialGender);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleaned = name.trim();
    if (!cleaned) {
      setError('Tulis nama panggilanmu dulu ya!');
      return;
    }
    if (!gender) {
      setError('Pilih jenis kelamin dulu buat maskot hasilmu!');
      return;
    }
    playClick();
    onStart({ name: cleaned, gender });
  };

  return (
    <div className="w-full max-w-md mx-auto px-4 pt-6 pb-10 flex flex-col items-center animate-slide-up">
      {/* Event Identity Pill */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-bold tracking-wide mb-5">
        <Sparkles className="w-3.5 h-3.5" />
        <span>KKN 55 KARANGRESIK • UNSIL</span>
      </div>

      {/* Hero Title */}
      <div className="text-center mb-6">
        <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
          Maba<span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-orange-400 to-rose-400">Vibe</span>
        </h1>
        <p className="mt-2 text-sm sm:text-base font-semibold text-amber-200/90">
          Misi Panitia Pensi Terbesar 🎪
        </p>
        <p className="mt-2 text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xs mx-auto">
          Jalani simulasi panitia Pensi + 3 mini-game seru, lalu temukan fakultas &amp; prodi{' '}
          <span className="text-white font-semibold">Universitas Siliwangi</span> yang paling cocok dengan vibemu!
        </p>
      </div>

      {/* Quick Feature Badges */}
      <div className="grid grid-cols-3 gap-2 w-full mb-6">
        <div className="rounded-2xl bg-white/5 border border-white/10 p-2.5 text-center">
          <Clock className="w-4 h-4 text-amber-400 mx-auto mb-1" />
          <div className="text-xs font-bold text-white">5–7 Menit</div>
          <div className="text-[10px] text-slate-400">Cepat &amp; Seru</div>
        </div>
        <div className="rounded-2xl bg-white/5 border border-white/10 p-2.5 text-center">
          <Gamepad2 className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
          <div className="text-xs font-bold text-white">3 Mini-Game</div>
          <div className="text-[10px] text-slate-400">Interaktif</div>
        </div>
        <div className="rounded-2xl bg-white/5 border border-white/10 p-2.5 text-center">
          <Award className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
          <div className="text-xs font-bold text-white">7 Fakultas</div>
          <div className="text-[10px] text-slate-400">Kartu IG Story</div>
        </div>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        className="w-full rounded-3xl bg-slate-900/90 border border-white/15 p-5 shadow-2xl shadow-black/40 space-y-5"
      >
        {/* Name Input */}
        <div>
          <label htmlFor="player-name" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
            Nama Panggilanmu
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="player-name"
              type="text"
              maxLength={24}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              placeholder="Contoh: Raka, Nabila, Daffa..."
              className="w-full pl-10 pr-4 py-3.5 rounded-2xl bg-slate-950/90 border border-slate-700 focus:border-amber-400 focus:ring-2 focus:ring-amber-400/25 outline-none text-white placeholder:text-slate-500 text-sm font-semibold transition"
            />
          </div>
        </div>

        {/* Gender Selection */}
        <div>
          <span className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
            Pilih Karakter Maskotmu
          </span>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                playClick();
                setGender('l');
                if (error) setError('');
              }}
              className={`relative flex flex-col items-center justify-center py-3.5 px-3 rounded-2xl border-2 transition-all active:scale-95 ${
                gender === 'l'
                  ? 'bg-sky-500/20 border-sky-400 text-white shadow-lg shadow-sky-500/20'
                  : 'bg-slate-950/70 border-slate-700/80 text-slate-300 hover:border-slate-500'
              }`}
            >
              <span className="text-2xl mb-1" role="img" aria-label="Laki-laki">
                👦🏻
              </span>
              <span className="text-sm font-bold">Laki-laki</span>
              <span className="text-[11px] text-slate-400 mt-0.5">Maskot Cowok</span>
            </button>

            <button
              type="button"
              onClick={() => {
                playClick();
                setGender('p');
                if (error) setError('');
              }}
              className={`relative flex flex-col items-center justify-center py-3.5 px-3 rounded-2xl border-2 transition-all active:scale-95 ${
                gender === 'p'
                  ? 'bg-pink-500/20 border-pink-400 text-white shadow-lg shadow-pink-500/20'
                  : 'bg-slate-950/70 border-slate-700/80 text-slate-300 hover:border-slate-500'
              }`}
            >
              <span className="text-2xl mb-1" role="img" aria-label="Perempuan">
                👧🏻
              </span>
              <span className="text-sm font-bold">Perempuan</span>
              <span className="text-[11px] text-slate-400 mt-0.5">Maskot Cewek</span>
            </button>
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
          <span>Mulai Misi Panitia!</span>
          <ArrowRight className="w-5 h-5" strokeWidth={2.5} />
        </button>
      </form>

      {/* Footer Info */}
      <p className="mt-6 text-[11px] text-slate-400 text-center leading-relaxed">
        Desa Karangresik, Kec. Jamanis, Kab. Tasikmalaya • Desember 2026
        <br />
        <span className="text-amber-300/90 font-semibold">@kkn55karangresik</span> • #NextMabaUnsil
      </p>
    </div>
  );
}
