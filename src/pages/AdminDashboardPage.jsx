import React, { useEffect, useMemo, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  QrCode,
  Activity,
  BarChart3,
  Download,
  Lock,
  Unlock,
  Eye,
  EyeOff,
  StopCircle,
  Wifi,
  WifiOff,
  Sparkles,
  Users,
  CheckCircle2,
  Clock,
  ArrowLeft,
} from 'lucide-react';
import { useAdminRoom } from '../hooks/useAdminRoom';
import { exportRoomToCsv } from '../utils/csvExport';
import LobbyQRPanel from '../components/admin/LobbyQRPanel';
import FacultyStatsChart from '../components/admin/FacultyStatsChart';
import LiveProgressTable from '../components/admin/LiveProgressTable';
import SpotlightModal from '../components/admin/SpotlightModal';

const ADMIN_PIN_STORAGE_KEY = 'mabavibe_admin_pin';

function formatElapsed(startedAt, endedAt, now) {
  if (!startedAt) return '00:00';
  const end = endedAt || now;
  const diffSec = Math.max(0, Math.floor((end - startedAt) / 1000));
  const mins = String(Math.floor(diffSec / 60)).padStart(2, '0');
  const secs = String(diffSec % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

export default function AdminDashboardPage() {
  const { roomCode = '' } = useParams();
  const navigate = useNavigate();
  const normalizedRoom = roomCode.trim().toUpperCase();

  const savedPin = sessionStorage.getItem(ADMIN_PIN_STORAGE_KEY) || '';
  const initialClassName =
    sessionStorage.getItem(`mabavibe_room_class_${normalizedRoom}`) || '';

  const [activeTab, setActiveTab] = useState('lobby'); // 'lobby' | 'monitor' | 'analytics'
  const [privacyMode, setPrivacyMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFaculty, setSelectedFaculty] = useState('ALL');
  const [spotlightParticipant, setSpotlightParticipant] = useState(null);
  const [nowTick, setNowTick] = useState(() => Date.now());

  useEffect(() => {
    if (!savedPin) {
      navigate('/admin', { replace: true });
    }
  }, [savedPin, navigate]);

  const {
    connectionState,
    authStatus,
    authError,
    roomState,
    startGame,
    toggleLock,
    kickParticipant,
    endRoom,
  } = useAdminRoom({
    roomCode: normalizedRoom,
    pin: savedPin,
    initialClassName,
  });

  // Live timer tick every second while playing
  useEffect(() => {
    if (roomState?.status !== 'PLAYING') return undefined;
    const id = setInterval(() => setNowTick(Date.now()), 1000);
    return () => clearInterval(id);
  }, [roomState?.status]);

  const participants = useMemo(() => {
    if (!roomState?.participants) return [];
    return Object.values(roomState.participants);
  }, [roomState]);

  const finishedCount = participants.filter((p) => p.finished).length;
  const onlineCount = participants.filter((p) => p.connected).length;

  const handleStartGame = () => {
    startGame();
    setActiveTab('monitor');
  };

  const handleExportCsv = () => {
    if (!roomState) return;
    exportRoomToCsv({
      roomCode: roomState.roomCode,
      className: roomState.className,
      participants,
    });
  };

  const handleEndRoom = () => {
    if (
      window.confirm(
        'Akhiri sesi room ini? Siswa tidak akan bisa mengirim jawaban baru lagi (kamu masih bisa melihat hasil & export CSV).'
      )
    ) {
      endRoom();
      setActiveTab('analytics');
    }
  };

  if (authStatus === 'error') {
    return (
      <div className="min-h-dvh bg-grid-dots flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-3xl bg-slate-900 border border-rose-500/40 p-7 text-center space-y-4">
          <h2 className="font-display text-2xl font-bold text-white">Autentikasi Admin Gagal</h2>
          <p className="text-sm text-rose-200">{authError}</p>
          <button
            type="button"
            onClick={() => {
              sessionStorage.removeItem(ADMIN_PIN_STORAGE_KEY);
              navigate('/admin');
            }}
            className="px-6 py-3 rounded-2xl bg-amber-400 text-slate-950 font-display font-bold text-sm"
          >
            Masukkan PIN Ulang
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-grid-dots flex flex-col">
      {/* Top Desktop Admin Bar */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-slate-950/85 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-4">
          {/* Brand + Room Info */}
          <div className="flex items-center gap-3">
            <Link
              to="/admin"
              title="Kembali ke menu Admin"
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 flex items-center justify-center shadow-lg">
              <Sparkles className="w-4 h-4 text-slate-950" strokeWidth={2.5} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-display text-lg font-bold text-white leading-none">
                  {roomState?.className || `Kelas ${normalizedRoom}`}
                </h1>
                <span className="font-mono text-xs font-extrabold px-2 py-0.5 rounded-lg bg-amber-400/15 border border-amber-400/30 text-amber-300">
                  {normalizedRoom}
                </span>
                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                    roomState?.status === 'PLAYING'
                      ? 'bg-emerald-500/20 text-emerald-300'
                      : roomState?.status === 'ENDED'
                        ? 'bg-slate-700 text-slate-300'
                        : 'bg-cyan-500/20 text-cyan-300'
                  }`}
                >
                  {roomState?.status || 'CONNECTING'}
                </span>
              </div>
              <div className="text-[11px] text-slate-400 mt-1 flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  {connectionState === 'connected' ? (
                    <Wifi className="w-3 h-3 text-emerald-400" />
                  ) : (
                    <WifiOff className="w-3 h-3 text-amber-400" />
                  )}
                  {connectionState === 'connected' ? 'Realtime Aktif' : 'Menyambung...'}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3 h-3 text-amber-400" />
                  Durasi: {formatElapsed(roomState?.startedAt, roomState?.endedAt, nowTick)}
                </span>
              </div>
            </div>
          </div>

          {/* Admin Quick Controls (Features 6, 7, 8) */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Toggle Privasi Proyektor */}
            <button
              type="button"
              onClick={() => setPrivacyMode((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition ${
                privacyMode
                  ? 'bg-violet-500/20 border-violet-400/50 text-violet-200'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              {privacyMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span>{privacyMode ? 'Nama Disamarkan' : 'Privasi Proyektor'}</span>
            </button>

            {/* Lock / Unlock Room */}
            <button
              type="button"
              onClick={() => toggleLock(!roomState?.isLocked)}
              disabled={roomState?.status === 'ENDED'}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition disabled:opacity-40 ${
                roomState?.isLocked
                  ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                  : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
              }`}
            >
              {roomState?.isLocked ? <Lock className="w-4 h-4" /> : <Unlock className="w-4 h-4" />}
              <span>{roomState?.isLocked ? 'Room Terkunci' : 'Kunci Room'}</span>
            </button>

            {/* Export CSV */}
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={participants.length === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/40 text-emerald-200 text-xs font-bold transition disabled:opacity-40"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV</span>
            </button>

            {/* End Room */}
            {roomState?.status !== 'ENDED' && (
              <button
                type="button"
                onClick={handleEndRoom}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-400/40 text-rose-200 text-xs font-bold transition"
              >
                <StopCircle className="w-4 h-4" />
                <span>Akhiri Sesi</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6">
        {/* Top Metrics + View Switcher */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Tabs */}
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-900/90 border border-white/10 self-start">
            <button
              type="button"
              onClick={() => setActiveTab('lobby')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === 'lobby'
                  ? 'bg-amber-400 text-slate-950 shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <QrCode className="w-4 h-4" />
              <span>Lobby &amp; QR Proyektor</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('monitor')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === 'monitor'
                  ? 'bg-amber-400 text-slate-950 shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <Activity className="w-4 h-4" />
              <span>Live Progress ({participants.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('analytics')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition ${
                activeTab === 'analytics'
                  ? 'bg-amber-400 text-slate-950 shadow'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Rekap &amp; Distribusi ({finishedCount})</span>
            </button>
          </div>

          {/* Summary KPI Pills */}
          <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900/90 border border-white/10 text-slate-200">
              <Users className="w-4 h-4 text-cyan-400" />
              Total: <strong className="text-white">{participants.length}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900/90 border border-white/10 text-slate-200">
              <Wifi className="w-4 h-4 text-emerald-400" />
              Online: <strong className="text-emerald-300">{onlineCount}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900/90 border border-white/10 text-slate-200">
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
              Selesai:{' '}
              <strong className="text-amber-300">
                {finishedCount}/{participants.length}
              </strong>
            </span>
          </div>
        </div>

        {/* Active Tab Content */}
        {activeTab === 'lobby' && (
          <LobbyQRPanel
            roomCode={normalizedRoom}
            className={roomState?.className || `Kelas ${normalizedRoom}`}
            status={roomState?.status || 'LOBBY'}
            isLocked={Boolean(roomState?.isLocked)}
            participants={participants}
            privacyMode={privacyMode}
            onStartGame={handleStartGame}
            onKick={kickParticipant}
          />
        )}

        {activeTab === 'monitor' && (
          <div className="space-y-6">
            <FacultyStatsChart
              participants={participants}
              selectedFaculty={selectedFaculty}
              onSelectFaculty={setSelectedFaculty}
            />
            <LiveProgressTable
              participants={participants}
              privacyMode={privacyMode}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedFaculty={selectedFaculty}
              onSelectFaculty={setSelectedFaculty}
              onSpotlight={setSpotlightParticipant}
              onKick={kickParticipant}
            />
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <FacultyStatsChart
              participants={participants}
              selectedFaculty={selectedFaculty}
              onSelectFaculty={setSelectedFaculty}
            />
            <LiveProgressTable
              participants={participants}
              privacyMode={privacyMode}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedFaculty={selectedFaculty}
              onSelectFaculty={setSelectedFaculty}
              onSpotlight={setSpotlightParticipant}
              onKick={kickParticipant}
            />
          </div>
        )}
      </main>

      {/* Spotlight Projector Modal (Feature 4) */}
      <SpotlightModal
        participant={spotlightParticipant}
        privacyMode={privacyMode}
        onClose={() => setSpotlightParticipant(null)}
      />
    </div>
  );
}
