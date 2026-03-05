import { Hono } from 'hono';
import { db } from '../db';
import { tasks, sessions } from '../db/schema';
import { eq, sql, desc, gte } from 'drizzle-orm';
import { createSessionSchema } from '../validators/session';

const app = new Hono();

// POST /api/sessions - Create session
app.post('/', async (c) => {
  const body = await c.req.json();
  const parsed = createSessionSchema.safeParse(body);

  if (!parsed.success) {
    return c.json({ error: parsed.error.issues[0].message, status: 400 }, 400);
  }

  // Verify task exists
  const [task] = await db
    .select({ id: tasks.id })
    .from(tasks)
    .where(eq(tasks.id, parsed.data.taskId));

  if (!task) {
    return c.json({ error: 'Task not found', status: 404 }, 404);
  }

  const [session] = await db
    .insert(sessions)
    .values({
      taskId: parsed.data.taskId,
      type: parsed.data.type,
      duration: parsed.data.duration,
      startedAt: new Date(parsed.data.startedAt),
      endedAt: parsed.data.endedAt ? new Date(parsed.data.endedAt) : null,
      completed: parsed.data.completed ?? false,
      notes: parsed.data.notes ?? null,
    })
    .returning();

  return c.json(session, 201);
});

// GET /api/sessions/recent - Recent sessions (last 7 days)
app.get('/recent', async (c) => {
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  const recentSessions = await db
    .select({
      id: sessions.id,
      taskId: sessions.taskId,
      type: sessions.type,
      duration: sessions.duration,
      startedAt: sessions.startedAt,
      endedAt: sessions.endedAt,
      completed: sessions.completed,
      notes: sessions.notes,
      createdAt: sessions.createdAt,
      taskTitle: tasks.title,
      taskStatus: tasks.status,
    })
    .from(sessions)
    .leftJoin(tasks, eq(sessions.taskId, tasks.id))
    .where(gte(sessions.startedAt, sevenDaysAgo))
    .orderBy(desc(sessions.startedAt));

  return c.json(recentSessions);
});

export default app;
