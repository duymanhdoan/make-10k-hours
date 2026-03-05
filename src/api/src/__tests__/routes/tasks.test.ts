import { describe, it, expect, beforeEach, mock } from 'bun:test';
import { Hono } from 'hono';
import {
  testTask,
  testTask2,
  doneTask,
  testTaskWithStats,
  nonExistentId,
  validCreateTask,
} from '../helpers/test-utils';

// ---------------------------------------------------------------------------
// Mock database layer (same pattern as projects.test.ts)
// ---------------------------------------------------------------------------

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
  [Symbol.toStringTag]: 'Promise',
};

Object.defineProperty(mockChain, 'then', {
  get() {
    const captured = queryResult;
    return (resolve: (v: unknown) => void) => resolve(captured);
  },
});

const mockDb = {
  select: mock(() => mockChain),
  insert: mock(() => mockChain),
  update: mock(() => mockChain),
  delete: mock(() => mockChain),
};

mock.module('../../db', () => ({ db: mockDb }));

const { default: taskRoutes } = await import('../../routes/tasks');

function buildApp() {
  const app = new Hono();
  app.route('/api/tasks', taskRoutes);
  return app;
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('GET /api/tasks', () => {
  let app: ReturnType<typeof buildApp>;

  beforeEach(() => {
    app = buildApp();
  });

  it('returns 200 with all tasks', async () => {
    queryResult = [
      { ...testTaskWithStats, projectName: 'Learn TypeScript', projectColor: '#3B82F6' },
    ];

    const res = await app.request('/api/tasks');
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThanOrEqual(1);
  });

  it('returns 200 with empty array when no tasks', async () => {
    queryResult = [];

    const res = await app.request('/api/tasks');
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(body.length).toBe(0);
  });

  it('supports status filter query param', async () => {
    queryResult = [{ ...testTask, status: 'todo', projectName: 'P', projectColor: '#000' }];

    const res = await app.request('/api/tasks?status=todo');
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
  });

  it('supports search query param', async () => {
    queryResult = [{ ...testTask, projectName: 'P', projectColor: '#000' }];

    const res = await app.request('/api/tasks?search=docs');
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
  });
});

describe('GET /api/tasks/:id', () => {
  let app: ReturnType<typeof buildApp>;

  beforeEach(() => {
    app = buildApp();
  });

  it('returns 200 with task data', async () => {
    queryResult = [{ ...testTaskWithStats, projectName: 'P', projectColor: '#000' }];

    const res = await app.request(`/api/tasks/${testTask.id}`);
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(body.title).toBe(testTask.title);
  });

  it('returns 404 for nonexistent task', async () => {
    queryResult = [];

    const res = await app.request(`/api/tasks/${nonExistentId}`);
    expect(res.status).toBe(404);

    const body = await res.json();
    expect(body.error).toBe('Task not found');
  });
});

describe('PUT /api/tasks/:id', () => {
  let app: ReturnType<typeof buildApp>;

  beforeEach(() => {
    app = buildApp();
  });

  it('updates task status and returns 200', async () => {
    const updatedTask = { ...testTask, status: 'doing' };
    queryResult = [updatedTask];

    const res = await app.request(`/api/tasks/${testTask.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'doing' }),
    });

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.status).toBe('doing');
  });

  it('returns 404 when task does not exist', async () => {
    queryResult = [];

    const res = await app.request(`/api/tasks/${nonExistentId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'doing' }),
    });

    expect(res.status).toBe(404);
  });

  it('returns 400 when status value is invalid', async () => {
    const res = await app.request(`/api/tasks/${testTask.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'invalid' }),
    });

    expect(res.status).toBe(400);
  });

  it('returns 400 when title is empty string', async () => {
    const res = await app.request(`/api/tasks/${testTask.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: '' }),
    });

    expect(res.status).toBe(400);
  });
});

describe('DELETE /api/tasks/:id', () => {
  let app: ReturnType<typeof buildApp>;

  beforeEach(() => {
    app = buildApp();
  });

  it('deletes task and returns 200', async () => {
    queryResult = [{ id: testTask.id }];

    const res = await app.request(`/api/tasks/${testTask.id}`, {
      method: 'DELETE',
    });

    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.message).toBe('Task deleted successfully');
  });

  it('returns 404 when task does not exist', async () => {
    queryResult = [];

    const res = await app.request(`/api/tasks/${nonExistentId}`, {
      method: 'DELETE',
    });

    expect(res.status).toBe(404);
  });
});

describe('GET /api/tasks/:id/sessions', () => {
  let app: ReturnType<typeof buildApp>;

  beforeEach(() => {
    app = buildApp();
  });

  it('returns sessions array for a task', async () => {
    queryResult = [{ id: testTask.id }]; // task existence check + session list
    // Mock resolves to the same queryResult for both calls.
    // The second await (session list) also gets this result — acceptable for mock tests.

    const res = await app.request(`/api/tasks/${testTask.id}/sessions`);
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
  });

  it('returns 404 when task does not exist', async () => {
    queryResult = [];

    const res = await app.request(`/api/tasks/${nonExistentId}/sessions`);
    expect(res.status).toBe(404);

    const body = await res.json();
    expect(body.error).toBe('Task not found');
  });
});
