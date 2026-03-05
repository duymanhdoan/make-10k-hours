import { Hono } from 'hono';
import { db } from '../db';
import { projects, tasks, sessions } from '../db/schema';
import { eq, and, sql, like, desc, asc } from 'drizzle-orm';
import { createTaskSchema, updateTaskSchema } from '../validators/task';

const app = new Hono();

// GET /api/tasks - ALL tasks across projects (for Today's Work view)
// Supports ?status=todo&search=keyword&projectId=uuid
app.get('/', async (c) => {
  const status = c.req.query('status');
  const search = c.req.query('search');
  const projectId = c.req.query('projectId');

  const conditions = [];

  if (status) {
    conditions.push(eq(tasks.status, status));
  }
  if (search) {
    conditions.push(like(tasks.title, `%${search}%`));
  }
  if (projectId) {
    conditions.push(eq(tasks.projectId, projectId));
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

  const taskList = await db
    .select({
      id: tasks.id,
      projectId: tasks.projectId,
      title: tasks.title,
      description: tasks.description,
      status: tasks.status,
      priority: tasks.priority,
      dueDate: tasks.dueDate,
      estimatedMin: tasks.estimatedMin,
      displayOrder: tasks.displayOrder,
      createdAt: tasks.createdAt,
      updatedAt: tasks.updatedAt,
      projectName: projects.name,
      projectColor: projects.color,
      totalMinutes: sql<number>`cast(coalesce(sum(${sessions.duration}), 0) as integer)`,
      sessionCount: sql<number>`cast(count(distinct ${sessions.id}) as integer)`,
    })
    .from(tasks)
    .leftJoin(projects, eq(tasks.projectId, projects.id))
    .leftJoin(sessions, eq(sessions.taskId, tasks.id))
    .where(whereClause)
    .groupBy(tasks.id, projects.name, projects.color)
    .orderBy(asc(tasks.displayOrder), desc(tasks.createdAt));

  return c.json(taskList);
});

// GET /api/tasks/:id - Single task with session stats
app.get('/:id', async (c) => {
  const id = c.req.param('id');

  const result = await db
    .select({
      id: tasks.id,
      projectId: tasks.projectId,
      title: tasks.title,
      description: tasks.description,
      status: tasks.status,
      priority: tasks.priority,
      dueDate: tasks.dueDate,
      estimatedMin: tasks.estimatedMin,
      displayOrder: tasks.displayOrder,
      createdAt: tasks.createdAt,
      updatedAt: tasks.updatedAt,
      projectName: projects.name,
      projectColor: projects.color,
      totalMinutes: sql<number>`cast(coalesce(sum(${sessions.duration}), 0) as integer)`,
      sessionCount: sql<number>`cast(count(distinct ${sessions.id}) as integer)`,
    })
    .from(tasks)
    .leftJoin(projects, eq(tasks.projectId, projects.id))
    .leftJoin(sessions, eq(sessions.taskId, tasks.id))
    .where(eq(tasks.id, id))
    .groupBy(tasks.id, projects.name, projects.color);

  if (result.length === 0) {
    return c.json({ error: 'Task not found', status: 404 }, 404);
  }

  return c.json(result[0]);
});

// PUT /api/tasks/:id - Update task
app.put('/:id', async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json();
  const parsed = updateTaskSchema.safeParse(body);

  if (!parsed.success) {
    return c.json({ error: parsed.error.issues[0].message, status: 400 }, 400);
  }

  const [existing] = await db
    .select({ id: tasks.id })
    .from(tasks)
    .where(eq(tasks.id, id));

  if (!existing) {
    return c.json({ error: 'Task not found', status: 404 }, 404);
  }

  const updateData: Record<string, unknown> = {
    ...parsed.data,
    updatedAt: new Date(),
  };

  // Convert dueDate string to Date if provided
  if (parsed.data.dueDate !== undefined) {
    updateData.dueDate = parsed.data.dueDate ? new Date(parsed.data.dueDate) : null;
  }

  const [updated] = await db
    .update(tasks)
    .set(updateData)
    .where(eq(tasks.id, id))
    .returning();

  return c.json(updated);
});

// DELETE /api/tasks/:id - Delete task
app.delete('/:id', async (c) => {
  const id = c.req.param('id');

  const [existing] = await db
    .select({ id: tasks.id })
    .from(tasks)
    .where(eq(tasks.id, id));

  if (!existing) {
    return c.json({ error: 'Task not found', status: 404 }, 404);
  }

  await db.delete(tasks).where(eq(tasks.id, id));

  return c.json({ message: 'Task deleted successfully' });
});

// GET /api/tasks/:id/sessions - Sessions for a task
app.get('/:id/sessions', async (c) => {
  const taskId = c.req.param('id');

  // Verify task exists
  const [task] = await db
    .select({ id: tasks.id })
    .from(tasks)
    .where(eq(tasks.id, taskId));

  if (!task) {
    return c.json({ error: 'Task not found', status: 404 }, 404);
  }

  const sessionList = await db
    .select()
    .from(sessions)
    .where(eq(sessions.taskId, taskId))
    .orderBy(desc(sessions.startedAt));

  return c.json(sessionList);
});

export default app;
