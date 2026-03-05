import { describe, it, expect, beforeEach, mock } from 'bun:test';
import { Hono } from 'hono';
import {
  testProject,
  testProject2,
  testProjectWithStats,
  testTask,
  testTask2,
  doneTask,
  testTaskWithStats,
  nonExistentId,
  validCreateProject,
  validCreateTask,
} from '../helpers/test-utils';

// ---------------------------------------------------------------------------
// Mock database layer
// ---------------------------------------------------------------------------
// We build a chainable mock that mirrors the Drizzle query-builder interface
// used in the route handlers. Each builder method returns `mockChain` so calls
// like `db.select(...).from(...).where(...)` resolve to the configured result.

let queryResult: unknown[] = [];

const mockChain: Record<string, unknown> = {
  from: mock(() => mockChain),
  where: mock(() => mockChain),
  leftJoin: mock(() => mockChain),
  innerJoin: mock(() => mockChain),
  groupBy: mock(() => mockChain),
  orderBy: mock(() => mockChain),
  values: mock(() => mockChain),
  set: mock(() => mockChain),
  returning: mock(() => queryResult),
  then: mock((resolve: (v: unknown) => void) => resolve(queryResult)),
  // Make the chain itself thenable (awaitable) so that `await db.select(...)...` works
  [Symbol.toStringTag]: 'Promise',
};

// Override `then` dynamically so each await resolves with the *current* queryResult
Object.defineProperty(mockChain, 'then', {
  get() {
    const captured = queryResult;
    return (resolve: (v: unknown) => void, _reject?: (e: unknown) => void) => resolve(captured);
  },
});

const mockDb = {
  select: mock(() => mockChain),
  insert: mock(() => mockChain),
  update: mock(() => mockChain),
  delete: mock(() => mockChain),
};

// Intercept the db module so route files receive our mock
mock.module('../../db', () => ({ db: mockDb }));

// Import routes *after* mocking so they pick up the mocked db
const { default: projectRoutes } = await import('../../routes/projects');

// ---------------------------------------------------------------------------
// Build a test Hono app identical to the real one (subset)
// ---------------------------------------------------------------------------

function buildApp() {
  const app = new Hono();
  app.route('/api/projects', projectRoutes);
  return app;
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('GET /api/projects', () => {
  let app: ReturnType<typeof buildApp>;

  beforeEach(() => {
    app = buildApp();
  });

  it('returns 200 with an array of projects', async () => {
    queryResult = [testProjectWithStats];

    const res = await app.request('/api/projects');
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBe(1);
    expect(body[0].name).toBe(testProject.name);
  });

  it('returns 200 with empty array when no projects exist', async () => {
    queryResult = [];

    const res = await app.request('/api/projects');
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBe(0);
  });
});

describe('POST /api/projects', () => {
  let app: ReturnType<typeof buildApp>;

  beforeEach(() => {
    app = buildApp();
  });

  it('creates a project and returns 201', async () => {
    queryResult = [{ ...testProject, ...validCreateProject }];

    const res = await app.request('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validCreateProject),
    });

    expect(res.status).toBe(201);
    const body = await res.json();
    expect(body.name).toBe(validCreateProject.name);
  });

  it('returns 400 when name is missing', async () => {
    const res = await app.request('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ color: '#FF0000' }),
    });

    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toBeDefined();
  });

  it('returns 400 when name is empty string', async () => {
    const res = await app.request('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: '' }),
    });

    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toBeDefined();
  });

  it('returns 400 when color is invalid hex', async () => {
    const res = await app.request('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Test', color: 'red' }),
    });

    expect(res.status).toBe(400);
  });
});

describe('GET /api/projects/:id', () => {
  let app: ReturnType<typeof buildApp>;

  beforeEach(() => {
    app = buildApp();
  });

  it('returns 200 with project data', async () => {
    queryResult = [testProjectWithStats];

    const res = await app.request(`/api/projects/${testProject.id}`);
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(body.name).toBe(testProject.name);
    expect(body.taskCount).toBe(3);
  });

  it('returns 404 for nonexistent project', async () => {
    queryResult = [];

    const res = await app.request(`/api/projects/${nonExistentId}`);
    expect(res.status).toBe(404);

    const body = await res.json();
    expect(body.error).toBe('Project not found');
  });
});

describe('PUT /api/projects/:id', () => {
  let app: ReturnType<typeof buildApp>;

  beforeEach(() => {
    app = buildApp();
  });

  it('updates project and returns 200', async () => {
    // First call: existence check; second call: update returning
    const updatedProject = { ...testProject, name: 'Updated Name' };
    queryResult = [{ id: testProject.id }]; // existence check
    // After the existence check the route does an update().set().where().returning()
    // which will also resolve with queryResult. We set it to the updated project.
    // Because mock chain is shared, we rely on the last queryResult set.
    // For this simple mock, both resolves use the same queryResult. We accept that
    // the existence check returns the updated result shape — the route only checks length.
    queryResult = [updatedProject];

    const res = await app.request(`/api/projects/${testProject.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Updated Name' }),
    });

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.name).toBe('Updated Name');
  });

  it('returns 404 when project does not exist', async () => {
    queryResult = [];

    const res = await app.request(`/api/projects/${nonExistentId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'Nope' }),
    });

    expect(res.status).toBe(404);
  });

  it('returns 400 when name is empty string', async () => {
    const res = await app.request(`/api/projects/${testProject.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: '' }),
    });

    expect(res.status).toBe(400);
  });
});

describe('DELETE /api/projects/:id', () => {
  let app: ReturnType<typeof buildApp>;

  beforeEach(() => {
    app = buildApp();
  });

  it('soft-deletes project and returns 200', async () => {
    const archivedVersion = { ...testProject, isArchived: true };
    queryResult = [archivedVersion];

    const res = await app.request(`/api/projects/${testProject.id}`, {
      method: 'DELETE',
    });

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.isArchived).toBe(true);
  });

  it('returns 404 when project does not exist', async () => {
    queryResult = [];

    const res = await app.request(`/api/projects/${nonExistentId}`, {
      method: 'DELETE',
    });

    expect(res.status).toBe(404);
  });
});

describe('GET /api/projects/:id/tasks', () => {
  let app: ReturnType<typeof buildApp>;

  beforeEach(() => {
    app = buildApp();
  });

  it('returns tasks array for a project', async () => {
    queryResult = [testTaskWithStats];

    const res = await app.request(`/api/projects/${testProject.id}/tasks`);
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
  });

  it('returns 404 when project does not exist', async () => {
    queryResult = [];

    const res = await app.request(`/api/projects/${nonExistentId}/tasks`);
    expect(res.status).toBe(404);
  });
});

describe('POST /api/projects/:id/tasks', () => {
  let app: ReturnType<typeof buildApp>;

  beforeEach(() => {
    app = buildApp();
  });

  it('creates task and returns 201', async () => {
    queryResult = [{ id: testProject.id }]; // project existence check resolves first
    // The insert chain also resolves with queryResult — set to the created task.
    queryResult = [{ ...testTask, ...validCreateTask }];

    const res = await app.request(`/api/projects/${testProject.id}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validCreateTask),
    });

    expect(res.status).toBe(201);
    const body = await res.json();
    expect(body.title).toBe(validCreateTask.title);
  });

  it('returns 400 when title is missing', async () => {
    queryResult = [{ id: testProject.id }];

    const res = await app.request(`/api/projects/${testProject.id}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ description: 'no title' }),
    });

    expect(res.status).toBe(400);
  });
});
