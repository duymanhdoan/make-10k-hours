import { z } from 'zod';

const statusEnum = z.enum(['todo', 'doing', 'done', 'cancelled']);
const priorityEnum = z.enum(['low', 'medium', 'high', 'urgent']);

export const createTaskSchema = z.object({
  title: z.string().min(1, 'Task title is required').max(200, 'Task title must be 200 characters or less'),
  description: z.string().max(2000, 'Description must be 2000 characters or less').optional(),
  status: statusEnum.optional(),
  priority: priorityEnum.optional(),
  dueDate: z.string().datetime({ offset: true }).optional().nullable(),
  estimatedMin: z.number().int().min(1).max(9999).optional().nullable(),
  displayOrder: z.number().int().min(0).optional(),
});

export const updateTaskSchema = z.object({
  title: z.string().min(1, 'Task title is required').max(200, 'Task title must be 200 characters or less').optional(),
  description: z.string().max(2000, 'Description must be 2000 characters or less').nullable().optional(),
  status: statusEnum.optional(),
  priority: priorityEnum.optional(),
  dueDate: z.string().datetime({ offset: true }).nullable().optional(),
  estimatedMin: z.number().int().min(1).max(9999).nullable().optional(),
  displayOrder: z.number().int().min(0).optional(),
  projectId: z.string().uuid('Invalid project ID').optional(),
});

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
