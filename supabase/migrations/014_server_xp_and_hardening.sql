-- Migration 014: Server-side XP integrity, column protection, and scale indexes
-- Designed for 1,000,000+ student scale and tamper-proof scoring.

-- ============================================================
-- 1. Extend quiz_sessions with XP & mode tracking
-- ============================================================
ALTER TABLE quiz_sessions
  ADD COLUMN IF NOT EXISTS mode       text DEFAULT 'practice',
  ADD COLUMN IF NOT EXISTS xp_awarded integer DEFAULT 0;

-- ============================================================
-- 2. Protect student_profiles.xp from client-side tampering
-- ============================================================
CREATE OR REPLACE FUNCTION protect_student_xp()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.xp IS DISTINCT FROM OLD.xp THEN
    IF auth.role() != 'service_role'
       AND current_setting('app.allow_xp_update', true) IS DISTINCT FROM 'true'
       AND NOT EXISTS (
         SELECT 1 FROM student_profiles WHERE user_id = auth.uid() AND is_admin = true
       )
    THEN
      RAISE EXCEPTION 'Unauthorized: XP can only be awarded by the server';
    END IF;
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trg_protect_student_xp ON student_profiles;
CREATE TRIGGER trg_protect_student_xp
  BEFORE UPDATE ON student_profiles
  FOR EACH ROW
  EXECUTE FUNCTION protect_student_xp();

-- ============================================================
-- 3. Atomic, idempotent server-side XP claim RPC
--    Uses FOR UPDATE row lock so concurrent/replay calls cannot double-award XP.
-- ============================================================
CREATE OR REPLACE FUNCTION claim_quiz_xp(p_session_id uuid)
RETURNS TABLE(earned_xp integer, total_xp integer) AS $$
DECLARE
  v_user_id  uuid := auth.uid();
  v_session  record;
  v_earned   integer := 0;
  v_new_xp   integer := 0;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Unauthorized';
  END IF;

  SELECT id, user_id, score, question_count, mode, xp_awarded
  INTO v_session
  FROM quiz_sessions
  WHERE id = p_session_id AND user_id = v_user_id
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION 'Session not found';
  END IF;

  IF COALESCE(v_session.xp_awarded, 0) > 0 THEN
    SELECT COALESCE(xp, 0) INTO v_new_xp
    FROM student_profiles
    WHERE user_id = v_user_id;
    RETURN QUERY SELECT 0, COALESCE(v_new_xp, 0);
    RETURN;
  END IF;

  -- Authoritative XP formula:
  -- Practice: 5 XP per correct answer (capped at 250 per session)
  -- Arena:    proportional up to 150 XP based on accuracy (requires >= 1 correct)
  IF v_session.mode = 'arena' THEN
    IF COALESCE(v_session.score, 0) > 0 THEN
      v_earned := LEAST(150, GREATEST(10, ROUND((v_session.score::numeric / GREATEST(COALESCE(v_session.question_count, 1), 1)) * 150)::integer));
    END IF;
  ELSE
    v_earned := LEAST(250, GREATEST(0, COALESCE(v_session.score, 0) * 5));
  END IF;

  UPDATE quiz_sessions
  SET is_completed = true,
      completed_at = COALESCE(completed_at, now()),
      xp_awarded   = v_earned
  WHERE id = p_session_id;

  IF v_earned > 0 THEN
    PERFORM set_config('app.allow_xp_update', 'true', true);
    UPDATE student_profiles
    SET xp = COALESCE(xp, 0) + v_earned
    WHERE user_id = v_user_id
    RETURNING xp INTO v_new_xp;
  ELSE
    SELECT COALESCE(xp, 0) INTO v_new_xp
    FROM student_profiles
    WHERE user_id = v_user_id;
  END IF;

  RETURN QUERY SELECT v_earned, COALESCE(v_new_xp, 0);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

REVOKE ALL ON FUNCTION claim_quiz_xp(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION claim_quiz_xp(uuid) TO authenticated, service_role;

-- ============================================================
-- 4. Scale indexes for 1,000,000+ students
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_quiz_sessions_user_completed
  ON quiz_sessions (user_id, is_completed, completed_at DESC);

CREATE INDEX IF NOT EXISTS idx_quiz_session_answers_session
  ON quiz_session_answers (session_id);

CREATE INDEX IF NOT EXISTS idx_student_profiles_xp
  ON student_profiles (xp DESC) WHERE xp > 0;

CREATE INDEX IF NOT EXISTS idx_user_courses_user_slug
  ON user_courses (user_id, course_slug);

CREATE INDEX IF NOT EXISTS idx_posts_created_at
  ON posts (created_at DESC);
