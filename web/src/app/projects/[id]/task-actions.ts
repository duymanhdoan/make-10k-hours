'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { taskSchema } from '@/lib/validations/task-schema'
import { canTransition } from '@/lib/utils/task-status-transitions'
import type { TaskStatus } from '@/lib/types/task'

export async function createTask(projectId: string, formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const parsed = taskSchema.safeParse({
    title: formData.get('title')?.toString()?.trim(),
    description: formData.get('description')?.toString()?.trim() || undefined,
    priority: formData.get('priority')?.toString() || 'medium',
    estimated_minutes: formData.get('estimated_minutes')
      ? Number(formData.get('estimated_minutes'))
      : undefined,
    due_date: formData.get('due_date')?.toString() || undefined,
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0].message }
  }

  // Get max sort_order for this project
  const { data: existing } = await supabase
    .from('tasks')
    .select('sort_order')
    .eq('project_id', projectId)
    .order('sort_order', { ascending: false })
    .limit(1)

  const nextOrder = (existing?.[0]?.sort_order ?? 0) + 1

  const { error } = await supabase.from('tasks').insert({
    project_id: projectId,
    user_id: user.id,
    title: parsed.data.title,
    description: parsed.data.description ?? null,
    priority: parsed.data.priority,
    estimated_minutes: parsed.data.estimated_minutes ?? null,
    due_date: parsed.data.due_date ?? null,
    sort_order: nextOrder,
  })

  if (error) return { error: error.message }

  revalidatePath(`/projects/${projectId}`)
  return { success: true }
}

export async function updateTask(
  taskId: string,
  projectId: string,
  formData: FormData
) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const parsed = taskSchema.safeParse({
    title: formData.get('title')?.toString()?.trim(),
    description: formData.get('description')?.toString()?.trim() || undefined,
    priority: formData.get('priority')?.toString() || 'medium',
    estimated_minutes: formData.get('estimated_minutes')
      ? Number(formData.get('estimated_minutes'))
      : undefined,
    due_date: formData.get('due_date')?.toString() || undefined,
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0].message }
  }

  const { error } = await supabase
    .from('tasks')
    .update({
      title: parsed.data.title,
      description: parsed.data.description ?? null,
      priority: parsed.data.priority,
      estimated_minutes: parsed.data.estimated_minutes ?? null,
      due_date: parsed.data.due_date ?? null,
    })
    .eq('id', taskId)

  if (error) return { error: error.message }

  revalidatePath(`/projects/${projectId}`)
  return { success: true }
}

export async function updateTaskStatus(
  taskId: string,
  projectId: string,
  currentStatus: TaskStatus,
  newStatus: TaskStatus
) {
  if (!canTransition(currentStatus, newStatus)) {
    return { error: `Cannot transition from ${currentStatus} to ${newStatus}` }
  }

  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const updateData: Record<string, unknown> = { status: newStatus }
  if (newStatus === 'completed') {
    updateData.completed_at = new Date().toISOString()
  } else if (currentStatus === 'completed') {
    updateData.completed_at = null
  }

  const { error } = await supabase
    .from('tasks')
    .update(updateData)
    .eq('id', taskId)

  if (error) return { error: error.message }

  revalidatePath(`/projects/${projectId}`)
  return { success: true }
}

export async function deleteTask(taskId: string, projectId: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { error } = await supabase.from('tasks').delete().eq('id', taskId)
  if (error) return { error: error.message }

  revalidatePath(`/projects/${projectId}`)
  return { success: true }
}
