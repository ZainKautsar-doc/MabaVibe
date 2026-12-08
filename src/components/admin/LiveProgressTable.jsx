import React from 'react';
import { Search, Sparkles, Trash2, CheckCircle2, Clock } from 'lucide-react';
import { FACULTIES, FACULTY_IDS } from '../../data/faculties';

export default function LiveProgressTable({
  participants,
  privacyMode,
  searchQuery,
  onSearchChange,
  selectedFaculty,
  onSelectFaculty,
  onSpotlight,
  onKick,
}) {
  const filtered = participants.filter((p) => {
    const matchesFaculty =
      selectedFaculty === 'ALL' || p.result?.winnerId === selectedFaculty;
    const matchesSearch =
      !searchQuery.trim() ||
      p.name.toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
      (p.result?.facultyName || '').toLowerCase().includes(searchQuery.trim().toLowerCase()) ||
      (p.result?.title || '').toLowerCase().includes(searchQuery.trim().toLowerCase());
    return matchesFaculty && matchesSearch;
  });

  // Sort: finished first (newest finished on top), then highest progress
  const sorted = [...filtered].sort((a, b) => {
    if (a.finished !== b.finished) return a.finished ? -1 : 1;
    if (b.step !== a.step) return b.step - a.step;
    return a.name.localeCompare(b.name);
  });

  return (
    <div className="rounded-3xl bg-slate-900/90 border border-white/15 p-6 shadow-xl">
      {/* Toolbar: Search + Faculty Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
        <div className="relative flex-1 max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari nama siswa, fakultas, atau profesi..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/90 border border-white/15 focus:border-amber-400 outline-none text-sm text-white placeholder:text-slate-500"
          />
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            type="button"
            onClick={() => onSelectFaculty('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
              selectedFaculty === 'ALL'
                ? 'bg-amber-400 text-slate-950'
                : 'bg-white/5 text-slate-300 hover:bg-white/10'
            }`}
          >
            Semua ({participants.length})
          </button>
          {FACULTY_IDS.map((id) => {
            const count = participants.filter((p) => p.result?.winnerId === id).length;
            const active = selectedFaculty === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectFaculty(id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                  active
                    ? 'bg-amber-400 text-slate-950'
                    : 'bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {id} {count > 0 ? `(${count})` : ''}
              </button>
            );
          })}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              <th className="py-3 px-3">Siswa</th>
              <th className="py-3 px-3">Progres Live</th>
              <th className="py-3 px-3">Tahap Saat Ini</th>
              <th className="py-3 px-3">Hasil Fakultas &amp; Profesi</th>
              <th className="py-3 px-3 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5 text-sm">
            {sorted.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-10 text-center text-slate-400 text-sm">
                  Tidak ada peserta yang cocok dengan filter saat ini.
                </td>
              </tr>
            ) : (
              sorted.map((p, idx) => {
                const pct = Math.min(100, Math.round(((p.step || 0) / (p.totalSteps || 17)) * 100));
                const fac = p.result?.winnerId ? FACULTIES[p.result.winnerId] : null;
                return (
                  <tr key={p.id} className="hover:bg-white/[0.03] transition">
                    {/* Name & Status */}
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          title={p.connected ? 'Online' : 'Menyambung ulang'}
                          className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                            p.connected ? 'bg-emerald-400' : 'bg-amber-400'
                          }`}
                        />
                        <span className="text-base">{p.gender === 'p' ? '👧🏻' : '👦🏻'}</span>
                        <div>
                          <div className="font-bold text-white">
                            {privacyMode ? `Siswa #${idx + 1}` : p.name}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {p.connected ? 'Online' : 'Offline / Reconnecting'}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Progress Bar */}
                    <td className="py-3.5 px-3 min-w-[160px]">
                      <div className="flex items-center gap-2.5">
                        <div className="flex-1 h-2.5 rounded-full bg-slate-800 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-500 ${
                              p.finished
                                ? 'bg-emerald-400'
                                : 'bg-gradient-to-r from-amber-400 to-orange-500'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="text-xs font-bold text-slate-300 w-9 text-right">
                          {pct}%
                        </span>
                      </div>
                    </td>

                    {/* Stage Label */}
                    <td className="py-3.5 px-3">
                      {p.finished ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Selesai
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
                          <Clock className="w-3.5 h-3.5 text-amber-400" />
                          {p.stageLabel || 'Menunggu'}
                        </span>
                      )}
                    </td>

                    {/* Result */}
                    <td className="py-3.5 px-3">
                      {fac ? (
                        <div className="flex items-center gap-2">
                          <span
                            className="px-2 py-0.5 rounded-lg text-xs font-extrabold shrink-0"
                            style={{
                              backgroundColor: `${fac.theme.primary}33`,
                              color: fac.theme.accentText,
                            }}
                          >
                            {fac.id}
                          </span>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-white truncate">
                              {fac.name}
                            </div>
                            <div className="text-[11px] text-amber-300 truncate">
                              {fac.title} • {p.result.matchPercent}%
                            </div>
                          </div>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-500 italic">Belum selesai</span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        {p.finished && fac && (
                          <button
                            type="button"
                            onClick={() => onSpotlight(p)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/40 text-amber-300 text-xs font-bold transition"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Spotlight</span>
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onKick(p.id)}
                          title="Keluarkan peserta"
                          className="p-2 rounded-xl bg-white/5 hover:bg-rose-500/20 text-slate-400 hover:text-rose-300 transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
