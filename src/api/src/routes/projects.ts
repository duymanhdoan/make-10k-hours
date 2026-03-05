import { Hono } from 'hono';
import { db } from '../db';
import { projects, tasks, sessions } from '../db/schema';
import { eq, and, sql, like, desc, asc } from 'drizzle-orm';
import { createProjectSchema, updateProjectSchema } from '../validators/project';
import { createTaskSchema } from '../validators/task';

const app = new Hono();

// GET /api/projects - List all non-archived projects with task count + total hours
app.get('/', async (c) => {
  const projectList = await db
    .select({
      id: projects.id,
      name: projects.name,
      color: projects.color,
      description: projects.description,
      isArchived: projects.isArchived,
      createdAt: projects.createdAt,
      updatedAt: projects.updatedAt,
      taskCount: sql<number>`cast(count(distinct ${tasks.id}) as integer)`,
      completedTaskCount: sql<number>`cast(count(distinct case when ${tasks.status} = 'done' then ${tasks.id} end) as integer)`,
      totalMinutes: sql<number>`cast(coalesce(sum(${sessions.duration}), 0) as integer)`,
    })
    .from(projects)
    .leftJoin(tasks, eq(tasks.projectId, projects.id))
    .leftJoin(sessions, eq(sessions.taskId, tasks.id))
    .where(eq(projects.isArchived, false))
    .groupBy(projects.id)
    .orderBy(projects.createdAt);

  return c.json(projectList);
});

// POST /api/projects - Create project
app.post('/', async (c) => {
  const body = await c.req.json();
  const parsed = createProjectSchema.safeParse(body);

  if (!parsed.success) {
    return c.json({ error: parsed.error.issues[0].message, status: 400 }, 400);
  }

  const [project] = await db
    .insert(projects)
    .values({
      name: parsed.data.name,
      color: parsed.data.color,
      description: parsed.data.description,
    })
    .returning();

  return c.json(project, 201);
});

// GET /api/projects/:id - Get single project with stats
app.get('/:id', async (c) => {
  const id = c.req.param('id');

  const result = await db
    .select({
      id: projects.id,
      name: projects.name,
      color: projects.color,
      description: projects.description,
      isArchived: projects.isArchived,
      createdAt: projects.createdAt,
      updatedAt: projects.updatedAt,
      taskCount: sql<number>`cast(count(distinct ${tasks.id}) as integer)`,
      completedTaskCount: sql<number>`cast(count(distinct case when ${tasks.status} = 'done' then ${tasks.id} end) as integer)`,
      totalMinutes: sql<number>`cast(coalesce(sum(${sessions.duration}), 0) as integer)`,
    })
    .from(projects)
    .leftJoin(tasks, eq(tasks.projectId, projects.id))
    .leftJoin(sessions, eq(sessions.taskId, tasks.id))
    .where(eq(projects.id, id))
    .groupBy(projects.id);

  if (result.length === 0) {
    return c.json({ error: 'Project not found', status: 404 }, 404);
  }

  return c.json(result[0]);
});

// PUT /api/projects/:id - Update project
app.put('/:id', async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json();
  const parsed = updateProjectSchema.safeParse(body);

  if (!parsed.success) {
    return c.json({ error: parsed.error.issues[0].message, status: 400 }, 400);
  }

  const [existing] = await db
    .select({ id: projects.id })
    .from(projects)
    .where(eq(projects.id, id));

  if (!existing) {
    return c.json({ error: 'Project not found', status: 404 }, 404);
  }

  const [updated] = await db
    .update(projects)
    .set({
      ...parsed.data,
      updatedAt: new Date(),
    })
    .where(eq(projects.id, id))
    .returning();

  return c.json(updated);
});

// DELETE /api/projects/:id - Soft delete (set isArchived=true)
app.delete('/:id', async (c) => {
  const id = c.req.param('id');

  const [existing] = await db
    .select({ id: projects.id })
    .from(projects)
    .where(eq(projects.id, id));

  if (!existing) {
    return c.json({ error: 'Project not found', status: 404 }, 404);
  }

  const [archived] = await db
    .update(projects)
    .set({ isArchived: true, updatedAt: new Date() })
    .where(eq(projects.id, id))
    .returning();

  return c.json(archived);
});

