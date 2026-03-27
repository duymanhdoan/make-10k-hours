-- 006_analytics_functions.sql
-- DB functions for analytics dashboard

-- Daily session aggregates
CREATE OR REPLACE FUNCTION public.get_daily_stats(
  p_user_id UUID, p_start DATE, p_end DATE
) RETURNS TABLE (
  date DATE, total_seconds BIGINT, session_count BIGINT,
  completed_sessions BIGINT, tasks_completed BIGINT
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    d.date::DATE,
    COALESCE(SUM(s.actual_duration), 0)::BIGINT,
    COUNT(s.id)::BIGINT,
    COUNT(s.id) FILTER (WHERE s.is_completed)::BIGINT,
    (SELECT COUNT(*) FROM public.tasks t
     WHERE t.user_id = p_user_id
     AND t.completed_at::DATE = d.date::DATE)::BIGINT
  FROM generate_series(p_start::TIMESTAMP, p_end::TIMESTAMP, '1 day') AS d(date)
  LEFT JOIN public.sessions s
    ON s.user_id = p_user_id
    AND s.started_at::DATE = d.date::DATE
  GROUP BY d.date
  ORDER BY d.date;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Time-of-day distribution
CREATE OR REPLACE FUNCTION public.get_hourly_distribution(
  p_user_id UUID, p_start DATE, p_end DATE
) RETURNS TABLE (hour INTEGER, total_seconds BIGINT) AS $$
BEGIN
  RETURN QUERY
  SELECT
    EXTRACT(HOUR FROM s.started_at AT TIME ZONE
      COALESCE((SELECT timezone FROM public.profiles WHERE id = p_user_id), 'Asia/Saigon')
    )::INTEGER AS hour,
    SUM(s.actual_duration)::BIGINT
  FROM public.sessions s
  WHERE s.user_id = p_user_id
    AND s.started_at::DATE BETWEEN p_start AND p_end
    AND s.is_completed = true
  GROUP BY hour
  ORDER BY hour;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Project breakdown
CREATE OR REPLACE FUNCTION public.get_project_breakdown(
  p_user_id UUID, p_start DATE, p_end DATE
) RETURNS TABLE (
  project_id UUID, project_name TEXT, project_color TEXT, total_seconds BIGINT
) AS $$
BEGIN
  RETURN QUERY
  SELECT p.id, p.name, p.color,
    COALESCE(SUM(s.actual_duration), 0)::BIGINT
  FROM public.projects p
  LEFT JOIN public.tasks t ON t.project_id = p.id
  LEFT JOIN public.sessions s ON s.task_id = t.id
    AND s.started_at::DATE BETWEEN p_start AND p_end
    AND s.is_completed = true
  WHERE p.user_id = p_user_id AND NOT p.is_archived
  GROUP BY p.id, p.name, p.color
  HAVING SUM(s.actual_duration) > 0
  ORDER BY total_seconds DESC;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- Focus streak (consecutive days with 4+ completed focus sessions)
CREATE OR REPLACE FUNCTION public.get_focus_streak(p_user_id UUID)
RETURNS INTEGER AS $$
DECLARE
  streak INTEGER := 0;
  check_date DATE := CURRENT_DATE;
  daily_count INTEGER;
BEGIN
  LOOP
    SELECT COUNT(*) INTO daily_count
    FROM public.sessions
    WHERE user_id = p_user_id
      AND started_at::DATE = check_date
      AND is_completed = true
      AND type IN ('pomodoro', 'deep_focus');
    IF daily_count >= 4 THEN
      streak := streak + 1;
      check_date := check_date - 1;
    ELSE
      EXIT;
    END IF;
  END LOOP;
  RETURN streak;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;
