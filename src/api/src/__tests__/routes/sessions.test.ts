import { describe, it, expect, beforeEach, mock } from 'bun:test';
import { Hono } from 'hono';
import {
  testTask,
  testSession,
  testSession2,
  nonExistentId,
  validCreateSession,
} from '../helpers/test-utils';

// ---------------------------------------------------------------------------
// Mock database layer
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

const { default: sessionRoutes } = await import('../../routes/sessions');

function buildApp() {
  const app = new Hono();
  app.route('/api/sessions', sessionRoutes);
  return app;
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe('POST /api/sessions', () => {
  let app: ReturnType<typeof buildApp>;

  beforeEach(() => {
    app = buildApp();
  });

  it('creates session and returns 201', async () => {
    queryResult = [{ id: testTask.id }]; // task existence check
    queryResult = [testSession]; // insert returning

    const res = await app.request('/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(validCreateSession),
    });

    expect(res.status).toBe(201);
    const body = await res.json();
    expect(body.type).toBe(testSession.type);
  });

  it('returns 400 when taskId is missing', async () => {
    const res = await app.request('/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'pomodoro',
        duration: 25,
        startedAt: '2026-01-15T09:00:00+07:00',
      }),
    });

    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toBeDefined();
  });

  it('returns 400 when type is invalid', async () => {
    const res = await app.request('/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        taskId: testTask.id,
        type: 'invalid_type',
        duration: 25,
        startedAt: '2026-01-15T09:00:00+07:00',
      }),
    });

    expect(res.status).toBe(400);
  });

  it('returns 400 when duration is 0', async () => {
    const res = await app.request('/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        taskId: testTask.id,
        type: 'work',
        duration: 0,
        startedAt: '2026-01-15T09:00:00+07:00',
      }),
    });

    expect(res.status).toBe(400);
  });

  it('returns 400 when duration exceeds 1440 minutes', async () => {
    const res = await app.request('/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        taskId: testTask.id,
        type: 'work',
        duration: 1441,
        startedAt: '2026-01-15T09:00:00+07:00',
      }),
    });

    expect(res.status).toBe(400);
  });

  it('returns 404 when task does not exist', async () => {
    queryResult = []; // task not found

    const res = await app.request('/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...validCreateSession,
        taskId: nonExistentId,
      }),
    });

    expect(res.status).toBe(404);
    const body = await res.json();
    expect(body.error).toBe('Task not found');
  });

  it('returns 400 when startedAt is not a valid datetime', async () => {
    const res = await app.request('/api/sessions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        taskId: testTask.id,
        type: 'work',
        duration: 25,
        startedAt: 'not-a-date',
      }),
    });

    expect(res.status).toBe(400);
  });
});

describe('GET /api/sessions/recent', () => {
  let app: ReturnType<typeof buildApp>;

  beforeEach(() => {
    app = buildApp();
  });

  it('returns 200 with recent sessions', async () => {
    queryResult = [
      { ...testSession, taskTitle: 'Read TS docs', taskStatus: 'todo' },
      { ...testSession2, taskTitle: 'Read TS docs', taskStatus: 'todo' },
    ];

    const res = await app.request('/api/sessions/recent');
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBe(2);
  });

  it('returns 200 with empty array when no recent sessions', async () => {
    queryResult = [];

    const res = await app.request('/api/sessions/recent');
    expect(res.status).toBe(200);

    const body = await res.json();
    expect(body.length).toBe(0);
  });
});
