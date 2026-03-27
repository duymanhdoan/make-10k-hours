import { z } from 'zod'

export const projectSchema = z.object({
  name: z.string().min(1, 'Name is required').max(100),
  description: z.string().max(500).optional(),
  color: z.string().regex(/^#[0-9a-f]{6}$/i, 'Invalid color').default('#6366f1'),
  icon: z.string().max(50).optional(),
  target_hours: z.number().int().min(1).max(100000).default(10000),
})

export type ProjectFormData = z.infer<typeof projectSchema>

export const PROJECT_COLORS = [
  '#6366f1', '#8b5cf6', '#a855f7', '#d946ef',
  '#ec4899', '#f43f5e', '#ef4444', '#f97316',
  '#eab308', '#22c55e', '#14b8a6', '#3b82f6',
] as const
