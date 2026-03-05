import { z } from 'zod';

const sessionTypeEnum = z.enum(['work', 'pomodoro', 'break', 'long_break']);

export const createSessionSchema = z.object({
  taskId: z.string().uuid('Invalid task ID'),
  type: sessionTypeEnum,
  duration: z.number().int().min(1, 'Duration must be at least 1 minute').max(1440, 'Duration cannot exceed 24 hours'),
  startedAt: z.string().datetime({ offset: true }),
  endedAt: z.string().datetime({ offset: true }).optional().nullable(),
  completed: z.boolean().optional(),
  notes: z.string().max(1000, 'Notes must be 1000 characters or less').optional().nullable(),
});

export type CreateSessionInput = z.infer<typeof createSessionSchema>;
