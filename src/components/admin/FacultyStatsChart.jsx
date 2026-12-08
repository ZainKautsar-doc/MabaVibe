import React from 'react';
import { FACULTIES, FACULTY_IDS } from '../../data/faculties';

export default function FacultyStatsChart({ participants, selectedFaculty, onSelectFaculty }) {
  const finished = participants.filter((p) => p.finished && p.result?.winnerId);
  const totalFinished = finished.length;

  const counts = FACULTY_IDS.reduce((acc, id) => {
    acc[id] = 0;
    return acc;
  }, {});

  finished.forEach((p) => {
    const wid = p.result.winnerId;
    if (counts[wid] !== undefined) counts[wid] += 1;
  });

  const maxCount = Math.max(1, ...Object.values(counts));

  return (
    <div className="rounded-3xl bg-slate-900/90 border border-white/15 p-6 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
        <div>
          <h3 className="font-display text-lg font-bold text-white">
            Distribusi Live 7 Fakultas Unsil
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Klik kartu fakultas untuk memfilter daftar siswa di bawah ({totalFinished} dari{' '}
            {participants.length} siswa telah selesai).
          </p>
        </div>
        {selectedFaculty !== 'ALL' && (
          <button
            type="button"
            onClick={() => onSelectFaculty('ALL')}
            className="text-xs font-bold text-amber-300 hover:text-amber-200 underline"
          >
            Reset Filter Fakultas
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-7 gap-3">
        {FACULTY_IDS.map((id) => {
          const fac = FACULTIES[id];
          const count = counts[id];
          const pct = totalFinished > 0 ? Math.round((count / totalFinished) * 100) : 0;
          const barHeight = totalFinished > 0 ? Math.max(8, Math.round((count / maxCount) * 100)) : 8;
          const isActive = selectedFaculty === id;

          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectFaculty(isActive ? 'ALL' : id)}
              className={`text-left rounded-2xl p-3.5 border transition-all flex flex-col justify-between ${
                isActive
                  ? 'bg-white/15 border-amber-400 ring-2 ring-amber-400/30 scale-[1.02]'
                  : 'bg-slate-950/70 border-white/10 hover:border-white/25 hover:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between gap-1 mb-2">
                <span className="text-lg">{fac.emoji}</span>
                <span
                  className="text-xs font-extrabold px-2 py-0.5 rounded-lg"
                  style={{ backgroundColor: `${fac.theme.primary}33`, color: fac.theme.accentText }}
                >
                  {id}
                </span>
              </div>

              <div className="mb-2">
                <div className="font-display text-2xl font-bold text-white leading-none">
                  {count}
                  <span className="text-xs font-semibold text-slate-400 ml-1">({pct}%)</span>
                </div>
                <div className="text-[11px] font-semibold text-slate-300 truncate mt-1" title={fac.title}>
                  {fac.title}
                </div>
              </div>

              <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${totalFinished > 0 ? barHeight : 0}%`,
                    backgroundColor: fac.theme.secondary,
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
