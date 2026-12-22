-- PyStart Supabase PostgreSQL Schema & Row Level Security
-- Run this script in the Supabase SQL Editor (https://supabase.com/dashboard)

-- 1. Profiles table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT '',
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Modules table (public curriculum metadata)
CREATE TABLE IF NOT EXISTS public.modules (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  order_index INTEGER NOT NULL
);

-- 3. Lessons table (public curriculum metadata)
CREATE TABLE IF NOT EXISTS public.lessons (
  id TEXT PRIMARY KEY,
  module_id TEXT NOT NULL REFERENCES public.modules(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content JSONB NOT NULL DEFAULT '{}'::jsonb,
  order_index INTEGER NOT NULL
);

-- 4. Lesson Progress table
CREATE TABLE IF NOT EXISTS public.lesson_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  lesson_id TEXT NOT NULL,
  completed BOOLEAN NOT NULL DEFAULT TRUE,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, lesson_id)
);

-- 5. Exercises table (public practice metadata)
CREATE TABLE IF NOT EXISTS public.exercises (
  id TEXT PRIMARY KEY,
  module_id TEXT,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  difficulty TEXT NOT NULL CHECK (difficulty IN ('Easy', 'Medium', 'Hard')),
  question_data JSONB NOT NULL DEFAULT '{}'::jsonb,
  solution TEXT NOT NULL DEFAULT '',
  xp_reward INTEGER NOT NULL DEFAULT 10
);

-- 6. Exercise Submissions table
CREATE TABLE IF NOT EXISTS public.exercise_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  exercise_id TEXT NOT NULL,
  completed BOOLEAN NOT NULL DEFAULT TRUE,
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, exercise_id)
);

-- 7. Quiz Attempts table
CREATE TABLE IF NOT EXISTS public.quiz_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  module_id TEXT NOT NULL,
  score INTEGER NOT NULL,
  total_questions INTEGER NOT NULL,
  attempted_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. User Stats table
CREATE TABLE IF NOT EXISTS public.user_stats (
  user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  xp INTEGER NOT NULL DEFAULT 0,
  current_level TEXT NOT NULL DEFAULT 'Python Beginner',
  current_streak INTEGER NOT NULL DEFAULT 1,
  last_active_date DATE NOT NULL DEFAULT CURRENT_DATE
);

-- 9. Achievements catalog table
CREATE TABLE IF NOT EXISTS public.achievements (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  icon TEXT NOT NULL,
  xp_reward INTEGER NOT NULL DEFAULT 0
);

-- 10. User Achievements table
CREATE TABLE IF NOT EXISTS public.user_achievements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  achievement_id TEXT NOT NULL REFERENCES public.achievements(id) ON DELETE CASCADE,
  unlocked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, achievement_id)
);

-- Seed default achievements
INSERT INTO public.achievements (id, title, description, icon, xp_reward) VALUES
  ('first-login', 'First Login', 'Started your Python journey on PyStart.', 'sparkles', 10),
  ('first-lesson', 'First Lesson', 'Completed your very first Python lesson.', 'book-open', 15),
  ('first-program', 'First Program', 'Solved your first Python practice exercise.', 'code', 15),
  ('first-quiz', 'First Quiz', 'Completed your first module quiz.', 'help-circle', 20),
  ('five-lessons', '5 Lessons Completed', 'Completed 5 Python lessons across modules.', 'layers', 30),
  ('ten-problems', '10 Problems Solved', 'Solved 10 programming practice exercises.', 'cpu', 40),
  ('streak-3', '3-Day Streak', 'Practised Python for 3 consecutive days.', 'flame', 25),
  ('streak-7', '7-Day Streak', 'Practised Python for 7 consecutive days.', 'zap', 50),
  ('module-master', 'Module Master', 'Completed every lesson in a learning module.', 'award', 50),
  ('project-builder', 'Project Builder', 'Built and completed a Python mini-project.', 'rocket', 35)
ON CONFLICT (id) DO NOTHING;

-- Enable Row Level Security on all tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.modules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exercise_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quiz_attempts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_achievements ENABLE ROW LEVEL SECURITY;

-- Public read-only policies for curriculum content
CREATE POLICY "Public can read modules" ON public.modules FOR SELECT USING (TRUE);
CREATE POLICY "Public can read lessons" ON public.lessons FOR SELECT USING (TRUE);
CREATE POLICY "Public can read exercises" ON public.exercises FOR SELECT USING (TRUE);
CREATE POLICY "Public can read achievements" ON public.achievements FOR SELECT USING (TRUE);

