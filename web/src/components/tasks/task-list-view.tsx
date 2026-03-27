'use client'

import type { Task } from '@/lib/types/task'
import { PriorityBadge } from './priority-badge'
import { StatusSelect } from './status-select'
import { TaskDetailSheet } from './task-detail-sheet'
import { useState } from 'react'

export function TaskListView({
  tasks,
  projectId,
}: {
  tasks: Task[]
  projectId: string
}) {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null)

  if (tasks.length === 0) {
    return (
      <p className="text-sm text-muted-foreground py-8 text-center">
        No tasks yet. Create your first task to get started.
      </p>
    )
  }

  return (
    <>
      <div className="divide-y">
        {tasks.map((task) => (
          <div
            key={task.id}
            className="flex items-center gap-3 py-3 px-2 hover:bg-muted/50 cursor-pointer rounded"
            onClick={() => setSelectedTask(task)}
          >
            <StatusSelect
              taskId={task.id}
              projectId={projectId}
              currentStatus={task.status}
            />
            <span
              className={`flex-1 text-sm ${
                task.status === 'completed'
                  ? 'line-through text-muted-foreground'
                  : ''
              }`}
            >
              {task.title}
            </span>
            <PriorityBadge priority={task.priority} />
            {task.due_date && (
              <span className="text-xs text-muted-foreground">
                {new Date(task.due_date).toLocaleDateString()}
              </span>
            )}
          </div>
        ))}
      </div>
      <TaskDetailSheet
        task={selectedTask}
        projectId={projectId}
        onClose={() => setSelectedTask(null)}
      />
    </>
  )
}
