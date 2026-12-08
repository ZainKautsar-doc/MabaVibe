import React, { useEffect, useRef, useState } from 'react';
import { toPng } from 'html-to-image';
import { Download, RotateCcw, Briefcase, GraduationCap, Sparkles, CheckCircle2, Share2 } from 'lucide-react';
import { FACULTIES, getMascotPath } from '../data/faculties';
import { playClick, playFanfare } from '../utils/sound';
import StoryExportCard from './StoryExportCard';

export default function ResultScreen({ playerName, gender, result, onRestart }) {
  const faculty = FACULTIES[result.winnerId];
  const top3 = result.ranking.slice(0, 3);
  const winnerMatch = top3[0]?.matchPercent || 95;

  const [mascotFailed, setMascotFailed] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [exportNotice, setExportNotice] = useState('');
  const storyRef = useRef(null);

  useEffect(() => {
    playFanfare();
  }, []);

  const mascotSrc = getMascotPath(faculty.id, gender);

  const handleDownloadStory = async () => {
    if (!storyRef.current || exporting) return;
    playClick();
    setExporting(true);
    setExportNotice('');

    try {
      // Wait briefly to ensure fonts & mascot image are decoded
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const dataUrl = await toPng(storyRef.current, {
        width: 1080,
        height: 1920,
        pixelRatio: 1,
        cacheBust: true,
        backgroundColor: '#0F172A',
      });

      const safeName = (playerName || 'maba').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      const fileName = `MabaVibe-${safeName}-${faculty.id}-IGStory.png`;

      const link = document.createElement('a');
      link.download = fileName;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      setExportNotice('Kartu IG Story (1080×1920) berhasil diunduh! Upload & tag @kkn55karangresik ya!');
    } catch (err) {
      console.error('Export IG Story gagal:', err);
      setExportNotice('Gagal membuat gambar otomatis. Coba klik lagi atau screenshot layar ini ya!');
    } finally {
      setExporting(false);
    }
  };

  const handleShareNative = async () => {
    playClick();
    const shareText = `Aku main MabaVibe (KKN 55 Karangresik × Unsil) dan hasilnya cocok banget di ${faculty.name} (${faculty.title})! #NextMabaUnsil #KKN55Karangresik @kkn55karangresik`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `MabaVibe — ${faculty.name}`,
          text: shareText,
          url: window.location.href,
        });
      } catch {
        // user cancelled share
      }
    } else if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(`${shareText} ${window.location.href}`);
        setExportNotice('Teks hasil disalin! Tinggal tempel di caption IG/TikTok kamu.');
      } catch {
        // ignore
      }
    }
  };

  return (
    <div className="w-full max-w-md mx-auto px-4 pt-5 pb-12 animate-slide-up">
      {/* Main Result Hero Card */}
      <div
        className="relative rounded-3xl overflow-hidden border-2 p-5 sm:p-6 shadow-2xl mb-5"
        style={{
          borderColor: `${faculty.theme.border}99`,
          background: `linear-gradient(160deg, ${faculty.theme.gradientFrom} 0%, ${faculty.theme.gradientVia} 42%, #0F172A 100%)`,
        }}
      >
        {/* Top Tag */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-950/50 border border-white/20 text-amber-300 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            Hasil {playerName}
          </span>
          <span className="px-3 py-1 rounded-full bg-white/15 text-white text-xs font-extrabold">
            {winnerMatch}% Match
          </span>
        </div>

        {/* Mascot Display */}
        <div className="flex justify-center mb-4">
          <div
            className="w-44 h-44 sm:w-48 sm:h-48 rounded-3xl bg-white/15 border-2 flex items-center justify-center p-2.5 shadow-xl animate-float-slow"
            style={{ borderColor: `${faculty.theme.border}cc` }}
          >
            {!mascotFailed ? (
              <img
                src={mascotSrc}
                alt={`Maskot ${faculty.name}`}
                onError={() => setMascotFailed(true)}
                className="w-full h-full object-contain drop-shadow-lg"
              />
            ) : (
              <div className="text-center">
                <div className="text-6xl mb-1">{faculty.emoji}</div>
                <div className="font-display font-bold text-lg text-white">{faculty.id}</div>
              </div>
            )}
          </div>
        </div>

        {/* Faculty & Profession Title */}
        <div className="text-center">
          <p className="text-xs font-extrabold uppercase tracking-widest text-amber-300">
            {faculty.title}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight mt-1">
            {faculty.name}
          </h1>
          <div className="inline-block mt-2 px-3 py-1 rounded-full bg-slate-950/45 border border-white/15 text-xs font-semibold text-slate-100">
            Peran Pensi: {faculty.pensiRole}
          </div>
          <p className="mt-3 text-xs sm:text-sm text-slate-100/90 leading-relaxed">
            {faculty.vibeDescription}
          </p>
        </div>
      </div>

      {/* Primary Action: Download IG Story 9:16 */}
      <div className="space-y-2.5 mb-5">
        <button
          type="button"
          onClick={handleDownloadStory}
          disabled={exporting}
          className="w-full py-4 px-5 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 hover:brightness-110 active:scale-[0.98] disabled:opacity-60 transition font-display font-bold text-base text-slate-950 shadow-xl shadow-orange-500/25 flex items-center justify-center gap-2"
        >
          <Download className="w-5 h-5" strokeWidth={2.5} />
          <span>{exporting ? 'Menyiapkan Kartu 9:16...' : 'Download IG Story (9:16)'}</span>
        </button>

        {exportNotice && (
          <div className="flex items-start gap-2 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 px-3.5 py-2.5 text-xs font-medium text-emerald-200">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>{exportNotice}</span>
          </div>
        )}
      </div>

      {/* Prospek Kerja Utama */}
      <section className="rounded-3xl bg-slate-900/90 border border-white/15 p-5 mb-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-amber-400" />
            <h2 className="font-display text-base font-bold text-white">Prospek Kerja Utama</h2>
          </div>
          <span className="text-[11px] font-bold text-slate-400">
            {faculty.prospects.length} Profesi
          </span>
        </div>
        <div className="space-y-2.5">
          {faculty.prospects.map((job) => (
            <div
              key={job.title}
              className="rounded-2xl bg-white/[0.04] border border-white/10 px-3.5 py-3"
            >
              <div className="flex items-center gap-2">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: faculty.theme.secondary }}
                />
                <h3 className="text-xs sm:text-sm font-bold text-white leading-snug">
                  {job.title}
                </h3>
              </div>
              <p className="mt-1 pl-4 text-[11px] sm:text-xs text-slate-300 leading-relaxed">
                {job.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Daftar Semua Prodi di Unsil */}
      <section className="rounded-3xl bg-slate-900/90 border border-white/15 p-5 mb-4">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <GraduationCap className="w-4 h-4 text-cyan-400" />
            <h2 className="font-display text-base font-bold text-white">
              Semua Prodi di {faculty.shortName}
            </h2>
          </div>
          <span className="text-[11px] font-bold text-slate-400">{faculty.prodis.length} Prodi</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {faculty.prodis.map((prodi) => (
            <div
              key={prodi}
              className="px-3.5 py-2.5 rounded-xl border text-xs font-semibold text-white flex items-center gap-2"
              style={{
                backgroundColor: `${faculty.theme.primary}20`,
                borderColor: `${faculty.theme.border}45`,
              }}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: faculty.theme.secondary }}
              />
              <span>{prodi}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Top 3 Kecocokan Vibe */}
      <section className="rounded-3xl bg-slate-900/90 border border-white/15 p-5 mb-5">
        <h2 className="font-display text-sm font-bold text-slate-200 mb-3">
          Top 3 Kecocokan Vibemu di Unsil
        </h2>
        <div className="space-y-3">
          {top3.map((item, idx) => {
            const fac = FACULTIES[item.id];
            return (
              <div key={item.id}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-bold text-slate-200">
                    {idx === 0 ? '🏆 ' : `${idx + 1}. `}
                    {fac.shortName} — <span className="text-slate-400 font-medium">{fac.title}</span>
                  </span>
                  <span className="font-bold text-amber-300">{item.matchPercent}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${item.matchPercent}%`,
                      backgroundColor: fac.theme.secondary,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Secondary Buttons */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <button
          type="button"
          onClick={handleShareNative}
          className="py-3 px-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-display font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition"
        >
          <Share2 className="w-4 h-4" />
          <span>Bagikan</span>
        </button>
        <button
          type="button"
          onClick={() => {
            playClick();
            onRestart();
          }}
          className="py-3 px-4 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-white/10 text-slate-200 font-display font-bold text-sm flex items-center justify-center gap-2 active:scale-95 transition"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Main Lagi</span>
        </button>
      </div>

      {/* KKN 55 Branding Footer */}
      <div className="text-center text-xs text-slate-400 leading-relaxed">
        <div className="font-bold text-white">KKN 55 KARANGRESIK — UNIVERSITAS SILIWANGI</div>
        <div className="mt-0.5 text-amber-300 font-semibold">
          Tag IG &amp; TikTok: @kkn55karangresik
        </div>
        <div className="mt-0.5 text-[11px] text-slate-500">#NextMabaUnsil #KKN55Karangresik</div>
      </div>

      {/* Off-screen 1080x1920 IG Story Export Node */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          left: '-9999px',
          top: 0,
          width: 1080,
          height: 1920,
          pointerEvents: 'none',
          zIndex: -1,
        }}
      >
        <StoryExportCard
          ref={storyRef}
          playerName={playerName}
          gender={gender}
          faculty={faculty}
          matchPercent={winnerMatch}
        />
      </div>
    </div>
  );
}
