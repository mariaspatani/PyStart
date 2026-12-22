import { supabase, isSupabaseConfigured } from './supabase';

export const LEVELS = [
  { name: 'Python Beginner', minXp: 0 },
  { name: 'Code Explorer', minXp: 100 },
  { name: 'Logic Builder', minXp: 300 },
  { name: 'Python Enthusiast', minXp: 600 },
  { name: 'Python Developer', minXp: 1000 },
  { name: 'Python Master', minXp: 1500 },
];

export function getLevelInfo(xp = 0) {
  let current = LEVELS[0];
  let next = LEVELS[1];
  for (let i = 0; i < LEVELS.length; i++) {
    if (xp >= LEVELS[i].minXp) {
      current = LEVELS[i];
      next = LEVELS[i + 1] || null;
    }
  }
  const progressPercent = next
    ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100))
    : 100;
  return { current, next, progressPercent };
}

export async function fetchUserProgress(userId) {
  if (!isSupabaseConfigured || !supabase || !userId) {
    return { schemaReady: false, error: null };
  }

  try {
    const [
      profileRes,
      statsRes,
      lessonsRes,
      exercisesRes,
      quizzesRes,
      achievementsRes,
    ] = await Promise.all([
      supabase.from('profiles').select('*').eq('id', userId).maybeSingle(),
      supabase.from('user_stats').select('*').eq('user_id', userId).maybeSingle(),
      supabase.from('lesson_progress').select('*').eq('user_id', userId).eq('completed', true),
      supabase.from('exercise_submissions').select('*').eq('user_id', userId).eq('completed', true),
      supabase.from('quiz_attempts').select('*').eq('user_id', userId).order('attempted_at', { ascending: false }),
      supabase.from('user_achievements').select('*, achievements(*)').eq('user_id', userId),
    ]);

    const firstError =
      profileRes.error ||
      statsRes.error ||
      lessonsRes.error ||
      exercisesRes.error ||
      quizzesRes.error ||
      achievementsRes.error;

    if (firstError) {
      const isMissingTable =
        firstError.code === '42P01' ||
        firstError.message?.includes('relation') ||
        firstError.message?.includes('does not exist');
      return {
        schemaReady: !isMissingTable,
        error: firstError.message,
        profile: null,
        stats: { xp: 0, current_level: 'Python Beginner', current_streak: 1 },
        completedLessons: [],
        completedExercises: [],
        quizAttempts: [],
        unlockedAchievements: [],
      };
    }

    return {
      schemaReady: true,
      error: null,
      profile: profileRes.data,
      stats: statsRes.data || { xp: 0, current_level: 'Python Beginner', current_streak: 1 },
      completedLessons: (lessonsRes.data || []).map((r) => r.lesson_id),
      completedExercises: (exercisesRes.data || []).map((r) => r.exercise_id),
      quizAttempts: quizzesRes.data || [],
      unlockedAchievements: (achievementsRes.data || []).map((r) => ({
        id: r.achievement_id,
        unlocked_at: r.unlocked_at,
        ...(r.achievements || {}),
      })),
    };
  } catch (err) {
    return {
      schemaReady: false,
      error: err.message,
      profile: null,
      stats: { xp: 0, current_level: 'Python Beginner', current_streak: 1 },
      completedLessons: [],
      completedExercises: [],
      quizAttempts: [],
      unlockedAchievements: [],
    };
  }
}

export async function recordDailyActivity() {
  if (!isSupabaseConfigured || !supabase) return null;
  const { data, error } = await supabase.rpc('record_daily_activity');
  if (error) return null;
  return data;
}

export async function completeLessonInDb(lessonId, moduleCompleted = false) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase is not configured.');
  }
  const { data, error } = await supabase.rpc('complete_lesson', {
    p_lesson_id: lessonId,
    p_module_completed: moduleCompleted,
  });
  if (error) throw error;
  return data;
}

export async function completeExerciseInDb(exerciseId, difficulty) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase is not configured.');
  }
  const { data, error } = await supabase.rpc('complete_exercise', {
    p_exercise_id: exerciseId,
    p_difficulty: difficulty,
  });
  if (error) throw error;
  return data;
}

export async function submitQuizAttemptInDb(moduleId, score, totalQuestions) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase is not configured.');
  }
  const { data, error } = await supabase.rpc('submit_quiz_attempt', {
    p_module_id: moduleId,
    p_score: score,
    p_total_questions: totalQuestions,
  });
  if (error) throw error;
  return data;
}

export async function unlockProjectAchievementInDb() {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase is not configured.');
  }
  const { data, error } = await supabase.rpc('unlock_project_achievement');
  if (error) throw error;
  return data;
}
