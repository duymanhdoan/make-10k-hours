import { z } from 'zod'

export const taskSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200),
  description: z.string().max(2000).optional(),
  priority: z.enum(['critical', 'high', 'medium', 'low']).default('medium'),
  estimated_minutes: z.number().int().min(1).max(9999).optional(),
  due_date: z.string().optional(),
})

export type TaskFormData = z.infer<typeof taskSchema>
