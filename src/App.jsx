import React, { useMemo, useState, useCallback } from 'react';
import { QUESTIONS } from './data/questions';
import { calculateResults, createEmptyScores } from './utils/scoring';
import { getMuted, setMuted, playClick } from './utils/sound';
import TopBar from './components/TopBar';
import LandingScreen from './components/LandingScreen';
import QuizScreen from './components/QuizScreen';
import MiniGameSwipe from './components/MiniGameSwipe';
import MiniGameBudget from './components/MiniGameBudget';
import MiniGameArcade from './components/MiniGameArcade';
import LoadingScreen from './components/LoadingScreen';
import ResultScreen from './components/ResultScreen';

// Total interactive steps: 14 quiz questions + 3 mini-games = 17
const TOTAL_STEPS = 17;

export default function App() {
  const [stage, setStage] = useState('landing');
  // stages: 'landing' | 'quiz' | 'swipe' | 'budget' | 'arcade' | 'loading' | 'result'
  const [playerName, setPlayerName] = useState('');
  const [gender, setGender] = useState('');
  const [questionIndex, setQuestionIndex] = useState(0);

  const [quizAnswers, setQuizAnswers] = useState({});
  const [swipeScores, setSwipeScores] = useState(() => createEmptyScores());
  const [budgetScores, setBudgetScores] = useState(() => createEmptyScores());
  const [arcadeScores, setArcadeScores] = useState(() => createEmptyScores());
  const [muted, setMutedState] = useState(() => getMuted());

  const handleToggleMute = () => {
    const next = setMuted(!muted);
    setMutedState(next);
    if (!next) {
      playClick();
    }
  };

  const handleStart = ({ name, gender: chosenGender }) => {
    setPlayerName(name);
    setGender(chosenGender);
    setQuestionIndex(0);
    setQuizAnswers({});
    setSwipeScores(createEmptyScores());
    setBudgetScores(createEmptyScores());
    setArcadeScores(createEmptyScores());
    setStage('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuizAnswer = (questionId, faculty) => {
    setQuizAnswers((prev) => ({ ...prev, [questionId]: faculty }));

    // Alur sesuai PLAN.md:
    // Soal 1-5 (index 0-4) -> Mini-Game 1 Swipe
    // Soal 6-10 (index 5-9) -> Mini-Game 2 Budget
    // Soal 11-14 (index 10-13) -> Mini-Game 3 Arcade
    if (questionIndex === 4) {
      setStage('swipe');
    } else if (questionIndex === 9) {
      setStage('budget');
    } else if (questionIndex === 13) {
      setStage('arcade');
    } else {
      setQuestionIndex((prev) => prev + 1);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSwipeComplete = (scores) => {
    setSwipeScores(scores);
    setQuestionIndex(5); // Lanjut Soal 6 (Babak 2)
    setStage('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBudgetComplete = (scores) => {
    setBudgetScores(scores);
    setQuestionIndex(10); // Lanjut Soal 11 (Babak 3)
    setStage('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleArcadeComplete = (scores) => {
    setArcadeScores(scores);
    setStage('loading');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLoadingDone = useCallback(() => {
    setStage('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRestart = () => {
    setStage('landing');
    setQuestionIndex(0);
    setQuizAnswers({});
    setSwipeScores(createEmptyScores());
    setBudgetScores(createEmptyScores());
    setArcadeScores(createEmptyScores());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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

  // Calculate progress bar percentage & step label
  const { progress, stepLabel, showProgress } = useMemo(() => {
    if (stage === 'landing') {
      return { progress: 0, stepLabel: '', showProgress: false };
    }
    if (stage === 'loading' || stage === 'result') {
      return {
        progress: 100,
        stepLabel: stage === 'result' ? `Hasil ${playerName}` : 'Menganalisis...',
        showProgress: stage === 'loading',
      };
    }

    let completed = 0;
    let label = '';
    if (stage === 'quiz') {
      if (questionIndex < 5) {
        completed = questionIndex;
        label = `Babak 1 • Soal ${questionIndex + 1}/14`;
      } else if (questionIndex < 10) {
        completed = questionIndex + 1; // +1 for swipe
        label = `Babak 2 • Soal ${questionIndex + 1}/14`;
      } else {
        completed = questionIndex + 2; // +2 for swipe + budget
        label = `Babak 3 • Soal ${questionIndex + 1}/14`;
      }
    } else if (stage === 'swipe') {
      completed = 5;
      label = 'Mini-Game 1 • Rapat Kilat';
    } else if (stage === 'budget') {
      completed = 11;
      label = 'Mini-Game 2 • Atur Budget';
    } else if (stage === 'arcade') {
      completed = 16;
      label = 'Mini-Game 3 • Tangkap Gear';
    }

    return {
      progress: Math.round(((completed + 0.5) / TOTAL_STEPS) * 100),
      stepLabel: label,
      showProgress: true,
    };
  }, [stage, questionIndex, playerName]);

  return (
    <div className="min-h-dvh flex flex-col bg-grid-dots">
      <TopBar
        progress={progress}
        stepLabel={stepLabel}
        muted={muted}
        onToggleMute={handleToggleMute}
        showProgress={showProgress}
      />

      <main className="flex-1 w-full">
        {stage === 'landing' && (
          <LandingScreen
            initialName={playerName}
            initialGender={gender}
            onStart={handleStart}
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
            onRestart={handleRestart}
          />
        )}
      </main>
    </div>
  );
}
