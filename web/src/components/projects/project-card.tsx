import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { formatHours } from '@/lib/format-duration'
import type { ProjectWithStats } from '@/lib/types/project'
import { Clock, CheckCircle2, ListTodo } from 'lucide-react'
import Link from 'next/link'

export function ProjectCard({ project }: { project: ProjectWithStats }) {
  const hoursLogged = Number(formatHours(project.total_seconds))
  const progressPercent = Math.min(
    (hoursLogged / project.target_hours) * 100,
    100
  )

  return (
    <Link href={`/projects/${project.id}`}>
      <Card
        className={`hover:shadow-md transition-shadow cursor-pointer ${
          project.is_archived ? 'opacity-50' : ''
        }`}
      >
        <CardHeader className="pb-2">
          <div className="flex items-center gap-2">
            <div
              className="size-3 rounded-full shrink-0"
              style={{ backgroundColor: project.color }}
            />
            <h3 className="font-semibold truncate">{project.name}</h3>
          </div>
          {project.description && (
            <p className="text-sm text-muted-foreground line-clamp-1">
              {project.description}
            </p>
          )}
        </CardHeader>
        <CardContent className="grid gap-3">
          {/* Progress bar */}
          <div>
            <div className="flex justify-between text-xs text-muted-foreground mb-1">
              <span>{formatHours(project.total_seconds)}h logged</span>
              <span>{project.target_hours.toLocaleString()}h goal</span>
            </div>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${progressPercent}%`,
                  backgroundColor: project.color,
                }}
              />
            </div>
          </div>
          {/* Stats row */}
          <div className="flex gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="size-3" />
              {project.session_count} sessions
            </span>
            <span className="flex items-center gap-1">
              <ListTodo className="size-3" />
              {project.task_count} tasks
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="size-3" />
              {project.completed_task_count} done
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
