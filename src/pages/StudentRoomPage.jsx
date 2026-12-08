import React, { useMemo, useState, useEffect, useCallback, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { WifiOff, AlertTriangle, Users, ArrowLeft } from 'lucide-react';
import { QUESTIONS } from '../data/questions';
import { FACULTIES } from '../data/faculties';
import { calculateResults, createEmptyScores } from '../utils/scoring';
import { getMuted, setMuted, playClick } from '../utils/sound';
import {
  useStudentRoom,
  loadStudentSession,
  saveStudentSession,
} from '../hooks/useStudentRoom';
import TopBar from '../components/TopBar';
import LandingScreen from '../components/LandingScreen';
import QuizScreen from '../components/QuizScreen';
import MiniGameSwipe from '../components/MiniGameSwipe';
import MiniGameBudget from '../components/MiniGameBudget';
import MiniGameArcade from '../components/MiniGameArcade';
import LoadingScreen from '../components/LoadingScreen';
import ResultScreen from '../components/ResultScreen';
import StudentLobby from '../components/student/StudentLobby';

const TOTAL_STEPS = 17;

function computeStageMetrics(stage, questionIndex) {
  if (stage === 'lobby' || stage === 'landing') {
    return { step: 0, label: 'Menunggu di Lobby' };
  }
  if (stage === 'loading' || stage === 'result') {
    return { step: 17, label: stage === 'result' ? 'Selesai' : 'Menganalisis...' };
  }
  if (stage === 'quiz') {
    if (questionIndex < 5) {
      return { step: questionIndex + 1, label: `Babak 1 • Soal ${questionIndex + 1}/14` };
    }
    if (questionIndex < 10) {
      return { step: questionIndex + 2, label: `Babak 2 • Soal ${questionIndex + 1}/14` };
    }
    return { step: questionIndex + 3, label: `Babak 3 • Soal ${questionIndex + 1}/14` };
  }
  if (stage === 'swipe') return { step: 6, label: 'Mini-Game 1 • Rapat Kilat' };
  if (stage === 'budget') return { step: 12, label: 'Mini-Game 2 • Atur Budget' };
  if (stage === 'arcade') return { step: 17, label: 'Mini-Game 3 • Tangkap Gear' };
  return { step: 0, label: 'Menunggu di Lobby' };
}

export default function StudentRoomPage() {
  const { roomCode = '' } = useParams();
  const normalizedRoom = roomCode.trim().toUpperCase();

  const saved = useMemo(() => loadStudentSession(normalizedRoom), [normalizedRoom]);

  const [participantId, setParticipantId] = useState(saved?.participantId || '');
  const [playerName, setPlayerName] = useState(saved?.playerName || '');
  const [gender, setGender] = useState(saved?.gender || '');
  const [stage, setStage] = useState(saved?.stage || 'landing');
  const [questionIndex, setQuestionIndex] = useState(saved?.questionIndex || 0);
  const [quizAnswers, setQuizAnswers] = useState(saved?.quizAnswers || {});
  const [swipeScores, setSwipeScores] = useState(saved?.swipeScores || createEmptyScores());
  const [budgetScores, setBudgetScores] = useState(saved?.budgetScores || createEmptyScores());
  const [arcadeScores, setArcadeScores] = useState(saved?.arcadeScores || createEmptyScores());
  const [muted, setMutedState] = useState(() => getMuted());

  const submittedRef = useRef(false);

  const {
    connectionState,
    roomInfo,
    joined,
    roomError,
    kicked,
    joinRoom,
    sendProgress,
    sendResult,
  } = useStudentRoom(normalizedRoom);

  const result = useMemo(
    () =>
      calculateResults({
        quizAnswers,
        swipeScores,
        budgetScores,
        arcadeScores,
        playerName,
      }),
    [quizAnswers, swipeScores, budgetScores, arcadeScores, playerName]
  );

  // Restore & auto-rejoin jika sudah punya sesi lokal di localStorage
  useEffect(() => {
    if (saved?.participantId && saved?.playerName && saved?.gender) {
      const { step, label } = computeStageMetrics(saved.stage, saved.questionIndex);
      const isDone = saved.stage === 'result';
      const fac = FACULTIES[result.winnerId];
      const top3 = result.ranking.slice(0, 3).map((r) => ({ id: r.id, matchPercent: r.matchPercent }));

      joinRoom({
        participantId: saved.participantId,
        name: saved.playerName,
        gender: saved.gender,
        step,
        stageLabel: label,
        finished: isDone,
        result: isDone
          ? {
              winnerId: fac.id,
              facultyName: fac.name,
              title: fac.title,
              pensiRole: fac.pensiRole,
              matchPercent: top3[0]?.matchPercent || 95,
              top3,
            }
          : null,
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [normalizedRoom]);

  // Simpan backup lokal setiap kali state berubah
  useEffect(() => {
    if (!participantId || !playerName) return;
    saveStudentSession(normalizedRoom, {
      participantId,
      playerName,
      gender,
      stage,
      questionIndex,
      quizAnswers,
      swipeScores,
      budgetScores,
      arcadeScores,
    });
  }, [
    normalizedRoom,
    participantId,
    playerName,
    gender,
    stage,
    questionIndex,
    quizAnswers,
    swipeScores,
    budgetScores,
    arcadeScores,
  ]);

  // Transisi otomatis dari Lobby ke Soal 1 saat Admin klik "Mulai!"
  useEffect(() => {
    if (joined && stage === 'lobby' && roomInfo.status === 'PLAYING') {
      playClick();
      setStage('quiz');
      setQuestionIndex(0);
      sendProgress({
        participantId,
        step: 1,
        stageLabel: 'Babak 1 • Soal 1/14',
      });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [joined, stage, roomInfo.status, participantId, sendProgress]);

  // Kirim hasil akhir ke Admin saat mencapai stage result
  useEffect(() => {
    if (stage === 'result' && participantId && !submittedRef.current) {
      submittedRef.current = true;
      const fac = FACULTIES[result.winnerId];
      const top3 = result.ranking.slice(0, 3).map((r) => ({ id: r.id, matchPercent: r.matchPercent }));
      sendResult({
        participantId,
        result: {
          winnerId: fac.id,
          facultyName: fac.name,
          title: fac.title,
          pensiRole: fac.pensiRole,
          matchPercent: top3[0]?.matchPercent || 95,
          top3,
        },
      });
    }
  }, [stage, participantId, result, sendResult]);

  const handleToggleMute = () => {
    const next = setMuted(!muted);
    setMutedState(next);
    if (!next) playClick();
  };

  const handleJoinSubmit = ({ name, gender: chosenGender }) => {
    const pid = joinRoom({
      participantId: participantId || undefined,
      name,
      gender: chosenGender,
      step: 0,
      stageLabel: roomInfo.status === 'PLAYING' ? 'Babak 1 • Soal 1/14' : 'Menunggu di Lobby',
    });
    setParticipantId(pid);
    setPlayerName(name);
    setGender(chosenGender);

    if (roomInfo.status === 'PLAYING') {
      setStage('quiz');
      setQuestionIndex(0);
    } else {
      setStage('lobby');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuizAnswer = (questionId, faculty) => {
    setQuizAnswers((prev) => ({ ...prev, [questionId]: faculty }));

    let nextStage = 'quiz';
    let nextQIndex = questionIndex + 1;

    if (questionIndex === 4) {
      nextStage = 'swipe';
      nextQIndex = 4;
    } else if (questionIndex === 9) {
      nextStage = 'budget';
      nextQIndex = 9;
    } else if (questionIndex === 13) {
      nextStage = 'arcade';
      nextQIndex = 13;
    }

    setStage(nextStage);
    if (nextStage === 'quiz') {
      setQuestionIndex(nextQIndex);
    }

    const metrics = computeStageMetrics(nextStage, nextQIndex);
    sendProgress({
      participantId,
      step: metrics.step,
      stageLabel: metrics.label,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwipeComplete = (scores) => {
    setSwipeScores(scores);
    setQuestionIndex(5);
    setStage('quiz');
    sendProgress({
      participantId,
      step: 7,
      stageLabel: 'Babak 2 • Soal 6/14',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBudgetComplete = (scores) => {
    setBudgetScores(scores);
    setQuestionIndex(10);
    setStage('quiz');
    sendProgress({
      participantId,
      step: 13,
      stageLabel: 'Babak 3 • Soal 11/14',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleArcadeComplete = (scores) => {
    setArcadeScores(scores);
    setStage('loading');
    sendProgress({
      participantId,
      step: 17,
      stageLabel: 'Menganalisis Hasil...',
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoadingDone = useCallback(() => {
    setStage('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRestartToHome = () => {
    window.location.href = '/';
  };

  const metrics = computeStageMetrics(stage, questionIndex);
  const progressPct = Math.round((metrics.step / TOTAL_STEPS) * 100);
  const showProgress = ['quiz', 'swipe', 'budget', 'arcade', 'loading'].includes(stage);

  return (
    <div className="min-h-dvh flex flex-col bg-grid-dots">
      <TopBar
        progress={progressPct}
        stepLabel={stage === 'landing' ? `Room ${normalizedRoom}` : metrics.label}
        muted={muted}
        onToggleMute={handleToggleMute}
        showProgress={showProgress}
      />

      {/* Non-intrusive Reconnecting Banner */}
      {connectionState === 'reconnecting' && !kicked && (
        <div className="w-full bg-amber-500/15 border-b border-amber-400/30 px-4 py-2 text-center text-xs font-semibold text-amber-200 flex items-center justify-center gap-2">
          <WifiOff className="w-3.5 h-3.5 shrink-0" />
          <span>Sinyal sempat putus — lanjut main saja, progres otomatis tersinkron saat sinyal balik!</span>
        </div>
      )}

      <main className="flex-1 w-full">
        {kicked ? (
          <div className="max-w-md mx-auto px-4 pt-12 text-center">
            <div className="rounded-3xl bg-slate-900/90 border border-rose-500/30 p-6 space-y-4">
              <AlertTriangle className="w-12 h-12 text-rose-400 mx-auto" />
              <h2 className="font-display text-xl font-bold text-white">Dikeluarkan dari Room</h2>
              <p className="text-sm text-slate-300">
                Admin menghapus peserta ini dari room <span className="font-bold text-white">{normalizedRoom}</span>.
                Jika tidak sengaja, silakan scan ulang QR Code atau hubungi panitia KKN.
              </p>
              <Link
                to="/"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/15 text-sm font-bold text-white"
              >
                <ArrowLeft className="w-4 h-4" />
                Kembali ke Beranda
              </Link>
            </div>
          </div>
        ) : (
          <>
            {stage === 'landing' && (
              <div>
                <div className="max-w-md mx-auto px-4 pt-4">
                  <div className="rounded-2xl bg-slate-900/80 border border-cyan-400/30 px-4 py-2.5 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 font-bold text-cyan-300">
                      <Users className="w-4 h-4" />
                      {roomInfo.className}
                    </span>
                    <span className="font-mono font-bold text-white bg-white/10 px-2 py-0.5 rounded-lg">
                      {normalizedRoom}
                    </span>
                  </div>

                  {roomError && (
                    <div className="mt-3 rounded-2xl bg-rose-500/15 border border-rose-500/35 px-4 py-3 text-xs font-semibold text-rose-200 text-center">
                      {roomError}
                    </div>
                  )}
                </div>

                <LandingScreen
                  initialName={playerName}
                  initialGender={gender}
                  onStart={handleJoinSubmit}
                />
              </div>
            )}

            {stage === 'lobby' && (
              <StudentLobby
                playerName={playerName}
                gender={gender}
                roomInfo={roomInfo}
                connectionState={connectionState}
              />
            )}

            {stage === 'quiz' && (
              <QuizScreen
                question={QUESTIONS[questionIndex]}
                questionIndex={questionIndex}
                totalQuestions={QUESTIONS.length}
                onAnswer={handleQuizAnswer}
              />
            )}

            {stage === 'swipe' && <MiniGameSwipe onComplete={handleSwipeComplete} />}

            {stage === 'budget' && <MiniGameBudget onComplete={handleBudgetComplete} />}

            {stage === 'arcade' && <MiniGameArcade onComplete={handleArcadeComplete} />}

            {stage === 'loading' && (
              <LoadingScreen playerName={playerName} onDone={handleLoadingDone} />
            )}

            {stage === 'result' && (
              <ResultScreen
                playerName={playerName}
                gender={gender}
                result={result}
                onRestart={handleRestartToHome}
              />
            )}
          </>
        )}
      </main>
    </div>
  );
}
