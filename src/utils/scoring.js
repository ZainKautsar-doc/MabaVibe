import { FACULTY_IDS } from '../data/faculties.js';

export function createEmptyScores() {
  return FACULTY_IDS.reduce((acc, id) => {
    acc[id] = 0;
    return acc;
  }, {});
}

function stableHash(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i += 1) {
    hash = (hash * 31 + str.charCodeAt(i)) >>> 0;
  }
  return hash;
}

/**
 * Menghitung skor total & menentukan 1 fakultas pemenang utama (anti-seri).
 *
 * Tie-breaker berurutan:
 * 1. Total poin tertinggi (Kuis + Swipe + Budget + Arcade)
 * 2. Poin Kuis tertinggi (14 skenario utama bernilai +2)
 * 3. Poin Babak 3 (Soal 11–14: Masa Depanmu) tertinggi
 * 4. Alokasi koin Mini-Game 2 (Atur Budget Pensi) tertinggi
 * 5. Fakultas yang paling akhir dipilih di kuis (recency)
 * 6. Hash deterministik berbasis nama siswa agar selalu 1 pemenang mutlak
 */
export function calculateResults({
  quizAnswers = {},
  swipeScores = {},
  budgetScores = {},
  arcadeScores = {},
  playerName = '',
}) {
  const quizPoints = createEmptyScores();
  const round3Points = createEmptyScores();
  const lastChosenQuestion = FACULTY_IDS.reduce((acc, id) => {
    acc[id] = 0;
    return acc;
  }, {});

  Object.entries(quizAnswers).forEach(([qIdStr, faculty]) => {
    const qId = Number(qIdStr);
    if (!FACULTY_IDS.includes(faculty)) return;
    quizPoints[faculty] += 2;
    if (qId >= 11) {
      round3Points[faculty] += 2;
    }
    if (qId > lastChosenQuestion[faculty]) {
      lastChosenQuestion[faculty] = qId;
    }
  });

  const totals = createEmptyScores();
  FACULTY_IDS.forEach((id) => {
    totals[id] =
      (quizPoints[id] || 0) +
      (swipeScores[id] || 0) +
      (budgetScores[id] || 0) +
      (arcadeScores[id] || 0);
  });

  const sorted = [...FACULTY_IDS].sort((a, b) => {
    if (totals[b] !== totals[a]) return totals[b] - totals[a];
    if (quizPoints[b] !== quizPoints[a]) return quizPoints[b] - quizPoints[a];
    if (round3Points[b] !== round3Points[a]) return round3Points[b] - round3Points[a];
    if ((budgetScores[b] || 0) !== (budgetScores[a] || 0)) {
      return (budgetScores[b] || 0) - (budgetScores[a] || 0);
    }
    if (lastChosenQuestion[b] !== lastChosenQuestion[a]) {
      return lastChosenQuestion[b] - lastChosenQuestion[a];
    }
    const seed = (playerName || 'mabavibe').trim().toLowerCase();
    return stableHash(`${seed}:${b}`) - stableHash(`${seed}:${a}`);
  });

  const totalAllPoints = Object.values(totals).reduce((sum, v) => sum + v, 0);
  const maxScore = Math.max(1, totals[sorted[0]] || 1);

  const ranking = sorted.map((id, index) => {
    // Hitung persentase kecocokan yang ramah dibaca (relatif terhadap pemenang)
    const rawPct = totalAllPoints > 0 ? Math.round((totals[id] / maxScore) * 96) : 50;
    const matchPercent = index === 0 ? Math.max(88, Math.min(99, rawPct + 2)) : Math.max(25, Math.min(94, rawPct));
    return {
      id,
      total: totals[id],
      quiz: quizPoints[id],
      swipe: swipeScores[id] || 0,
      budget: budgetScores[id] || 0,
      arcade: arcadeScores[id] || 0,
      matchPercent,
    };
  });

  return {
    winnerId: sorted[0],
    ranking,
    totals,
  };
}
