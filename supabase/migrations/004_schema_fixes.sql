-- 004_schema_fixes.sql
-- Post-review fixes: security hardening, missing policies, auto-create preferences

-- ============================================================
-- H4: Add search_path restriction to SECURITY DEFINER function
-- M1: Also auto-create user_preferences on signup
-- ============================================================

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'display_name', NEW.email));

  INSERT INTO public.user_preferences (user_id)
  VALUES (NEW.id);

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER SET search_path = public;

-- ============================================================
-- H2: Add UPDATE policy for ai_messages (streaming/editing)
-- ============================================================

CREATE POLICY "Users can update own ai_messages"
  ON public.ai_messages FOR UPDATE
  USING (
    EXISTS (
      SELECT 1 FROM public.ai_conversations
      WHERE ai_conversations.id = ai_messages.conversation_id
        AND ai_conversations.user_id = auth.uid()
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.ai_conversations
      WHERE ai_conversations.id = ai_messages.conversation_id
        AND ai_conversations.user_id = auth.uid()
    )
  );

-- ============================================================
-- M5: Add reverse lookup index for tag-based task filtering
-- ============================================================

CREATE INDEX idx_task_tags_tag_id ON public.task_tags(tag_id);