// GET /api/projects/:id/stats - Project stats
app.get('/:id/stats', async (c) => {
  const id = c.req.param('id');

  const [project] = await db
    .select({ id: projects.id, name: projects.name })
    .from(projects)
    .where(eq(projects.id, id));

  if (!project) {
    return c.json({ error: 'Project not found', status: 404 }, 404);
  }

  const [taskStats] = await db
    .select({
      totalTasks: sql<number>`cast(count(*) as integer)`,
      doneTasks: sql<number>`cast(count(case when ${tasks.status} = 'done' then 1 end) as integer)`,
      todoTasks: sql<number>`cast(count(case when ${tasks.status} = 'todo' then 1 end) as integer)`,
      doingTasks: sql<number>`cast(count(case when ${tasks.status} = 'doing' then 1 end) as integer)`,
    })
    .from(tasks)
    .where(eq(tasks.projectId, id));

  const [sessionStats] = await db
    .select({
      totalSessions: sql<number>`cast(count(*) as integer)`,
      totalMinutes: sql<number>`cast(coalesce(sum(${sessions.duration}), 0) as integer)`,
      completedSessions: sql<number>`cast(count(case when ${sessions.completed} = true then 1 end) as integer)`,
    })
    .from(sessions)
    .innerJoin(tasks, eq(sessions.taskId, tasks.id))
    .where(eq(tasks.projectId, id));

  return c.json({
    projectId: id,
    projectName: project.name,
    tasks: taskStats,
    sessions: sessionStats,
    totalHours: parseFloat((sessionStats.totalMinutes / 60).toFixed(2)),
  });
});

// GET /api/projects/:id/tasks - List tasks in project (support ?status=todo&search=keyword)
app.get('/:id/tasks', async (c) => {
  const projectId = c.req.param('id');
  const status = c.req.query('status');
  const search = c.req.query('search');

  // Verify project exists
  const [project] = await db
    .select({ id: projects.id })
    .from(projects)
    .where(eq(projects.id, projectId));

  if (!project) {
    return c.json({ error: 'Project not found', status: 404 }, 404);
  }

  const conditions = [eq(tasks.projectId, projectId)];

  if (status) {
    conditions.push(eq(tasks.status, status));
  }
  if (search) {
    conditions.push(like(tasks.title, `%${search}%`));
  }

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
      totalMinutes: sql<number>`cast(coalesce(sum(${sessions.duration}), 0) as integer)`,
      sessionCount: sql<number>`cast(count(distinct ${sessions.id}) as integer)`,
    })
    .from(tasks)
    .leftJoin(sessions, eq(sessions.taskId, tasks.id))
    .where(and(...conditions))
    .groupBy(tasks.id)
    .orderBy(asc(tasks.displayOrder), desc(tasks.createdAt));

  return c.json(taskList);
});

// POST /api/projects/:id/tasks - Create task in project
app.post('/:id/tasks', async (c) => {
  const projectId = c.req.param('id');

  // Verify project exists
  const [project] = await db
    .select({ id: projects.id })
    .from(projects)
    .where(eq(projects.id, projectId));

  if (!project) {
    return c.json({ error: 'Project not found', status: 404 }, 404);
  }

  const body = await c.req.json();
  const parsed = createTaskSchema.safeParse(body);

  if (!parsed.success) {
    return c.json({ error: parsed.error.issues[0].message, status: 400 }, 400);
  }

  const [task] = await db
    .insert(tasks)
    .values({
      projectId,
      title: parsed.data.title,
      description: parsed.data.description,
      status: parsed.data.status ?? 'todo',
      priority: parsed.data.priority ?? 'medium',
      dueDate: parsed.data.dueDate ? new Date(parsed.data.dueDate) : null,
      estimatedMin: parsed.data.estimatedMin ?? null,
      displayOrder: parsed.data.displayOrder ?? 0,
    })
    .returning();

  return c.json(task, 201);
});

export default app;
