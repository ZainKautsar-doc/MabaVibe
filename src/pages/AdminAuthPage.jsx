import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldCheck, PlusCircle, LogIn, ArrowLeft, Sparkles, Monitor } from 'lucide-react';
import { generateRoomCode } from '../utils/partyHost';

const ADMIN_PIN_STORAGE_KEY = 'mabavibe_admin_pin';
const DEFAULT_FRONTEND_PIN = import.meta.env.VITE_ADMIN_PIN || '552026';

export default function AdminAuthPage() {
  const navigate = useNavigate();
  const [pin, setPin] = useState(() => sessionStorage.getItem(ADMIN_PIN_STORAGE_KEY) || '');
  const [unlocked, setUnlocked] = useState(
    () => Boolean(sessionStorage.getItem(ADMIN_PIN_STORAGE_KEY))
  );
  const [pinError, setPinError] = useState('');

  const [className, setClassName] = useState('');
  const [existingCode, setExistingCode] = useState('');

  const handlePinSubmit = (e) => {
    e.preventDefault();
    const cleaned = pin.trim();
    if (!cleaned) {
      setPinError('Masukkan PIN Panitia KKN terlebih dahulu.');
      return;
    }
    if (cleaned !== String(DEFAULT_FRONTEND_PIN).trim()) {
      setPinError('PIN tidak cocok. Cek PIN panitia di file .env (default lokal: 552026).');
      return;
    }
    sessionStorage.setItem(ADMIN_PIN_STORAGE_KEY, cleaned);
    setUnlocked(true);
    setPinError('');
  };

  const handleCreateRoom = (e) => {
    e.preventDefault();
    const newCode = generateRoomCode(5);
    const trimmedClass = className.trim() || `Kelas ${newCode}`;
    sessionStorage.setItem(`mabavibe_room_class_${newCode}`, trimmedClass);
    navigate(`/admin/room/${newCode}`);
  };

  const handleJoinExisting = (e) => {
    e.preventDefault();
    const code = existingCode.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '');
    if (code.length < 3) return;
    navigate(`/admin/room/${code}`);
  };

  return (
    <div className="min-h-dvh bg-grid-dots flex flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-xl">
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-white transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Halaman Siswa</span>
          </Link>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-bold">
            <Monitor className="w-3.5 h-3.5" />
            Desktop Admin Mode
          </span>
        </div>

        <div className="rounded-3xl bg-slate-900/95 border border-white/15 p-6 sm:p-8 shadow-2xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 flex items-center justify-center shadow-lg">
              <Sparkles className="w-6 h-6 text-slate-950" strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-white leading-tight">
                Admin Room <span className="text-amber-400">MabaVibe</span>
              </h1>
              <p className="text-xs text-slate-400">
                KKN 55 Karangresik • Kontrol Kelas Realtime &amp; Layar Proyektor
              </p>
            </div>
          </div>

          {!unlocked ? (
            <form onSubmit={handlePinSubmit} className="space-y-4">
              <div>
                <label htmlFor="admin-pin" className="block text-xs font-bold uppercase tracking-wider text-slate-300 mb-2">
                  PIN / Passcode Panitia KKN
                </label>
                <div className="relative">
                  <ShieldCheck className="w-5 h-5 text-amber-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="admin-pin"
                    type="password"
                    value={pin}
                    onChange={(e) => {
                      setPin(e.target.value);
                      if (pinError) setPinError('');
                    }}
                    placeholder="Masukkan PIN Panitia..."
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-950/90 border border-slate-700 focus:border-amber-400 outline-none text-white font-mono text-lg tracking-widest"
                  />
                </div>
                <p className="mt-2 text-[11px] text-slate-500">
                  Tips: PIN default lokal adalah <span className="font-mono text-slate-300">552026</span> (dapat diubah via env <span className="font-mono">VITE_ADMIN_PIN</span> &amp; <span className="font-mono">ADMIN_PIN</span>).
                </p>
              </div>

              {pinError && (
                <div className="text-xs font-semibold text-rose-300 bg-rose-500/15 border border-rose-500/30 rounded-xl px-3.5 py-2.5">
                  {pinError}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-slate-950 font-display font-bold text-base shadow-lg active:scale-[0.99] transition"
              >
                Buka Akses Admin
              </button>
            </form>
          ) : (
            <div className="space-y-6">
              {/* Create New Room */}
              <form onSubmit={handleCreateRoom} className="rounded-2xl bg-slate-950/70 border border-white/10 p-5 space-y-4">
                <div className="flex items-center gap-2 text-sm font-bold text-white">
                  <PlusCircle className="w-4 h-4 text-emerald-400" />
                  <span>Buat Room Kelas Baru</span>
                </div>
                <div>
                  <label htmlFor="class-name" className="block text-xs font-semibold text-slate-400 mb-1.5">
                    Nama Sekolah / Kelas (Opsional)
                  </label>
                  <input
                    id="class-name"
                    type="text"
                    maxLength={60}
                    value={className}
                    onChange={(e) => setClassName(e.target.value)}
                    placeholder="Contoh: SMAN 1 Jamanis — XI IPA 2"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900 border border-white/15 focus:border-amber-400 outline-none text-sm text-white placeholder:text-slate-500"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 px-5 rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 hover:brightness-110 text-slate-950 font-display font-bold text-base shadow-lg transition"
                >
                  Buat Room &amp; Tampilkan QR Proyektor
                </button>
              </form>

              {/* Rejoin Existing Room */}
              <form onSubmit={handleJoinExisting} className="rounded-2xl bg-slate-950/70 border border-white/10 p-5 space-y-3">
                <div className="flex items-center gap-2 text-sm font-bold text-slate-200">
                  <LogIn className="w-4 h-4 text-cyan-400" />
                  <span>Buka Kembali Room yang Sedang Berjalan</span>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    maxLength={12}
                    value={existingCode}
                    onChange={(e) => setExistingCode(e.target.value.toUpperCase())}
                    placeholder="Kode Room (mis. X9K2P)"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-white/15 focus:border-cyan-400 outline-none text-sm font-mono uppercase text-white placeholder:text-slate-500"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-sm font-bold text-white transition"
                  >
                    Buka
                  </button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