-- Private user policies: Profiles
CREATE POLICY "Users can read own profile" ON public.profiles
  FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON public.profiles
  FOR UPDATE USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- Private user policies: Progress & Stats (Read-only from client; writes go through secure RPCs)
CREATE POLICY "Users can read own lesson progress" ON public.lesson_progress
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can read own exercise submissions" ON public.exercise_submissions
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can read own quiz attempts" ON public.quiz_attempts
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can read own stats" ON public.user_stats
  FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can read own achievements" ON public.user_achievements
  FOR SELECT USING (auth.uid() = user_id);

-- Helper: Calculate level from XP
CREATE OR REPLACE FUNCTION public.calculate_level(p_xp INTEGER)
RETURNS TEXT
LANGUAGE plpgsql
IMMUTABLE
AS $$
BEGIN
  IF p_xp >= 1500 THEN RETURN 'Python Master';
  ELSIF p_xp >= 1000 THEN RETURN 'Python Developer';
  ELSIF p_xp >= 600 THEN RETURN 'Python Enthusiast';
  ELSIF p_xp >= 300 THEN RETURN 'Logic Builder';
  ELSIF p_xp >= 100 THEN RETURN 'Code Explorer';
  ELSE RETURN 'Python Beginner';
  END IF;
END;
$$;

-- Helper: Unlock achievement safely (no duplicate XP)
CREATE OR REPLACE FUNCTION public.grant_achievement(p_user_id UUID, p_achievement_id TEXT)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_reward INTEGER;
  v_inserted UUID;
BEGIN
  INSERT INTO public.user_achievements (user_id, achievement_id)
  VALUES (p_user_id, p_achievement_id)
  ON CONFLICT (user_id, achievement_id) DO NOTHING
  RETURNING id INTO v_inserted;

  IF v_inserted IS NOT NULL THEN
    SELECT xp_reward INTO v_reward FROM public.achievements WHERE id = p_achievement_id;
    IF COALESCE(v_reward, 0) > 0 THEN
      UPDATE public.user_stats
      SET xp = xp + v_reward,
          current_level = public.calculate_level(xp + v_reward)
      WHERE user_id = p_user_id;
    END IF;
    RETURN TRUE;
  END IF;
  RETURN FALSE;
END;
$$;

-- Trigger: Automatically initialize profile, stats, and First Login achievement on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, email)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'full_name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.email, '')
  )
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO public.user_stats (user_id, xp, current_level, current_streak, last_active_date)
  VALUES (NEW.id, 0, 'Python Beginner', 1, CURRENT_DATE)
  ON CONFLICT (user_id) DO NOTHING;

  PERFORM public.grant_achievement(NEW.id, 'first-login');
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- RPC: Record daily activity & update streak
CREATE OR REPLACE FUNCTION public.record_daily_activity()
RETURNS public.user_stats
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_stats public.user_stats;
  v_new_streak INTEGER;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  INSERT INTO public.user_stats (user_id, xp, current_level, current_streak, last_active_date)
  VALUES (v_uid, 0, 'Python Beginner', 1, CURRENT_DATE)
  ON CONFLICT (user_id) DO NOTHING;

  SELECT * INTO v_stats FROM public.user_stats WHERE user_id = v_uid;

  IF v_stats.last_active_date = CURRENT_DATE THEN
    v_new_streak := v_stats.current_streak;
  ELSIF v_stats.last_active_date = CURRENT_DATE - 1 THEN
    v_new_streak := v_stats.current_streak + 1;
  ELSE
    v_new_streak := 1;
  END IF;

  UPDATE public.user_stats
  SET current_streak = v_new_streak,
      last_active_date = CURRENT_DATE
  WHERE user_id = v_uid
  RETURNING * INTO v_stats;

  IF v_new_streak >= 3 THEN
    PERFORM public.grant_achievement(v_uid, 'streak-3');
  END IF;
  IF v_new_streak >= 7 THEN
    PERFORM public.grant_achievement(v_uid, 'streak-7');
  END IF;

  SELECT * INTO v_stats FROM public.user_stats WHERE user_id = v_uid;
  RETURN v_stats;
END;
$$;

