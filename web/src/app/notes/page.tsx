import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { NotesListClient } from './notes-list-client'

export default async function NotesPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const [notesResult, foldersResult] = await Promise.all([
    supabase
      .from('notes')
      .select('id, title, is_pinned, folder_id, updated_at')
      .eq('user_id', user.id)
      .order('is_pinned', { ascending: false })
      .order('updated_at', { ascending: false }),
    supabase
      .from('folders')
      .select('id, name, parent_id')
      .eq('user_id', user.id)
      .order('sort_order'),
  ])

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Notes</h1>
      <Card>
        <CardHeader>
          <CardTitle>All Notes</CardTitle>
        </CardHeader>
        <CardContent>
          <NotesListClient
            notes={notesResult.data ?? []}
            folders={foldersResult.data ?? []}
          />
        </CardContent>
      </Card>
    </div>
  )
}
