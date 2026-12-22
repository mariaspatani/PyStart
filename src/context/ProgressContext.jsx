import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import {
  fetchUserProgress,
  recordDailyActivity,
  completeLessonInDb,
  completeExerciseInDb,
  submitQuizAttemptInDb,
  unlockProjectAchievementInDb,
  getLevelInfo,
} from '../services/progressService';

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const { user, isAuthenticated, isSupabaseConfigured } = useAuth();
  const [loading, setLoading] = useState(false);
  const [schemaReady, setSchemaReady] = useState(true);
  const [schemaError, setSchemaError] = useState(null);
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState({
    xp: 0,
    current_level: 'Python Beginner',
    current_streak: 1,
    last_active_date: null,
  });
  const [completedLessons, setCompletedLessons] = useState([]);
  const [completedExercises, setCompletedExercises] = useState([]);
  const [quizAttempts, setQuizAttempts] = useState([]);
  const [unlockedAchievements, setUnlockedAchievements] = useState([]);

  const refreshProgress = useCallback(async () => {
    if (!isAuthenticated || !user || !isSupabaseConfigured) {
      setProfile(null);
      setCompletedLessons([]);
      setCompletedExercises([]);
      setQuizAttempts([]);
      setUnlockedAchievements([]);
      setStats({ xp: 0, current_level: 'Python Beginner', current_streak: 1, last_active_date: null });
      return;
    }

    setLoading(true);
    try {
      await recordDailyActivity();
      const data = await fetchUserProgress(user.id);
      setSchemaReady(data.schemaReady);
      setSchemaError(data.error);
      if (data.profile) setProfile(data.profile);
      if (data.stats) setStats(data.stats);
      setCompletedLessons(data.completedLessons || []);
      setCompletedExercises(data.completedExercises || []);
      setQuizAttempts(data.quizAttempts || []);
      setUnlockedAchievements(data.unlockedAchievements || []);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, user, isSupabaseConfigured]);

  useEffect(() => {
    refreshProgress();
  }, [refreshProgress]);

  const completeLesson = async (lessonId, moduleCompleted = false) => {
    const result = await completeLessonInDb(lessonId, moduleCompleted);
    await refreshProgress();
    return result;
  };

  const completeExercise = async (exerciseId, difficulty) => {
    const result = await completeExerciseInDb(exerciseId, difficulty);
    await refreshProgress();
    return result;
  };

  const submitQuizAttempt = async (moduleId, score, totalQuestions) => {
    const result = await submitQuizAttemptInDb(moduleId, score, totalQuestions);
    await refreshProgress();
    return result;
  };

  const unlockProjectAchievement = async () => {
    const result = await unlockProjectAchievementInDb();
    await refreshProgress();
    return result;
  };

  const levelInfo = getLevelInfo(stats?.xp || 0);
  const displayName =
    profile?.full_name ||
    user?.user_metadata?.full_name ||
    user?.email?.split('@')[0] ||
    'Student';

  const value = {
    loading,
    schemaReady,
    schemaError,
    profile,
    displayName,
    stats,
    levelInfo,
    completedLessons,
    completedExercises,
    quizAttempts,
    unlockedAchievements,
    refreshProgress,
    completeLesson,
    completeExercise,
    submitQuizAttempt,
    unlockProjectAchievement,
  };

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used inside a ProgressProvider');
  }
  return ctx;
}
