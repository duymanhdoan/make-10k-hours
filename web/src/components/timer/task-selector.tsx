'use client'

import type { Task } from '@/lib/types/task'

export function TaskSelector({
  tasks,
  selectedTaskId,
  onSelect,
  disabled,
}: {
  tasks: { task: Task; projectName: string; projectColor: string }[]
  selectedTaskId: string | null
  onSelect: (taskId: string | null) => void
  disabled: boolean
}) {
  return (
    <select
      value={selectedTaskId ?? ''}
      onChange={(e) => onSelect(e.target.value || null)}
      disabled={disabled}
      className="w-full max-w-sm h-9 rounded-md border bg-background px-3 text-sm"
    >
      <option value="">No task (unlinked session)</option>
      {tasks.map(({ task, projectName }) => (
        <option key={task.id} value={task.id}>
          {projectName} / {task.title}
        </option>
      ))}
    </select>
  )
}
