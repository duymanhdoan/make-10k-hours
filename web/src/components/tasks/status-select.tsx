'use client'

import { updateTaskStatus } from '@/app/projects/[id]/task-actions'
import { getValidTransitions } from '@/lib/utils/task-status-transitions'
import { STATUS_CONFIG, type TaskStatus } from '@/lib/types/task'
import { useTransition } from 'react'

export function StatusSelect({
  taskId,
  projectId,
  currentStatus,
}: {
  taskId: string
  projectId: string
  currentStatus: TaskStatus
}) {
  const [pending, startTransition] = useTransition()
  const validTransitions = getValidTransitions(currentStatus)

  return (
    <select
      value={currentStatus}
      disabled={pending}
      className="text-xs bg-muted border-none rounded px-2 py-1 cursor-pointer disabled:opacity-50"
      onChange={(e) => {
        const newStatus = e.target.value as TaskStatus
        startTransition(async () => {
          await updateTaskStatus(taskId, projectId, currentStatus, newStatus)
        })
      }}
    >
      <option value={currentStatus}>{STATUS_CONFIG[currentStatus].label}</option>
      {validTransitions.map((status) => (
        <option key={status} value={status}>
          {STATUS_CONFIG[status].label}
        </option>
      ))}
    </select>
  )
}
