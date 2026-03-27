import type { TaskPriority } from '@/lib/types/task'
import { PRIORITY_CONFIG } from '@/lib/types/task'

export function PriorityBadge({ priority }: { priority: TaskPriority }) {
  const config = PRIORITY_CONFIG[priority]
  return (
    <span
      className="inline-flex items-center gap-1 text-xs font-medium px-1.5 py-0.5 rounded"
      style={{ color: config.color, backgroundColor: `${config.color}15` }}
    >
      <span
        className="size-1.5 rounded-full"
        style={{ backgroundColor: config.color }}
      />
      {config.label}
    </span>
  )
}
