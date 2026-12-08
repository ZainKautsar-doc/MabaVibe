import React from 'react';
import { Sparkles, Wifi, WifiOff, Users } from 'lucide-react';

export default function StudentLobby({ playerName, gender, roomInfo, connectionState }) {
  const isConnected = connectionState === 'connected';

  return (
    <div className="w-full max-w-md mx-auto px-4 pt-8 pb-12 flex flex-col items-center text-center animate-slide-up">
      {/* Room Badge */}
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-bold mb-6">
        <Users className="w-3.5 h-3.5" />
        <span>
          {roomInfo.className} • Room {roomInfo.roomCode}
        </span>
      </div>

      {/* Pulsing Waiting Icon */}
      <div className="relative w-28 h-28 mb-6 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-amber-400/20 animate-ping" />
        <div className="relative w-24 h-24 rounded-full bg-slate-900 border-2 border-amber-400/50 flex items-center justify-center shadow-2xl">
          <span className="text-4xl" role="img" aria-label="Karakter">
            {gender === 'p' ? '👧🏻' : '👦🏻'}
          </span>
        </div>
      </div>

      <h1 className="font-display text-2xl sm:text-3xl font-bold text-white mb-2">
        Halo, <span className="text-amber-300">{playerName}</span>!
      </h1>
      <p className="text-sm text-slate-300 max-w-xs leading-relaxed mb-6">
        Kamu sudah masuk ke ruang kelas. Tunggu sebentar ya—permainan akan mulai otomatis begitu{' '}
        <span className="text-white font-semibold">Panitia KKN</span> menekan tombol{' '}
        <span className="text-amber-300 font-bold">Mulai</span>!
      </p>

      {/* Status Card */}
      <div className="w-full rounded-3xl bg-slate-900/90 border border-white/15 p-5 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400 font-medium">Status Koneksi</span>
          <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full font-bold ${
              isConnected
                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                : 'bg-amber-500/15 text-amber-300 border border-amber-400/30'
            }`}
          >
            {isConnected ? <Wifi className="w-3.5 h-3.5" /> : <WifiOff className="w-3.5 h-3.5" />}
            {isConnected ? 'Terhubung Live' : 'Menyambung ulang...'}
          </span>
        </div>

        <div className="flex items-center justify-between text-xs">
          <span className="text-slate-400 font-medium">Karakter Maskot</span>
          <span className="font-bold text-white">
            {gender === 'p' ? 'Perempuan (Cewek)' : 'Laki-laki (Cowok)'}
          </span>
        </div>

        <div className="pt-2 border-t border-white/10 flex items-center justify-center gap-2 text-xs text-amber-300 font-semibold">
          <Sparkles className="w-4 h-4 animate-pulse" />
          <span>Jangan tutup halaman ini, siap-siap mulai!</span>
        </div>
      </div>
    </div>
  );
}
