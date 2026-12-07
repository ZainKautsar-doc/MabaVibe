import React from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';

export default function TopBar({ progress = 0, stepLabel = '', muted, onToggleMute, showProgress = false }) {
  return (
    <header className="sticky top-0 z-30 w-full backdrop-blur-md bg-slate-950/75 border-b border-white/10">
      <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 flex items-center justify-center shadow-lg shadow-orange-500/20 shrink-0">
            <Sparkles className="w-4 h-4 text-slate-950" strokeWidth={2.5} />
          </div>
          <div className="min-w-0">
            <div className="font-display font-bold text-base leading-none tracking-tight text-white">
              Maba<span className="text-amber-400">Vibe</span>
            </div>
            {stepLabel ? (
              <div className="text-[11px] font-medium text-slate-400 truncate mt-0.5">{stepLabel}</div>
            ) : (
              <div className="text-[10px] font-semibold text-amber-300/80 truncate mt-0.5">
                KKN 55 Karangresik × Unsil
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? 'Aktifkan suara' : 'Matikan suara'}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 active:scale-95 transition text-xs font-semibold text-slate-200 border border-white/10 shrink-0"
        >
          {muted ? (
            <>
              <VolumeX className="w-4 h-4 text-rose-400" />
              <span>Mute</span>
            </>
          ) : (
            <>
              <Volume2 className="w-4 h-4 text-emerald-400" />
              <span>SFX On</span>
            </>
          )}
        </button>
      </div>

      {showProgress && (
        <div className="w-full h-1.5 bg-slate-800/90 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-amber-400 via-orange-500 to-pink-500 transition-all duration-500 ease-out"
            style={{ width: `${Math.min(100, Math.max(4, progress))}%` }}
          />
        </div>
      )}
    </header>
  );
}
