/**
 * Test utilities for Make10000 Hours API
 * Provides fixtures, mock database, and test client helpers.
 */

// --- Fixture Data ---

export const testProject = {
  id: '11111111-1111-1111-1111-111111111111',
  name: 'Learn TypeScript',
  color: '#3B82F6',
  description: 'Master TypeScript fundamentals',
  isArchived: false,
  createdAt: new Date('2026-01-01T00:00:00Z'),
  updatedAt: new Date('2026-01-01T00:00:00Z'),
};

export const testProject2 = {
  id: '22222222-2222-2222-2222-222222222222',
  name: 'Build Side Project',
  color: '#10B981',
  description: 'Work on personal SaaS',
  isArchived: false,
  createdAt: new Date('2026-01-02T00:00:00Z'),
  updatedAt: new Date('2026-01-02T00:00:00Z'),
};

export const archivedProject = {
  id: '33333333-3333-3333-3333-333333333333',
  name: 'Old Project',
  color: '#EF4444',
  description: 'Archived project',
  isArchived: true,
  createdAt: new Date('2025-06-01T00:00:00Z'),
  updatedAt: new Date('2025-12-01T00:00:00Z'),
};

export const testTask = {
  id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
  projectId: testProject.id,
  title: 'Read TS docs',
  description: 'Read through the official TypeScript handbook',
  status: 'todo',
  priority: 'high',
  dueDate: new Date('2026-02-01T00:00:00Z'),
  estimatedMin: 120,
  displayOrder: 0,
  createdAt: new Date('2026-01-05T00:00:00Z'),
  updatedAt: new Date('2026-01-05T00:00:00Z'),
};

export const testTask2 = {
  id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
  projectId: testProject.id,
  title: 'Practice generics',
  description: 'Complete generics exercises',
  status: 'doing',
  priority: 'medium',
  dueDate: null,
  estimatedMin: 60,
  displayOrder: 1,
  createdAt: new Date('2026-01-06T00:00:00Z'),
  updatedAt: new Date('2026-01-06T00:00:00Z'),
};

export const doneTask = {
  id: 'cccccccc-cccc-cccc-cccc-cccccccccccc',
  projectId: testProject.id,
  title: 'Install TypeScript',
  description: 'Set up TypeScript in the project',
  status: 'done',
  priority: 'low',
  dueDate: null,
  estimatedMin: 15,
  displayOrder: 2,
  createdAt: new Date('2026-01-03T00:00:00Z'),
  updatedAt: new Date('2026-01-04T00:00:00Z'),
};

export const testSession = {
  id: 'dddddddd-dddd-dddd-dddd-dddddddddddd',
  taskId: testTask.id,
  type: 'pomodoro',
  duration: 25,
  startedAt: new Date('2026-01-10T09:00:00Z'),
  endedAt: new Date('2026-01-10T09:25:00Z'),
  completed: true,
  notes: 'Good focus session',
  createdAt: new Date('2026-01-10T09:00:00Z'),
};

export const testSession2 = {
  id: 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
  taskId: testTask.id,
  type: 'work',
  duration: 45,
  startedAt: new Date('2026-01-10T10:00:00Z'),
  endedAt: new Date('2026-01-10T10:45:00Z'),
  completed: true,
  notes: null,
  createdAt: new Date('2026-01-10T10:00:00Z'),
};

export const breakSession = {
  id: 'ffffffff-ffff-ffff-ffff-ffffffffffff',
  taskId: testTask.id,
  type: 'break',
  duration: 5,
  startedAt: new Date('2026-01-10T09:25:00Z'),
  endedAt: new Date('2026-01-10T09:30:00Z'),
  completed: true,
  notes: null,
  createdAt: new Date('2026-01-10T09:25:00Z'),
};

// --- Project list item with aggregated stats (as returned by GET /api/projects) ---

export const testProjectWithStats = {
  ...testProject,
  taskCount: 3,
  completedTaskCount: 1,
  totalMinutes: 75,
};

// --- Task list item with session stats (as returned by task list endpoints) ---

export const testTaskWithStats = {
  ...testTask,
  totalMinutes: 70,
  sessionCount: 2,
};

// --- Non-existent IDs for 404 tests ---

export const nonExistentId = '99999999-9999-9999-9999-999999999999';

// --- Valid input payloads ---

export const validCreateProject = {
  name: 'New Project',
  color: '#8B5CF6',
  description: 'A brand new project',
};

export const validCreateTask = {
  title: 'New Task',
  description: 'A brand new task',
  status: 'todo',
  priority: 'medium',
};

export const validCreateSession = {
  taskId: testTask.id,
  type: 'pomodoro',
  duration: 25,
  startedAt: '2026-01-15T09:00:00+07:00',
  completed: true,
};

// --- Invalid input payloads ---

export const invalidCreateProject = {
  // missing name
  color: 'not-a-hex',
};

export const invalidCreateTask = {
  // missing title
  status: 'invalid-status',
};

export const invalidCreateSession = {
  // missing taskId, type, duration, startedAt
  notes: 'incomplete session',
};
