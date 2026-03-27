-- 005_project_stats_function.sql
-- Aggregated project stats (hours, sessions, tasks) for portfolio view

CREATE OR REPLACE FUNCTION public.get_projects_with_stats(p_user_id UUID)
RETURNS TABLE (
  id UUID, name TEXT, description TEXT, color TEXT, icon TEXT,
  target_hours INTEGER, is_archived BOOLEAN,
  created_at TIMESTAMPTZ, updated_at TIMESTAMPTZ,
  total_seconds BIGINT, session_count BIGINT,
  task_count BIGINT, completed_task_count BIGINT
) AS $$
BEGIN
  RETURN QUERY
  SELECT
    p.id, p.name, p.description, p.color, p.icon,
    p.target_hours, p.is_archived, p.created_at, p.updated_at,
    COALESCE(SUM(s.actual_duration), 0)::BIGINT AS total_seconds,
    COUNT(DISTINCT s.id)::BIGINT AS session_count,
    COUNT(DISTINCT t.id)::BIGINT AS task_count,
    COUNT(DISTINCT t.id) FILTER (WHERE t.status = 'completed')::BIGINT AS completed_task_count
  FROM public.projects p
  LEFT JOIN public.tasks t ON t.project_id = p.id
  LEFT JOIN public.sessions s ON s.task_id = t.id AND s.is_completed = true
  WHERE p.user_id = p_user_id
  GROUP BY p.id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;
