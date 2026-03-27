import { createClient } from '@/lib/supabase/server'
import { logout } from '@/app/(auth)/actions/auth-actions'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { redirect } from 'next/navigation'

export default async function HomePage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('profiles')
    .select('display_name')
    .eq('id', user!.id)
    .single()

  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b px-4 py-3 flex items-center justify-between">
        <h1 className="text-lg font-semibold">Make 10,000 Hours</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">
            {profile?.display_name ?? user!.email}
          </span>
          <Link href="/projects">
            <Button variant="ghost" size="sm">Projects</Button>
          </Link>
          <Link href="/timer">
            <Button variant="ghost" size="sm">Timer</Button>
          </Link>
          <Link href="/analytics">
            <Button variant="ghost" size="sm">Analytics</Button>
          </Link>
          <Link href="/settings/profile">
            <Button variant="ghost" size="sm">Settings</Button>
          </Link>
          <form action={logout}>
            <Button variant="outline" size="sm">Sign out</Button>
          </form>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-2">
            Welcome, {profile?.display_name ?? 'there'}!
          </h2>
          <p className="text-muted-foreground mb-4">
            Start tracking your deliberate practice toward mastery.
          </p>
          <Link href="/projects">
            <Button size="lg">Go to Projects</Button>
          </Link>
        </div>
      </main>
    </div>
  )
}