-- RPC: Complete a lesson (+25 XP once, +100 XP if module completed)
CREATE OR REPLACE FUNCTION public.complete_lesson(
  p_lesson_id TEXT,
  p_module_completed BOOLEAN DEFAULT FALSE
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_inserted UUID;
  v_xp_earned INTEGER := 0;
  v_lesson_count INTEGER;
  v_stats public.user_stats;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  INSERT INTO public.lesson_progress (user_id, lesson_id, completed)
  VALUES (v_uid, p_lesson_id, TRUE)
  ON CONFLICT (user_id, lesson_id) DO NOTHING
  RETURNING id INTO v_inserted;

  IF v_inserted IS NOT NULL THEN
    v_xp_earned := 25;
    IF p_module_completed THEN
      v_xp_earned := v_xp_earned + 100;
      PERFORM public.grant_achievement(v_uid, 'module-master');
    END IF;

    UPDATE public.user_stats
    SET xp = xp + v_xp_earned,
        current_level = public.calculate_level(xp + v_xp_earned),
        last_active_date = CURRENT_DATE
    WHERE user_id = v_uid;

    SELECT COUNT(*) INTO v_lesson_count
    FROM public.lesson_progress
    WHERE user_id = v_uid AND completed = TRUE;

    IF v_lesson_count >= 1 THEN
      PERFORM public.grant_achievement(v_uid, 'first-lesson');
    END IF;
    IF v_lesson_count >= 5 THEN
      PERFORM public.grant_achievement(v_uid, 'five-lessons');
    END IF;
  END IF;

  SELECT * INTO v_stats FROM public.user_stats WHERE user_id = v_uid;
  RETURN jsonb_build_object(
    'already_completed', v_inserted IS NULL,
    'xp_earned', v_xp_earned,
    'stats', row_to_json(v_stats)
  );
END;
$$;

-- RPC: Complete an exercise (10 / 20 / 30 XP once)
CREATE OR REPLACE FUNCTION public.complete_exercise(
  p_exercise_id TEXT,
  p_difficulty TEXT
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_inserted UUID;
  v_xp_earned INTEGER := 0;
  v_ex_count INTEGER;
  v_stats public.user_stats;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  INSERT INTO public.exercise_submissions (user_id, exercise_id, completed)
  VALUES (v_uid, p_exercise_id, TRUE)
  ON CONFLICT (user_id, exercise_id) DO NOTHING
  RETURNING id INTO v_inserted;

  IF v_inserted IS NOT NULL THEN
    v_xp_earned := CASE LOWER(p_difficulty)
      WHEN 'hard' THEN 30
      WHEN 'medium' THEN 20
      ELSE 10
    END;

    UPDATE public.user_stats
    SET xp = xp + v_xp_earned,
        current_level = public.calculate_level(xp + v_xp_earned),
        last_active_date = CURRENT_DATE
    WHERE user_id = v_uid;

    SELECT COUNT(*) INTO v_ex_count
    FROM public.exercise_submissions
    WHERE user_id = v_uid AND completed = TRUE;

    IF v_ex_count >= 1 THEN
      PERFORM public.grant_achievement(v_uid, 'first-program');
    END IF;
    IF v_ex_count >= 10 THEN
      PERFORM public.grant_achievement(v_uid, 'ten-problems');
    END IF;
  END IF;

  SELECT * INTO v_stats FROM public.user_stats WHERE user_id = v_uid;
  RETURN jsonb_build_object(
    'already_completed', v_inserted IS NULL,
    'xp_earned', v_xp_earned,
    'stats', row_to_json(v_stats)
  );
END;
$$;

-- RPC: Submit a quiz attempt & unlock First Quiz achievement
CREATE OR REPLACE FUNCTION public.submit_quiz_attempt(
  p_module_id TEXT,
  p_score INTEGER,
  p_total_questions INTEGER
)
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_attempt public.quiz_attempts;
  v_stats public.user_stats;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  INSERT INTO public.quiz_attempts (user_id, module_id, score, total_questions)
  VALUES (v_uid, p_module_id, p_score, p_total_questions)
  RETURNING * INTO v_attempt;

  PERFORM public.grant_achievement(v_uid, 'first-quiz');
  SELECT * INTO v_stats FROM public.user_stats WHERE user_id = v_uid;

  RETURN jsonb_build_object(
    'attempt', row_to_json(v_attempt),
    'stats', row_to_json(v_stats)
  );
END;
$$;

-- RPC: Unlock project builder achievement
CREATE OR REPLACE FUNCTION public.unlock_project_achievement()
RETURNS JSONB
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_uid UUID := auth.uid();
  v_unlocked BOOLEAN;
  v_stats public.user_stats;
BEGIN
  IF v_uid IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  v_unlocked := public.grant_achievement(v_uid, 'project-builder');
  SELECT * INTO v_stats FROM public.user_stats WHERE user_id = v_uid;

  RETURN jsonb_build_object(
    'newly_unlocked', v_unlocked,
    'stats', row_to_json(v_stats)
  );
END;
$$;
