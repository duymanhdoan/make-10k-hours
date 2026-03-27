import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { TimerClient } from './timer-client'

export default async function TimerPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  // Fetch preferences and active tasks in parallel
  const [prefsResult, tasksResult] = await Promise.all([
    supabase
      .from('user_preferences')
      .select('pomodoro_duration, short_break_duration, long_break_duration, long_break_interval, auto_start_breaks, auto_start_pomodoros')
      .eq('user_id', user.id)
      .single(),
    supabase
      .from('tasks')
      .select('*, projects!inner(name, color)')
      .eq('user_id', user.id)
      .in('status', ['todo', 'in_progress', 'pomodoro'])
      .order('sort_order', { ascending: true }),
  ])

  type TaskRow = import('@/lib/types/task').Task & {
    projects: { name: string; color: string }
  }

  const tasks = ((tasksResult.data ?? []) as TaskRow[]).map((t) => ({
    task: {
      id: t.id,
      project_id: t.project_id,
      user_id: t.user_id,
      title: t.title,
      description: t.description,
      status: t.status,
      priority: t.priority,
      estimated_minutes: t.estimated_minutes,
      due_date: t.due_date,
      completed_at: t.completed_at,
      sort_order: t.sort_order,
      created_at: t.created_at,
      updated_at: t.updated_at,
    },
    projectName: t.projects.name,
    projectColor: t.projects.color,
  }))

  return (
    <div className="max-w-2xl mx-auto px-4">
      <TimerClient
        userId={user.id}
        preferences={prefsResult.data}
        tasks={tasks}
      />
    </div>
  )
}
