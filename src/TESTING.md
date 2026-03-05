# Testing Guide - Make10000 Hours

> **Version:** 1.0 | **Date:** 2026-03-05 | **Author:** Wind Agent | **Status:** Draft

---

## Quick Start

```bash
# Run all tests
cd src/
npm run test:all

# Run API tests only
cd src/api/
bun test

# Run frontend tests only
cd src/frontend/
npx vitest run

# Run frontend tests in watch mode
cd src/frontend/
npx vitest
```

---

## Test Structure

```
src/
├── api/src/__tests__/
│   ├── helpers/
│   │   └── test-utils.ts           # Fixtures, mock DB, shared helpers
│   ├── routes/
│   │   ├── projects.test.ts        # Project route handler tests
│   │   ├── tasks.test.ts           # Task route handler tests
│   │   └── sessions.test.ts        # Session route handler tests
│   └── validators/
│       ├── project.test.ts         # Project Zod schema tests
│       ├── task.test.ts            # Task Zod schema tests
│       └── session.test.ts         # Session Zod schema tests
└── frontend/src/__tests__/
    ├── setup.ts                    # Vitest setup (jest-dom matchers)
    ├── utils.test.ts               # Utility function tests
    └── api.test.ts                 # API client tests (fetch mock)
```

---

## Backend Tests (Bun Test Runner)

### Test Runner

The API uses **Bun's built-in test runner**. No extra dependencies needed.

```typescript
import { describe, it, expect, beforeEach, mock } from 'bun:test';
```

### Mocking Strategy

Since route handlers are tightly coupled with Drizzle ORM's `db` object, we mock the entire database layer at the module level using `mock.module()`:

```typescript
// Create a chainable mock that mimics Drizzle's query builder
let queryResult: unknown[] = [];
const mockChain = {
  from: mock(() => mockChain),
  where: mock(() => mockChain),
  // ... etc
};

// Override the db module before importing routes
mock.module('../../db', () => ({ db: mockDb }));
const { default: routes } = await import('../../routes/projects');
```

**Key pattern:** Set `queryResult` before each test to control what the mock database returns. The chainable mock resolves with whatever `queryResult` holds when awaited.

### Route Testing Pattern

Routes are tested at the HTTP level using Hono's `app.request()` method:

```typescript
const app = new Hono();
app.route('/api/projects', projectRoutes);

const res = await app.request('/api/projects', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'Test' }),
});

expect(res.status).toBe(201);
```

### Validator Testing Pattern

Validators are pure Zod schemas, tested directly without mocking:

```typescript
const result = createProjectSchema.safeParse({ name: '' });
expect(result.success).toBe(false);
```

---

## Frontend Tests (Vitest)

### Test Runner

The frontend uses **Vitest** with jsdom environment, `@testing-library/react`, and `@testing-library/jest-dom`.

Configuration is in `frontend/vitest.config.ts`.

### Mocking Strategy

- Use `vi.fn()` / `vi.mock()` for mocking modules
- Use `vi.stubGlobal('fetch', mockFetch)` for fetch mocking
- Clean up with `vi.restoreAllMocks()` in `afterEach`

```typescript
import { vi, beforeEach, afterEach } from 'vitest';

const mockFetch = vi.fn();
beforeEach(() => vi.stubGlobal('fetch', mockFetch));
afterEach(() => vi.restoreAllMocks());
```

---

## Adding New Tests

### Adding a new API route test

1. Create `src/api/src/__tests__/routes/<name>.test.ts`
2. Copy the mock DB setup pattern from an existing route test
3. Import routes after `mock.module()` call
4. Build a test Hono app and use `app.request()` to test endpoints

### Adding a new validator test

1. Create `src/api/src/__tests__/validators/<name>.test.ts`
2. Import the Zod schema directly
3. Use `schema.safeParse()` to test valid and invalid inputs

### Adding a new frontend test

1. Create `src/frontend/src/__tests__/<name>.test.ts`
2. Import from `vitest`
3. For component tests, use `@testing-library/react` render + screen queries

---

## Fixtures

Shared test fixtures are defined in `api/src/__tests__/helpers/test-utils.ts`:

| Fixture | Description |
|---------|-------------|
| `testProject` | Standard project with all fields |
| `testProject2` | Second project for list tests |
| `archivedProject` | Archived project (isArchived=true) |
| `testTask` | Standard task (status=todo, priority=high) |
| `testTask2` | Second task (status=doing) |
| `doneTask` | Completed task (status=done) |
| `testSession` | Pomodoro session (25 min, completed) |
| `testSession2` | Work session (45 min) |
| `breakSession` | Break session (5 min) |
| `nonExistentId` | UUID that does not exist in test data |
| `validCreateProject` | Valid POST body for project creation |
| `validCreateTask` | Valid POST body for task creation |
| `validCreateSession` | Valid POST body for session creation |

---

## Conventions

- Test file names: `<module>.test.ts`
- Descriptive test names that state expected behavior
- Group tests with `describe()` blocks per endpoint or feature
- Use `beforeEach()` to reset state between tests
- Mock external dependencies (database, fetch, third-party APIs)
- Test both happy paths and error cases
- Test edge cases: empty strings, wrong types, boundary values, missing fields
