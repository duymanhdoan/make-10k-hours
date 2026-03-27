import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { ProfileForm } from './profile-form'

export default async function ProfileSettingsPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('display_name, timezone, avatar_url')
    .eq('id', user!.id)
    .single()

  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Profile Settings</h1>
      <ProfileForm
        defaultValues={{
          displayName: profile?.display_name ?? '',
          timezone: profile?.timezone ?? 'Asia/Saigon',
        }}
      />
    </div>
  )
}
