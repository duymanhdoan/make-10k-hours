import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { AssistantChat } from './assistant-chat'

export default async function AssistantPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: conversations } = await supabase
    .from('ai_conversations')
    .select('id, title, updated_at')
    .eq('user_id', user.id)
    .order('updated_at', { ascending: false })
    .limit(20)

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Wind Agent</h1>
      <AssistantChat
        userId={user.id}
        conversations={conversations ?? []}
      />
    </div>
  )
}
