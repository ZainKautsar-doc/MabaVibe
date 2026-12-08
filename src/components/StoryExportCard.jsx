import React, { forwardRef, useState } from 'react';
import { getMascotPath } from '../data/faculties';

function LogoSlot({ src, fallbackTop, fallbackBottom }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        style={{
          height: 76,
          padding: '0 22px',
          borderRadius: 20,
          backgroundColor: 'rgba(255,255,255,0.12)',
          border: '2px solid rgba(255,255,255,0.22)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span style={{ fontSize: 22, fontWeight: 800, color: '#FFFFFF', letterSpacing: 1 }}>
          {fallbackTop}
        </span>
        <span style={{ fontSize: 13, fontWeight: 600, color: '#FDE68A' }}>{fallbackBottom}</span>
      </div>
    );
  }

  return (
    <div
      style={{
        height: 82,
        width: 82,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.95)',
        padding: 8,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
      }}
    >
      <img
        src={src}
        alt={fallbackTop}
        crossOrigin="anonymous"
        onError={() => setFailed(true)}
        style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
      />
    </div>
  );
}

/**
 * Kartu IG Story berukuran presisi 1080 x 1920 (rasio 9:16)
 * Menggunakan inline hex/rgba styles agar hasil export html-to-image 100% konsisten di semua HP.
 */
