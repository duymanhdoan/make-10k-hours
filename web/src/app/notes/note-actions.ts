'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function createNote(folderId?: string | null) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { data, error } = await supabase
    .from('notes')
    .insert({
      user_id: user.id,
      folder_id: folderId ?? null,
      title: 'Untitled',
      content_text: '',
    })
    .select('id')
    .single()

  if (error) return { error: error.message }

  revalidatePath('/notes')
  return { id: data.id }
}

export async function updateNote(
  noteId: string,
  data: { title?: string; content_text?: string; is_pinned?: boolean }
) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { error } = await supabase
    .from('notes')
    .update(data)
    .eq('id', noteId)

  if (error) return { error: error.message }

  revalidatePath('/notes')
  revalidatePath(`/notes/${noteId}`)
  return { success: true }
}

export async function deleteNote(noteId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { error } = await supabase.from('notes').delete().eq('id', noteId)
  if (error) return { error: error.message }

  revalidatePath('/notes')
  return { success: true }
}

export async function createFolder(name: string, parentId?: string | null) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { error } = await supabase.from('folders').insert({
    user_id: user.id,
    name,
    parent_id: parentId ?? null,
  })

  if (error) return { error: error.message }

  revalidatePath('/notes')
  return { success: true }
}
