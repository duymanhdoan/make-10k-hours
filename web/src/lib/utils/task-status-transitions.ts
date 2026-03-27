import type { TaskStatus } from '@/lib/types/task'

const VALID_TRANSITIONS: Record<TaskStatus, TaskStatus[]> = {
  todo: ['in_progress', 'cancelled'],
  in_progress: ['pomodoro', 'completed', 'cancelled'],
  pomodoro: ['in_progress'],
  completed: ['todo'],
  cancelled: ['todo'],
}

export function canTransition(from: TaskStatus, to: TaskStatus): boolean {
  return VALID_TRANSITIONS[from]?.includes(to) ?? false
}

export function getValidTransitions(from: TaskStatus): TaskStatus[] {
  return VALID_TRANSITIONS[from] ?? []
}
