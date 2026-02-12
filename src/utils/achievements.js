export const ACHIEVEMENTS = [
  { id: 'rookie-of-the-year', name: 'Rookie of the Year', desc: 'Complete your first quarter', icon: '🏆' },
  { id: 'sharpshooter', name: 'Sharpshooter', desc: 'Score 100% on a quarter', icon: '🎯' },
  { id: 'on-fire', name: 'On Fire', desc: 'Get 10 correct answers in a row', icon: '🔥' },
  { id: 'triple-double', name: 'Triple-Double', desc: 'Play 3 different courts in one session', icon: '3️⃣' },
  { id: 'half-court', name: 'Half Court', desc: 'Reach 50% mastery on any court', icon: '🏀' },
  { id: 'all-star', name: 'All-Star', desc: 'Earn 200 total points', icon: '⭐' },
  { id: 'mvp', name: 'MVP', desc: 'Reach 100% mastery on all courts', icon: '👑' },
  { id: 'buzzer-beater', name: 'Buzzer Beater', desc: 'Answer correctly with less than 5 seconds left', icon: '⏱️' },
  { id: 'slam-dunk', name: 'Slam Dunk', desc: 'Score 18+ points in a single quarter', icon: '💪' },
  { id: 'court-explorer', name: 'Court Explorer', desc: 'Play at least one game on every court', icon: '🗺️' },
];

export function checkNewAchievements(gameData, sessionInfo = {}) {
  const earned = new Set(gameData.achievements);
  const newlyEarned = [];

  // Rookie of the Year — any game played
  if (!earned.has('rookie-of-the-year')) {
    const totalGames = Object.values(gameData.courts).reduce((s, c) => s + c.gamesPlayed, 0);
    if (totalGames >= 1) newlyEarned.push('rookie-of-the-year');
  }

  // Sharpshooter — 100% in a quarter
  if (!earned.has('sharpshooter') && sessionInfo.correct === sessionInfo.attempted && sessionInfo.attempted > 0) {
    newlyEarned.push('sharpshooter');
  }

  // On Fire — streak of 10+
  if (!earned.has('on-fire') && gameData.bestStreak >= 10) {
    newlyEarned.push('on-fire');
  }

  // Half Court — 50% mastery on any court
  if (!earned.has('half-court')) {
    const has50 = Object.values(gameData.courts).some(c => c.mastery >= 50);
    if (has50) newlyEarned.push('half-court');
  }

  // All-Star — 200 total points
  if (!earned.has('all-star') && gameData.totalPoints >= 200) {
    newlyEarned.push('all-star');
  }

  // Slam Dunk — 18+ in a quarter
  if (!earned.has('slam-dunk') && sessionInfo.score >= 18) {
    newlyEarned.push('slam-dunk');
  }

  // Buzzer Beater — answered with < 5 seconds
  if (!earned.has('buzzer-beater') && sessionInfo.buzzerBeater) {
    newlyEarned.push('buzzer-beater');
  }

  // Court Explorer — played all 8 courts
  if (!earned.has('court-explorer')) {
    const courtsPlayed = Object.values(gameData.courts).filter(c => c.gamesPlayed > 0).length;
    if (courtsPlayed >= 8) newlyEarned.push('court-explorer');
  }

  // MVP — 100% mastery on all 8 courts
  if (!earned.has('mvp')) {
    const courts = Object.values(gameData.courts);
    if (courts.length >= 8 && courts.every(c => c.mastery >= 95)) {
      newlyEarned.push('mvp');
    }
  }

  return newlyEarned;
}

export function getAchievement(id) {
  return ACHIEVEMENTS.find(a => a.id === id);
}
