import { createClient } from '@/lib/supabase/server'
import { redirect, notFound } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { formatHours } from '@/lib/format-duration'
import { ProjectActions } from './project-detail-actions'
import { TaskListView } from '@/components/tasks/task-list-view'
import { CreateTaskDialog } from '@/components/tasks/create-task-dialog'
import type { Task } from '@/lib/types/task'
import { Clock, ListTodo, CheckCircle2, Target } from 'lucide-react'

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) redirect('/login')

  const { data: projects } = await supabase.rpc('get_projects_with_stats', {
    p_user_id: user.id,
  })

  const project = projects?.find((p: { id: string }) => p.id === id)
  if (!project) notFound()

  const { data: tasks } = await supabase
    .from('tasks')
    .select('*')
    .eq('project_id', id)
    .order('sort_order', { ascending: true })

  const hoursLogged = Number(formatHours(project.total_seconds))
  const progressPercent = Math.min(
    (hoursLogged / project.target_hours) * 100,
    100
  )

  return (
    <div className="px-4 py-8 max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div
            className="size-4 rounded-full"
            style={{ backgroundColor: project.color }}
          />
          <h1 className="text-2xl font-bold">{project.name}</h1>
          {project.is_archived && (
            <span className="text-xs bg-muted px-2 py-0.5 rounded">
              Archived
            </span>
          )}
        </div>
        <ProjectActions
          projectId={project.id}
          isArchived={project.is_archived}
        />
      </div>

      {project.description && (
        <p className="text-muted-foreground mb-6">{project.description}</p>
      )}

      {/* Progress bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm mb-2">
          <span>{formatHours(project.total_seconds)}h logged</span>
          <span>{project.target_hours.toLocaleString()}h goal</span>
        </div>
        <div className="h-3 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all"
            style={{
              width: `${progressPercent}%`,
              backgroundColor: project.color,
            }}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          {progressPercent.toFixed(1)}% complete
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-1">
              <Clock className="size-4" /> Total Hours
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {formatHours(project.total_seconds)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-1">
              <Target className="size-4" /> Sessions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{project.session_count}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-1">
              <ListTodo className="size-4" /> Tasks
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{project.task_count}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-1">
              <CheckCircle2 className="size-4" /> Completed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">
              {project.completed_task_count}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Task list */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Tasks</CardTitle>
          <CreateTaskDialog projectId={id} />
        </CardHeader>
        <CardContent>
          <TaskListView tasks={(tasks as Task[]) ?? []} projectId={id} />
        </CardContent>
      </Card>
    </div>
  )
}