const StoryExportCard = forwardRef(function StoryExportCard(
  { playerName, gender, faculty, matchPercent },
  ref
) {
  const [mascotFailed, setMascotFailed] = useState(false);
  const mascotSrc = getMascotPath(faculty.id, gender);
  const isManyProdis = faculty.prodis.length > 5;

  return (
    <div
      ref={ref}
      style={{
        width: 1080,
        height: 1920,
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '64px 58px 56px 58px',
        boxSizing: 'border-box',
        fontFamily: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
        color: '#FFFFFF',
        background: `linear-gradient(160deg, ${faculty.theme.gradientFrom} 0%, ${faculty.theme.gradientVia} 38%, #0F172A 82%, #020617 100%)`,
      }}
    >
      {/* Decorative Ambient Blobs */}
      <div
        style={{
          position: 'absolute',
          top: -120,
          right: -120,
          width: 460,
          height: 460,
          borderRadius: '50%',
          background: `${faculty.theme.secondary}40`,
          filter: 'blur(70px)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 180,
          left: -140,
          width: 420,
          height: 420,
          borderRadius: '50%',
          background: 'rgba(251, 191, 36, 0.16)',
          filter: 'blur(70px)',
          pointerEvents: 'none',
        }}
      />

      {/* TOP HEADER: Logos + App Title */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <LogoSlot src="/logos/unsil.png" fallbackTop="UNSIL" fallbackBottom="Tasikmalaya" />
          <LogoSlot src="/logos/kkn55.png" fallbackTop="KKN 55" fallbackBottom="Karangresik" />
        </div>

        <div style={{ textAlign: 'right' }}>
          <div
            style={{
              fontFamily: '"Fredoka", "Plus Jakarta Sans", sans-serif',
              fontSize: 44,
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: -0.5,
            }}
          >
            Maba<span style={{ color: '#FCD34D' }}>Vibe</span>
          </div>
          <div
            style={{
              fontSize: 21,
              fontWeight: 700,
              color: '#FDE68A',
              marginTop: 8,
              letterSpacing: 1,
            }}
          >
            UNIVERSITAS SILIWANGI
          </div>
        </div>
      </div>

      {/* HERO SECTION: Player Name + Mascot + Title */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          marginTop: 18,
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '12px 30px',
            borderRadius: 999,
            backgroundColor: 'rgba(15, 23, 42, 0.55)',
            border: '2px solid rgba(255,255,255,0.25)',
            fontSize: 26,
            fontWeight: 700,
            color: '#FDE68A',
          }}
        >
          <span>✨ HASIL VIBE {playerName.toUpperCase()}</span>
          <span style={{ color: '#FFFFFF' }}>• {matchPercent}% MATCH</span>
        </div>

        {/* Mascot Frame */}
        <div
          style={{
            marginTop: 26,
            width: 390,
            height: 390,
            borderRadius: 56,
            backgroundColor: 'rgba(255, 255, 255, 0.14)',
            border: `4px solid ${faculty.theme.border}`,
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.38)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 18,
            boxSizing: 'border-box',
          }}
        >
          {!mascotFailed ? (
            <img
              src={mascotSrc}
              alt={faculty.name}
              crossOrigin="anonymous"
              onError={() => setMascotFailed(true)}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
              }}
            />
          ) : (
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 130, lineHeight: 1 }}>{faculty.emoji}</div>
              <div style={{ fontSize: 34, fontWeight: 800, marginTop: 14 }}>{faculty.id}</div>
            </div>
          )}
        </div>

        {/* Profession Title & Faculty */}
        <div
          style={{
            marginTop: 26,
            fontSize: 28,
            fontWeight: 800,
            color: '#FCD34D',
            letterSpacing: 1.5,
            textTransform: 'uppercase',
          }}
        >
          {faculty.title}
        </div>
        <div
          style={{
            fontFamily: '"Fredoka", "Plus Jakarta Sans", sans-serif',
            fontSize: 54,
            fontWeight: 700,
            lineHeight: 1.12,
            marginTop: 8,
            color: '#FFFFFF',
            maxWidth: 920,
          }}
        >
          {faculty.name}
        </div>
        <div
          style={{
            marginTop: 12,
            fontSize: 24,
            fontWeight: 600,
            color: '#E2E8F0',
            backgroundColor: 'rgba(255,255,255,0.12)',
            padding: '10px 26px',
            borderRadius: 999,
          }}
        >
          Peran Pensi: {faculty.pensiRole}
        </div>
      </div>

      {/* INFO BOXES: Prospek Kerja + Semua Prodi */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'flex',
          flexDirection: 'column',
          gap: 24,
          marginTop: 24,
        }}
      >
        {/* Prospek Kerja */}
        <div
          style={{
            borderRadius: 34,
            backgroundColor: 'rgba(15, 23, 42, 0.72)',
            border: '2px solid rgba(255, 255, 255, 0.16)',
            padding: '28px 34px',
          }}
        >
          <div
            style={{
              fontSize: 23,
              fontWeight: 800,
              color: '#FCD34D',
              letterSpacing: 1.2,
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            🚀 Prospek Kerja Utama
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {faculty.prospects.map((job) => (
              <span
                key={job.title}
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  color: '#F8FAFC',
                  backgroundColor: 'rgba(255,255,255,0.11)',
                  border: '1.5px solid rgba(255,255,255,0.2)',
                  padding: '10px 20px',
                  borderRadius: 16,
                }}
              >
                {job.title}
              </span>
            ))}
          </div>
        </div>

        {/* Semua Prodi */}
        <div
          style={{
            borderRadius: 34,
            backgroundColor: 'rgba(15, 23, 42, 0.72)',
            border: '2px solid rgba(255, 255, 255, 0.16)',
            padding: '28px 34px',
          }}
        >
          <div
            style={{
              fontSize: 23,
              fontWeight: 800,
              color: '#38BDF8',
              letterSpacing: 1.2,
              textTransform: 'uppercase',
              marginBottom: 16,
            }}
          >
            🎓 Daftar Prodi di {faculty.shortName} ({faculty.prodis.length} Prodi)
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isManyProdis ? '1fr 1fr' : '1fr 1fr',
              gap: isManyProdis ? 10 : 14,
            }}
          >
            {faculty.prodis.map((prodi) => (
              <div
                key={prodi}
                style={{
                  fontSize: isManyProdis ? 20 : 23,
                  fontWeight: 700,
                  color: '#FFFFFF',
                  backgroundColor: `${faculty.theme.primary}38`,
                  border: `1.5px solid ${faculty.theme.border}80`,
                  padding: isManyProdis ? '10px 16px' : '14px 20px',
                  borderRadius: 16,
                  lineHeight: 1.25,
                }}
              >
                • {prodi}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FOOTER BRANDING */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          marginTop: 22,
          paddingTop: 24,
          borderTop: '2px solid rgba(255,255,255,0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ fontSize: 25, fontWeight: 800, color: '#FFFFFF' }}>
            KKN 55 KARANGRESIK — UNSIL
          </div>
          <div style={{ fontSize: 20, fontWeight: 600, color: '#CBD5E1', marginTop: 4 }}>
            Desa Karangresik, Jamanis, Tasikmalaya • Des 2026
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 26, fontWeight: 800, color: '#FCD34D' }}>@kkn55karangresik</div>
          <div style={{ fontSize: 19, fontWeight: 700, color: '#94A3B8', marginTop: 4 }}>
            #NextMabaUnsil #KKN55Karangresik
          </div>
        </div>
      </div>
    </div>
  );
});

export default StoryExportCard;
