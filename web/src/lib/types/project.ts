export interface Project {
  id: string
  user_id: string
  name: string
  description: string | null
  color: string
  icon: string | null
  target_hours: number
  is_archived: boolean
  created_at: string
  updated_at: string
}

export interface ProjectWithStats extends Project {
  total_seconds: number
  session_count: number
  task_count: number
  completed_task_count: number
}
