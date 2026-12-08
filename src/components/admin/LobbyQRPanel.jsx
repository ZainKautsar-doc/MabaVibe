import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Copy, Check, Play, Users, X, Lock } from 'lucide-react';

export default function LobbyQRPanel({
  roomCode,
  className,
  status,
  isLocked,
  participants,
  privacyMode,
  onStartGame,
  onKick,
}) {
  const [copied, setCopied] = useState(false);
  const joinUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/join/${roomCode}`
      : `/join/${roomCode}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(joinUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left: Projector QR Card */}
      <div className="lg:col-span-5 rounded-3xl bg-slate-900/90 border border-white/15 p-6 sm:p-8 flex flex-col items-center text-center shadow-2xl">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/15 border border-amber-400/30 text-amber-300 text-xs font-bold mb-4">
          SCAN QR CODE UNTUK MASUK ROOM
        </span>

        <div className="p-5 rounded-3xl bg-white shadow-2xl shadow-black/40 mb-5">
          <QRCodeSVG
            value={joinUrl}
            size={240}
            level="M"
            includeMargin={false}
            bgColor="#FFFFFF"
            fgColor="#0F172A"
          />
        </div>

        <div className="text-xs font-bold uppercase tracking-widest text-slate-400">
          Kode Room Kelas
        </div>
        <div className="font-display text-5xl font-bold tracking-[0.2em] text-amber-300 mt-1 mb-3">
          {roomCode}
        </div>

        <div className="w-full rounded-2xl bg-slate-950/80 border border-white/10 px-3.5 py-2.5 flex items-center justify-between gap-2 mb-4">
          <span className="text-xs text-slate-300 truncate font-mono">{joinUrl}</span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white shrink-0 transition"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Tersalin' : 'Salin'}</span>
          </button>
        </div>

        {isLocked && (
          <div className="w-full rounded-xl bg-amber-500/15 border border-amber-400/30 px-3 py-2 text-xs font-semibold text-amber-200 flex items-center justify-center gap-2">
            <Lock className="w-3.5 h-3.5" />
            <span>Room sedang dikunci (siswa baru tidak dapat bergabung)</span>
          </div>
        )}
      </div>

      {/* Right: Joined Students & Start Control */}
      <div className="lg:col-span-7 rounded-3xl bg-slate-900/90 border border-white/15 p-6 sm:p-8 flex flex-col min-h-[460px] shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">{className}</h2>
            <p className="text-sm text-slate-400 mt-0.5">
              Tunggu seluruh siswa scan QR, lalu klik tombol Mulai agar satu kelas mulai bersamaan.
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-cyan-500/15 border border-cyan-400/30 text-cyan-300">
            <Users className="w-5 h-5" />
            <span className="font-display text-2xl font-bold">{participants.length}</span>
            <span className="text-xs font-bold uppercase">Siswa</span>
          </div>
        </div>

        {/* Joined Chips */}
        <div className="flex-1 py-6">
          {participants.length === 0 ? (
            <div className="h-full min-h-[220px] flex flex-col items-center justify-center text-center text-slate-400 border-2 border-dashed border-white/10 rounded-2xl p-6">
              <Users className="w-10 h-10 text-slate-600 mb-2" />
              <p className="font-semibold text-slate-300">Belum ada siswa yang bergabung</p>
              <p className="text-xs text-slate-500 mt-1">
                Arahkan kamera HP siswa ke QR Code di sebelah kiri.
              </p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2.5">
              {participants.map((p, idx) => (
                <div
                  key={p.id}
                  className="inline-flex items-center gap-2 pl-3 pr-2 py-2 rounded-2xl bg-slate-800/90 border border-white/10 text-sm font-semibold text-white animate-pop-in"
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      p.connected ? 'bg-emerald-400' : 'bg-amber-400'
                    }`}
                  />
                  <span>{p.gender === 'p' ? '👧🏻' : '👦🏻'}</span>
                  <span>{privacyMode ? `Siswa #${idx + 1}` : p.name}</span>
                  <button
                    type="button"
                    onClick={() => onKick(p.id)}
                    title="Keluarkan peserta duplikat"
                    className="p-1 rounded-lg text-slate-400 hover:text-rose-300 hover:bg-rose-500/20 transition"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Start Action */}
        <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-4">
          <div className="text-xs text-slate-400">
            Status Sesi:{' '}
            <span className="font-bold text-white">
              {status === 'LOBBY' ? 'Menunggu di Lobby' : status === 'PLAYING' ? 'Sedang Berlangsung' : 'Selesai'}
            </span>
          </div>

          {status === 'LOBBY' ? (
            <button
              type="button"
              onClick={onStartGame}
              disabled={participants.length === 0}
              className="px-7 py-4 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 hover:brightness-110 disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98] transition font-display font-bold text-base text-slate-950 shadow-xl shadow-orange-500/25 flex items-center gap-2"
            >
              <Play className="w-5 h-5 fill-slate-950" />
              <span>Mulai Permainan Serentak ({participants.length})</span>
            </button>
          ) : (
            <span className="px-4 py-2 rounded-xl bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
              Permainan sudah dimulai — siswa baru yang scan QR akan langsung masuk ke Soal 1.
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
