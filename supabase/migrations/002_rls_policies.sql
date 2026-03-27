-- 002_rls_policies.sql
-- Row Level Security policies for all tables

-- ============================================================
-- Enable RLS on all tables
-- ============================================================

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.task_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.folders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_usage_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.site_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_memories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_preferences ENABLE ROW LEVEL SECURITY;

-- ============================================================
-- profiles (uses id = auth.uid(), not user_id)
-- ============================================================

CREATE POLICY "Users can view own profile"
  ON public.profiles FOR SELECT
  USING (id = auth.uid());

CREATE POLICY "Users can update own profile"
  ON public.profiles FOR UPDATE
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid());

-- Insert handled by trigger (SECURITY DEFINER), no user INSERT policy needed

-- ============================================================
-- user_preferences (uses user_id as PK = auth.uid())
-- ============================================================

CREATE POLICY "Users can view own preferences"
  ON public.user_preferences FOR SELECT
  USING (user_id = auth.uid());

CREATE POLICY "Users can insert own preferences"
  ON public.user_preferences FOR INSERT
  WITH CHECK (user_id = auth.uid());

CREATE POLICY "Users can update own preferences"
  ON public.user_preferences FOR UPDATE
  USING (user_id = auth.uid())
  WITH CHECK (user_id = auth.uid());

-- ============================================================
-- Standard user_id-based policies (projects, tasks, sessions,
-- tags, folders, notes, site_usage_logs, site_categories,
-- ai_conversations, ai_memories)
-- ============================================================

DO $$
DECLARE
  tbl TEXT;
BEGIN
  FOR tbl IN
    SELECT unnest(ARRAY[
      'projects', 'tasks', 'sessions', 'tags', 'folders', 'notes',
      'site_usage_logs', 'site_categories', 'ai_conversations', 'ai_memories'
    ])
  LOOP
    EXECUTE format(
      'CREATE POLICY "Users can view own %1$s" ON public.%1$I FOR SELECT USING (user_id = auth.uid())',
      tbl
    );
    EXECUTE format(
      'CREATE POLICY "Users can insert own %1$s" ON public.%1$I FOR INSERT WITH CHECK (user_id = auth.uid())',
      tbl
    );
    EXECUTE format(
      'CREATE POLICY "Users can update own %1$s" ON public.%1$I FOR UPDATE USING (user_id = auth.uid()) WITH CHECK (user_id = auth.uid())',
      tbl
    );
    EXECUTE format(
      'CREATE POLICY "Users can delete own %1$s" ON public.%1$I FOR DELETE USING (user_id = auth.uid())',
      tbl
    );
  END LOOP;
END;
$$;

-- ============================================================
-- task_tags (junction — ownership via tasks join)
-- ============================================================

CREATE POLICY "Users can view own task_tags"
  ON public.task_tags FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.tasks
      WHERE tasks.id = task_tags.task_id AND tasks.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert own task_tags"
  ON public.task_tags FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.tasks
      WHERE tasks.id = task_tags.task_id AND tasks.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own task_tags"
  ON public.task_tags FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.tasks
      WHERE tasks.id = task_tags.task_id AND tasks.user_id = auth.uid()
    )
  );

-- ============================================================
-- ai_messages (ownership via ai_conversations join)
-- ============================================================

CREATE POLICY "Users can view own ai_messages"
  ON public.ai_messages FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.ai_conversations
      WHERE ai_conversations.id = ai_messages.conversation_id
        AND ai_conversations.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can insert own ai_messages"
  ON public.ai_messages FOR INSERT
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.ai_conversations
      WHERE ai_conversations.id = ai_messages.conversation_id
        AND ai_conversations.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can delete own ai_messages"
  ON public.ai_messages FOR DELETE
  USING (
    EXISTS (
      SELECT 1 FROM public.ai_conversations
      WHERE ai_conversations.id = ai_messages.conversation_id
        AND ai_conversations.user_id = auth.uid()
    )
  );
