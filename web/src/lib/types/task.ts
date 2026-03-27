export type TaskStatus = 'todo' | 'in_progress' | 'pomodoro' | 'completed' | 'cancelled'
export type TaskPriority = 'critical' | 'high' | 'medium' | 'low'

export interface Task {
  id: string
  project_id: string
  user_id: string
  title: string
  description: string | null
  status: TaskStatus
  priority: TaskPriority
  estimated_minutes: number | null
  due_date: string | null
  completed_at: string | null
  sort_order: number
  created_at: string
  updated_at: string
}

export interface Tag {
  id: string
  user_id: string
  name: string
  color: string
}

export const PRIORITY_CONFIG: Record<TaskPriority, { label: string; color: string }> = {
  critical: { label: 'Critical', color: '#ef4444' },
  high: { label: 'High', color: '#f97316' },
  medium: { label: 'Medium', color: '#3b82f6' },
  low: { label: 'Low', color: '#94a3b8' },
}

export const STATUS_CONFIG: Record<TaskStatus, { label: string }> = {
  todo: { label: 'To Do' },
  in_progress: { label: 'In Progress' },
  pomodoro: { label: 'Pomodoro' },
  completed: { label: 'Completed' },
  cancelled: { label: 'Cancelled' },
}
