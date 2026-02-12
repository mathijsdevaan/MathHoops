const STORAGE_KEY = 'mathhoops_save';

const DEFAULT_DATA = {
  playerName: '',
  level: 'Rookie',
  totalPoints: 0,
  currentStreak: 0,
  bestStreak: 0,
  achievements: [],
  courts: {},
};

export function loadGame() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_DATA };
    const data = JSON.parse(raw);
    return { ...DEFAULT_DATA, ...data };
  } catch {
    return { ...DEFAULT_DATA };
  }
}

export function saveGame(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // localStorage full or unavailable — silent fail
  }
}

export function getCourtStats(gameData, courtId) {
  return gameData.courts[courtId] || {
    gamesPlayed: 0,
    totalCorrect: 0,
    totalAttempted: 0,
    bestScore: 0,
    mastery: 0,
  };
}

export function updateCourtStats(gameData, courtId, correct, attempted, score) {
  const prev = getCourtStats(gameData, courtId);
  const newCorrect = prev.totalCorrect + correct;
  const newAttempted = prev.totalAttempted + attempted;
  const mastery = Math.min(100, Math.round((newCorrect / newAttempted) * 100));

  return {
    ...gameData,
    courts: {
      ...gameData.courts,
      [courtId]: {
        gamesPlayed: prev.gamesPlayed + 1,
        totalCorrect: newCorrect,
        totalAttempted: newAttempted,
        bestScore: Math.max(prev.bestScore, score),
        mastery,
      },
    },
  };
}

export function computeLevel(totalPoints) {
  if (totalPoints >= 500) return 'MVP';
  if (totalPoints >= 200) return 'All-Star';
  if (totalPoints >= 50) return 'Starter';
  return 'Rookie';
}
