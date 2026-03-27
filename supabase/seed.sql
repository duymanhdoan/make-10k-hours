-- seed.sql
-- Demo data for development. Run AFTER migrations.
-- Note: Seed user must be created via Supabase Auth first (email: demo@make10000hours.com)
-- The profile row is auto-created by the on_auth_user_created trigger.

-- This seed assumes a demo user already exists in auth.users.
-- To create one: use Supabase Dashboard → Authentication → Add User
-- Email: demo@make10000hours.com / Password: password123

-- After the demo user exists, get their UUID and replace below:
-- SELECT id FROM auth.users WHERE email = 'demo@make10000hours.com';

DO $$
DECLARE
  demo_uid UUID;
  proj_learn UUID;
  proj_side UUID;
  task1 UUID;
  task2 UUID;
  task3 UUID;
  task4 UUID;
BEGIN
  -- Get demo user ID (skip seed if user doesn't exist yet)
  SELECT id INTO demo_uid FROM auth.users WHERE email = 'demo@make10000hours.com';
  IF demo_uid IS NULL THEN
    RAISE NOTICE 'Demo user not found. Skipping seed. Create user demo@make10000hours.com first.';
    RETURN;
  END IF;

  -- User preferences
  INSERT INTO public.user_preferences (user_id) VALUES (demo_uid)
  ON CONFLICT (user_id) DO NOTHING;

  -- Projects
  INSERT INTO public.projects (id, user_id, name, description, color, target_hours)
  VALUES
    (gen_random_uuid(), demo_uid, 'Learn TypeScript', 'Master TypeScript for full-stack dev', '#3b82f6', 500),
    (gen_random_uuid(), demo_uid, 'Side Project: Focus App', 'Build a productivity app', '#8b5cf6', 2000);

  -- Get project IDs
  SELECT id INTO proj_learn FROM public.projects WHERE user_id = demo_uid AND name = 'Learn TypeScript';
  SELECT id INTO proj_side FROM public.projects WHERE user_id = demo_uid AND name = 'Side Project: Focus App';

  -- Tasks for "Learn TypeScript"
  INSERT INTO public.tasks (id, project_id, user_id, title, status, priority, estimated_minutes)
  VALUES
    (gen_random_uuid(), proj_learn, demo_uid, 'Complete TypeScript handbook', 'in_progress', 'high', 120),
    (gen_random_uuid(), proj_learn, demo_uid, 'Build a CLI tool with TS', 'todo', 'medium', 180),
    (gen_random_uuid(), proj_learn, demo_uid, 'Practice generics exercises', 'completed', 'medium', 60);

  -- Tasks for "Side Project"
  INSERT INTO public.tasks (id, project_id, user_id, title, status, priority, estimated_minutes)
  VALUES
    (gen_random_uuid(), proj_side, demo_uid, 'Set up Next.js project', 'completed', 'critical', 60),
    (gen_random_uuid(), proj_side, demo_uid, 'Design database schema', 'in_progress', 'high', 240),
    (gen_random_uuid(), proj_side, demo_uid, 'Implement timer component', 'todo', 'high', 180);

  -- Get some task IDs for sessions
  SELECT id INTO task1 FROM public.tasks WHERE user_id = demo_uid AND title = 'Complete TypeScript handbook';
  SELECT id INTO task2 FROM public.tasks WHERE user_id = demo_uid AND title = 'Practice generics exercises';
  SELECT id INTO task3 FROM public.tasks WHERE user_id = demo_uid AND title = 'Set up Next.js project';
  SELECT id INTO task4 FROM public.tasks WHERE user_id = demo_uid AND title = 'Design database schema';

  -- Sessions (past week of activity)
  INSERT INTO public.sessions (task_id, user_id, type, planned_duration, actual_duration, started_at, ended_at, is_completed)
  VALUES
    (task1, demo_uid, 'pomodoro', 1500, 1500, now() - interval '6 days' + interval '9 hours', now() - interval '6 days' + interval '9 hours 25 minutes', true),
    (task1, demo_uid, 'short_break', 300, 300, now() - interval '6 days' + interval '9 hours 25 minutes', now() - interval '6 days' + interval '9 hours 30 minutes', true),
    (task1, demo_uid, 'pomodoro', 1500, 1500, now() - interval '6 days' + interval '9 hours 30 minutes', now() - interval '6 days' + interval '9 hours 55 minutes', true),
    (task2, demo_uid, 'pomodoro', 1500, 1500, now() - interval '5 days' + interval '10 hours', now() - interval '5 days' + interval '10 hours 25 minutes', true),
    (task2, demo_uid, 'pomodoro', 1500, 1200, now() - interval '5 days' + interval '10 hours 30 minutes', now() - interval '5 days' + interval '10 hours 50 minutes', true),
    (task3, demo_uid, 'pomodoro', 1500, 1500, now() - interval '4 days' + interval '14 hours', now() - interval '4 days' + interval '14 hours 25 minutes', true),
    (task3, demo_uid, 'pomodoro', 1500, 1500, now() - interval '4 days' + interval '14 hours 30 minutes', now() - interval '4 days' + interval '14 hours 55 minutes', true),
    (task4, demo_uid, 'deep_focus', 3600, 3600, now() - interval '3 days' + interval '9 hours', now() - interval '3 days' + interval '10 hours', true),
    (task4, demo_uid, 'pomodoro', 1500, 1500, now() - interval '2 days' + interval '20 hours', now() - interval '2 days' + interval '20 hours 25 minutes', true),
    (task4, demo_uid, 'pomodoro', 1500, NULL, now() - interval '1 hour', NULL, false);

  -- Tags
  INSERT INTO public.tags (id, user_id, name, color)
  VALUES
    (gen_random_uuid(), demo_uid, 'learning', '#3b82f6'),
    (gen_random_uuid(), demo_uid, 'coding', '#10b981'),
    (gen_random_uuid(), demo_uid, 'design', '#f59e0b');

  RAISE NOTICE 'Seed data created for demo user %', demo_uid;
END;
$$;
