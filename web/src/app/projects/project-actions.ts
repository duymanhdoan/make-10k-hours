'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { projectSchema } from '@/lib/validations/project-schema'

export async function createProject(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const parsed = projectSchema.safeParse({
    name: formData.get('name')?.toString()?.trim(),
    description: formData.get('description')?.toString()?.trim() || undefined,
    color: formData.get('color')?.toString() || '#6366f1',
    icon: formData.get('icon')?.toString() || undefined,
    target_hours: Number(formData.get('target_hours')) || 10000,
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0].message }
  }

  const { error } = await supabase.from('projects').insert({
    user_id: user.id,
    ...parsed.data,
  })

  if (error) return { error: error.message }

  revalidatePath('/projects')
  return { success: true }
}

export async function updateProject(id: string, formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const parsed = projectSchema.safeParse({
    name: formData.get('name')?.toString()?.trim(),
    description: formData.get('description')?.toString()?.trim() || undefined,
    color: formData.get('color')?.toString() || '#6366f1',
    icon: formData.get('icon')?.toString() || undefined,
    target_hours: Number(formData.get('target_hours')) || 10000,
  })

  if (!parsed.success) {
    return { error: parsed.error.issues[0].message }
  }

  const { error } = await supabase
    .from('projects')
    .update(parsed.data)
    .eq('id', id)

  if (error) return { error: error.message }

  revalidatePath('/projects')
  revalidatePath(`/projects/${id}`)
  return { success: true }
}

export async function deleteProject(id: string) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { error } = await supabase.from('projects').delete().eq('id', id)
  if (error) return { error: error.message }

  revalidatePath('/projects')
  redirect('/projects')
}

export async function toggleArchiveProject(id: string, isArchived: boolean) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { error } = await supabase
    .from('projects')
    .update({ is_archived: isArchived })
    .eq('id', id)

  if (error) return { error: error.message }

  revalidatePath('/projects')
  revalidatePath(`/projects/${id}`)
  return { success: true }
}
