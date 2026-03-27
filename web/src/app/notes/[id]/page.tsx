import { createClient } from '@/lib/supabase/server'
import { redirect, notFound } from 'next/navigation'
import { NoteEditorClient } from './note-editor-client'

export default async function NoteDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: note } = await supabase
    .from('notes')
    .select('*')
    .eq('id', id)
    .single()

  if (!note) notFound()

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <NoteEditorClient
        noteId={note.id}
        initialTitle={note.title}
        initialContent={note.content_text ?? ''}
        isPinned={note.is_pinned}
      />
    </div>
  )
}
