import React, { createContext, useContext, useEffect, useState } from 'react';
import { CustomGame, UserProgress } from '../types';

const STORAGE_KEY = 'equilibrium_game_theory_progress_v1';
const THEME_KEY = 'equilibrium_theme_v1';

const defaultProgress: UserProgress = {
  completedConcepts: [],
  bookmarkedConcepts: [],
  favoriteConcepts: [],
  quizScores: {},
  completedChallenges: {},
  completedPredictions: {},
  savedCustomGames: [],
  dailyStreak: 0,
  lastActiveDate: '',
};

interface AppContextValue {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  progress: UserProgress;
  toggleCompleteConcept: (slug: string) => void;
  markConceptCompleted: (slug: string) => void;
  toggleBookmark: (slug: string) => void;
  toggleFavorite: (slug: string) => void;
  recordQuizResult: (slug: string, passed: boolean) => void;
  recordChallengeAnswer: (id: string, optionIndex: number) => void;
  recordPredictionAnswer: (id: string, optionIndex: number) => void;
  saveCustomGame: (game: CustomGame) => void;
  deleteCustomGame: (id: string) => void;
  resetProgress: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore storage errors
    }
    return 'dark';
  });

  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...defaultProgress, ...JSON.parse(raw) };
      }
    } catch {
      // ignore storage errors
    }
    return defaultProgress;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'));

  const toggleCompleteConcept = (slug: string) => {
    setProgress((prev) => {
      const exists = prev.completedConcepts.includes(slug);
      return {
        ...prev,
        completedConcepts: exists
          ? prev.completedConcepts.filter((s) => s !== slug)
          : [...prev.completedConcepts, slug],
      };
    });
  };

  const markConceptCompleted = (slug: string) => {
    setProgress((prev) => {
      if (prev.completedConcepts.includes(slug)) return prev;
      return {
        ...prev,
        completedConcepts: [...prev.completedConcepts, slug],
      };
    });
  };

  const toggleBookmark = (slug: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedConcepts.includes(slug);
      return {
        ...prev,
        bookmarkedConcepts: exists
          ? prev.bookmarkedConcepts.filter((s) => s !== slug)
          : [...prev.bookmarkedConcepts, slug],
      };
    });
  };

  const toggleFavorite = (slug: string) => {
    setProgress((prev) => {
      const exists = prev.favoriteConcepts.includes(slug);
      return {
        ...prev,
        favoriteConcepts: exists
          ? prev.favoriteConcepts.filter((s) => s !== slug)
          : [...prev.favoriteConcepts, slug],
      };
    });
  };

  const recordQuizResult = (slug: string, passed: boolean) => {
    setProgress((prev) => ({
      ...prev,
      quizScores: { ...prev.quizScores, [slug]: passed || Boolean(prev.quizScores[slug]) },
      completedConcepts:
        passed && !prev.completedConcepts.includes(slug)
          ? [...prev.completedConcepts, slug]
          : prev.completedConcepts,
    }));
  };

  const recordChallengeAnswer = (id: string, optionIndex: number) => {
    const today = new Date().toISOString().slice(0, 10);
    setProgress((prev) => {
      const alreadyActiveToday = prev.lastActiveDate === today;
      return {
        ...prev,
        completedChallenges: { ...prev.completedChallenges, [id]: optionIndex },
        dailyStreak: alreadyActiveToday ? Math.max(1, prev.dailyStreak) : prev.dailyStreak + 1,
        lastActiveDate: today,
      };
    });
  };

  const recordPredictionAnswer = (id: string, optionIndex: number) => {
    setProgress((prev) => ({
      ...prev,
      completedPredictions: { ...prev.completedPredictions, [id]: optionIndex },
    }));
  };

  const saveCustomGame = (game: CustomGame) => {
    setProgress((prev) => ({
      ...prev,
      savedCustomGames: [game, ...prev.savedCustomGames.filter((g) => g.id !== game.id)],
    }));
  };

  const deleteCustomGame = (id: string) => {
    setProgress((prev) => ({
      ...prev,
      savedCustomGames: prev.savedCustomGames.filter((g) => g.id !== id),
    }));
  };

  const resetProgress = () => setProgress(defaultProgress);

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        progress,
        toggleCompleteConcept,
        markConceptCompleted,
        toggleBookmark,
        toggleFavorite,
        recordQuizResult,
        recordChallengeAnswer,
        recordPredictionAnswer,
        saveCustomGame,
        deleteCustomGame,
        resetProgress,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
