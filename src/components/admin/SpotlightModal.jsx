import React, { useState } from 'react';
import { X, Briefcase, GraduationCap, Sparkles } from 'lucide-react';
import { FACULTIES, getMascotPath } from '../../data/faculties';

export default function SpotlightModal({ participant, privacyMode, onClose }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!participant || !participant.result?.winnerId) return null;
  const faculty = FACULTIES[participant.result.winnerId];
  if (!faculty) return null;

  const mascotSrc = getMascotPath(faculty.id, participant.gender);

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-pop-in"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2rem] border-2 shadow-2xl p-6 sm:p-10"
        style={{
          borderColor: `${faculty.theme.border}cc`,
          background: `linear-gradient(150deg, ${faculty.theme.gradientFrom} 0%, ${faculty.theme.gradientVia} 38%, #0F172A 100%)`,
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup Spotlight"
          className="absolute top-5 right-5 p-2.5 rounded-2xl bg-slate-950/60 hover:bg-slate-950 text-white border border-white/15 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Left: Mascot & Identity */}
          <div className="md:col-span-5 flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-950/55 border border-white/20 text-amber-300 text-xs font-bold mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              SPOTLIGHT KELAS • {participant.result.matchPercent}% MATCH
            </span>

            <div
              className="w-56 h-56 rounded-3xl bg-white/15 border-2 p-3 flex items-center justify-center shadow-2xl mb-4"
              style={{ borderColor: `${faculty.theme.border}` }}
            >
              {!imgFailed ? (
                <img
                  src={mascotSrc}
                  alt={faculty.name}
                  onError={() => setImgFailed(true)}
                  className="w-full h-full object-contain drop-shadow-xl"
                />
              ) : (
                <div className="text-7xl">{faculty.emoji}</div>
              )}
            </div>

            <div className="font-display text-3xl font-bold text-white">
              {privacyMode ? 'Perwakilan Siswa' : participant.name}
            </div>
            <div className="mt-1 px-3 py-1 rounded-full bg-white/15 text-xs font-semibold text-slate-100">
              Peran Pensi: {faculty.pensiRole}
            </div>
          </div>

          {/* Right: Faculty Details */}
          <div className="md:col-span-7 space-y-5">
            <div>
              <div className="text-sm font-extrabold uppercase tracking-widest text-amber-300">
                {faculty.title}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white leading-tight mt-1">
                {faculty.name}
              </h2>
              <p className="mt-2 text-sm text-slate-100/90 leading-relaxed">
                {faculty.vibeDescription}
              </p>
            </div>

            {/* Prospek Kerja */}
            <div className="rounded-2xl bg-slate-950/55 border border-white/15 p-4">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300 mb-2.5">
                <Briefcase className="w-4 h-4" />
                <span>Prospek Kerja Utama</span>
              </div>
              <div className="space-y-2">
                {faculty.prospects.map((job) => (
                  <div
                    key={job.title}
                    className="px-3 py-2 rounded-xl bg-white/[0.07] border border-white/10"
                  >
                    <div className="text-xs font-bold text-white">{job.title}</div>
                    <p className="mt-0.5 text-[11px] text-slate-300 leading-relaxed">
                      {job.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Daftar Prodi */}
            <div className="rounded-2xl bg-slate-950/55 border border-white/15 p-4">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-cyan-300 mb-2.5">
                <GraduationCap className="w-4 h-4" />
                <span>Semua Prodi di {faculty.shortName} ({faculty.prodis.length} Prodi)</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {faculty.prodis.map((prodi) => (
                  <div
                    key={prodi}
                    className="px-3 py-2 rounded-xl text-xs font-bold text-white border"
                    style={{
                      backgroundColor: `${faculty.theme.primary}35`,
                      borderColor: `${faculty.theme.border}70`,
                    }}
                  >
                    • {prodi}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
