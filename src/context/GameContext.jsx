import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { loadGame, saveGame, updateCourtStats, computeLevel } from '../utils/storage';
import { checkNewAchievements } from '../utils/achievements';

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [gameData, setGameData] = useState(() => loadGame());
  const [newAchievements, setNewAchievements] = useState([]);

  useEffect(() => {
    saveGame(gameData);
  }, [gameData]);

  const updateProgress = useCallback((courtId, correct, attempted, score, sessionInfo = {}) => {
    setGameData(prev => {
      const updated = updateCourtStats(prev, courtId, correct, attempted, score);
      const newTotal = prev.totalPoints + score;
      const newStreak = sessionInfo.endStreak || prev.currentStreak;
      const newBest = Math.max(prev.bestStreak, newStreak);

      const withPoints = {
        ...updated,
        totalPoints: newTotal,
        currentStreak: newStreak,
        bestStreak: newBest,
        level: computeLevel(newTotal),
      };

      const earned = checkNewAchievements(withPoints, { correct, attempted, score, ...sessionInfo });
      if (earned.length > 0) {
        setNewAchievements(earned);
      }

      return {
        ...withPoints,
        achievements: [...new Set([...withPoints.achievements, ...earned])],
      };
    });
  }, []);

  const dismissAchievements = useCallback(() => {
    setNewAchievements([]);
  }, []);

  const resetStreak = useCallback(() => {
    setGameData(prev => ({ ...prev, currentStreak: 0 }));
  }, []);

  const incrementStreak = useCallback(() => {
    setGameData(prev => {
      const next = prev.currentStreak + 1;
      return {
        ...prev,
        currentStreak: next,
        bestStreak: Math.max(prev.bestStreak, next),
      };
    });
  }, []);

  const setPlayerName = useCallback((name) => {
    setGameData(prev => ({ ...prev, playerName: name }));
  }, []);

  return (
    <GameContext.Provider value={{
      gameData,
      updateProgress,
      newAchievements,
      dismissAchievements,
      resetStreak,
      incrementStreak,
      setPlayerName,
    }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within a GameProvider');
  return ctx;
}
