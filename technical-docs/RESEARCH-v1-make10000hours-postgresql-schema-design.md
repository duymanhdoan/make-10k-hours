# RESEARCH-v1-make10000hours-postgresql-schema-design

> **Version:** 1.0 | **Date:** 2026-03-05 | **Author:** Wind Agent | **Status:** Complete

**Research Target:** PostgreSQL schema design best practices for REST API (Hono.js) + Frontend (Next.js) with Drizzle ORM
**Mode:** Research & Recommendations
**Level:** L4-Evaluate
**Context:** TECHSTACK-v1-make10000hours-vibe-coding-mvp.md, BRD/4.technical-requirement.md

---

## Key Findings

| # | Finding | Detail | Confidence |
|---|---------|--------|------------|
| 1 | **UUIDv7 over UUIDv4 for primary keys** | Sortable, time-embedded, index-friendly; solves UUIDv4's B-tree fragmentation problem | HIGH |
| 2 | **snake_case in PostgreSQL, camelCase in TypeScript** | Drizzle maps between them; DB conventions stay idiomatic for both layers | HIGH |
| 3 | **Soft delete via `deleted_at` timestamp (not boolean)** | Nullable timestamp is more informative than boolean; enables "deleted 30 days ago" cleanup | HIGH |
| 4 | **Add `user_id` column from Day 1, default to a single-user constant** | Zero-cost migration path from no-auth MVP to multi-user production | HIGH |
| 5 | **Composite indexes on (user_id, ...) for every query pattern** | Multi-tenant queries always filter by user first; composite index avoids sequential scan | HIGH |
| 6 | **Store all timestamps in UTC with `timestamptz`** | PostgreSQL `timestamptz` stores UTC internally; convert to user timezone only at display layer | HIGH |

---

## Table of Contents

1. [API-First Schema Design Patterns](#1-api-first-schema-design-patterns)
2. [Scalable Schema Design](#2-scalable-schema-design)
3. [Drizzle ORM Best Practices](#3-drizzle-orm-best-practices)
4. [Multi-Table Relationship Patterns](#4-multi-table-relationship-patterns)
5. [MVP-to-Production Migration Strategy](#5-mvp-to-production-migration-strategy)
6. [Productivity/Task Management App Schema Patterns](#6-productivitytask-management-app-schema-patterns)
7. [Recommended Schema for Make10000 Hours](#7-recommended-schema-for-make10000-hours)

---

## 1. API-First Schema Design Patterns

### 1.1 Core Principle: Tables Map to Resources, Not UI Screens

Design tables around REST resources, not frontend pages. Each table should correspond to a noun in your API.

```
+==============================================================================+
|                     API-FIRST SCHEMA MAPPING                                 |
+==============================================================================+

  REST Endpoint              PostgreSQL Table       JSON Response Shape
  ==============             ================       ===================

  GET /api/projects          projects               { id, name, color, ... }
  GET /api/tasks             tasks                  { id, title, status, ... }
  GET /api/sessions          sessions               { id, duration, type, ... }

  RULES:
  ======
  [1] One table = one REST resource (noun)
  [2] Table columns = JSON response fields (1:1 where possible)
  [3] Foreign keys = nested resources or query params
  [4] Computed fields = NOT stored in table (calculate in query or API)
  [5] Enums = text columns with CHECK constraints (not int codes)
```

### 1.2 Column-to-JSON Mapping Convention

| PostgreSQL Column | JSON Field | Drizzle Maps | Notes |
|-------------------|------------|-------------|-------|
| `id` (uuid) | `id` (string) | Automatic | UUIDs are strings in JSON |
| `created_at` (timestamptz) | `createdAt` (ISO string) | `{ mode: 'string' }` | Always ISO 8601 |
| `is_archived` (boolean) | `isArchived` (boolean) | Automatic | Direct mapping |
| `project_id` (uuid FK) | `projectId` (string) | Automatic | FK becomes string ref |
| `display_order` (integer) | `displayOrder` (number) | Automatic | |
| `status` (text) | `status` (string enum) | Application-level validation | Use Zod for runtime checks |

### 1.3 Response Shape Patterns

**Pattern: Flat responses for list endpoints, enriched for detail endpoints.**

```typescript
// GET /api/projects -> Flat list (fast, minimal joins)
{
  "data": [
    { "id": "...", "name": "Learn React", "color": "#3B82F6", "createdAt": "..." }
  ],
  "meta": { "total": 42, "page": 1, "pageSize": 20 }
}

// GET /api/projects/:id -> Enriched detail (with computed stats)
{
  "data": {
    "id": "...",
    "name": "Learn React",
    "color": "#3B82F6",
    "taskCount": 12,           // Computed: COUNT(tasks)
    "completedTaskCount": 5,   // Computed: COUNT(tasks WHERE done)
    "totalMinutes": 750,       // Computed: SUM(sessions.duration)
    "createdAt": "...",
    "updatedAt": "..."
  }
}
```

### 1.4 Pagination Convention

**Use cursor-based pagination for time-series data (sessions), offset for small collections (projects).**

| Data Type | Pagination | Why |
|-----------|-----------|-----|
| Projects (small, ~100 max) | Offset: `?page=1&pageSize=20` | Simple, predictable page numbers |
| Tasks (medium, ~1000 max) | Offset or cursor | Either works at this scale |
| Sessions (large, unbounded) | Cursor: `?cursor=<last_id>&limit=50` | Efficient for time-series, no skipping rows |

### 1.5 Filtering Convention

Design columns that support common filter patterns:

```
GET /api/tasks?status=doing&priority=high&projectId=uuid
GET /api/sessions?startDate=2026-03-01&endDate=2026-03-05&type=pomodoro
GET /api/projects?isArchived=false&search=react
```

Each filter param should correspond to an indexed column or part of a composite index.

---

## 2. Scalable Schema Design

### 2.1 UUID Selection: UUIDv7 (Recommended)

```
+==============================================================================+
|                     UUID COMPARISON FOR PRIMARY KEYS                         |
+==============================================================================+

  Type        Sortable?   Time-based?   B-tree Perf   Collision   Recommendation
  ========    =========   ===========   ===========   =========   ==============

  Serial      YES         NO            BEST          NONE        Not for distributed
  (autoincr)                            (sequential)              systems or REST APIs
                                                                  (exposes count)

  UUIDv4      NO          NO            POOR          Near-zero   Avoid for PK
  (random)                              (random I/O                (B-tree fragmentation)
                                         on insert)

  UUIDv7      YES         YES           GOOD          Near-zero   RECOMMENDED
  (time-sort)                           (sequential                (sortable, time-embedded,
                                         like serial)              no fragmentation)

  ULID        YES         YES           GOOD          Near-zero   Alternative to UUIDv7
  (Crockford)                           (sequential)              (string format, not native)

  nanoid      NO          NO            POOR          Configurable  Good for short URLs,
  (custom)                              (random)                    not for PKs
```

**Why UUIDv7 for Make10000 Hours:**

```
UUIDv7 format: 0192d4e0-7c4a-7f58-b9f0-1b2c3d4e5f6a
               ^^^^^^^^                ^
               timestamp (ms)          version 7

Benefits:
  [1] Monotonically increasing -> B-tree inserts are sequential (like serial)
  [2] Timestamp embedded -> created_at is "free" (derivable from ID)
  [3] No ID guessing -> secure for REST APIs (unlike serial 1, 2, 3...)
  [4] Globally unique -> safe for distributed systems, future sharding
  [5] Native PostgreSQL uuid type -> 16 bytes storage (compact)
```

**Drizzle ORM implementation:**

```typescript
// Option A: Use PostgreSQL gen_random_uuid() (generates UUIDv4)
id: uuid('id').primaryKey().defaultRandom(),

// Option B: Use UUIDv7 via application layer (RECOMMENDED)
import { uuidv7 } from 'uuidv7';  // npm install uuidv7

id: uuid('id').primaryKey().$defaultFn(() => uuidv7()),
```

### 2.2 Soft Delete Pattern

**Use nullable `deleted_at` timestamp, not boolean `is_deleted`.**

```
+==============================================================================+
|                     SOFT DELETE COMPARISON                                    |
+==============================================================================+

  Pattern A: Boolean (NOT recommended)
  =====================================
  is_deleted: boolean DEFAULT false

  Problems:
  - No information about WHEN deleted
  - Cannot implement "auto-purge after 30 days"
  - Extra column that's redundant with timestamp

  Pattern B: Nullable Timestamp (RECOMMENDED)
  =============================================
  deleted_at: timestamptz DEFAULT NULL

  Benefits:
  - NULL = not deleted, non-NULL = deleted
  - Know exactly WHEN it was deleted
  - Easy cleanup: DELETE WHERE deleted_at < NOW() - INTERVAL '30 days'
  - One column serves dual purpose (flag + timestamp)
```

**Implementation pattern:**

```typescript
// Schema
deletedAt: timestamp('deleted_at', { withTimezone: true }),

// Queries
// Active records:
db.select().from(projects).where(isNull(projects.deletedAt))

// Soft delete:
db.update(projects).set({ deletedAt: new Date() }).where(eq(projects.id, id))

// Restore:
db.update(projects).set({ deletedAt: null }).where(eq(projects.id, id))
```

### 2.3 Timestamp Conventions

| Column | PostgreSQL Type | Default | Purpose |
|--------|----------------|---------|---------|
| `created_at` | `timestamptz` | `NOW()` | Record creation time |
| `updated_at` | `timestamptz` | `NOW()` | Last modification time |
| `deleted_at` | `timestamptz` | `NULL` | Soft delete marker |
| `started_at` | `timestamptz` | Required | Session start (user action) |
| `ended_at` | `timestamptz` | `NULL` | Session end (nullable = in progress) |

**Critical: Use `timestamptz`, NOT `timestamp`.**

```
  timestamp (without timezone):
  - Stores: 2026-03-05 14:00:00
  - Problem: Ambiguous! Is this UTC? Local time? Which local?

  timestamptz (with timezone):
  - Stores: 2026-03-05 14:00:00+07
  - PostgreSQL internally converts to UTC
  - On read: converts to session/connection timezone
  - ALWAYS use this for any user-facing time
```

**Drizzle ORM timestamp pattern:**

```typescript
// CORRECT: withTimezone + mode string for ISO 8601 JSON output
createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
  .defaultNow()
  .notNull(),

// mode: 'string' -> returns "2026-03-05T07:00:00.000Z" (ISO string)
// mode: 'date'   -> returns JavaScript Date object
// For REST APIs, mode: 'string' is preferred (JSON-safe, no serialization needed)
```

### 2.4 Audit Columns (Standard Set)

Every table should include these columns:

```typescript
// Reusable audit columns pattern
const auditColumns = {
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
    .defaultNow()
    .notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'string' })
    .defaultNow()
    .notNull()
    .$onUpdate(() => new Date().toISOString()),
  deletedAt: timestamp('deleted_at', { withTimezone: true, mode: 'string' }),
};
```

### 2.5 Enum Columns: Text with CHECK vs PostgreSQL ENUM

```
+==============================================================================+
|                     ENUM STRATEGY COMPARISON                                 |
+==============================================================================+

  Approach             Pros                    Cons                 Verdict
  ========             ====                    ====                 =======

  pgEnum('status',     Type-safe at DB level   Hard to add values   Avoid for MVP
  ['todo','doing'])    Compact storage         Requires migration   (migration pain)
                                               for each new value

  text + CHECK         Easy to add values      Slightly more        RECOMMENDED
  constraint           No migration needed     storage (text vs     (flexible,
                       Works with Drizzle      int enum)            migration-safe)

  text (no check)      Maximum flexibility     No DB validation     OK for MVP
                       Zero migration friction Runtime checks only  (use Zod instead)
```

**Recommended approach: text column + Zod validation at API layer:**

```typescript
// Schema: plain text column
status: text('status').notNull().default('todo'),

// API layer: Zod validates
import { z } from 'zod';

const taskStatusEnum = z.enum(['todo', 'doing', 'done']);
const taskPriorityEnum = z.enum(['low', 'medium', 'high']);

const createTaskSchema = z.object({
  title: z.string().min(1).max(500),
  status: taskStatusEnum.default('todo'),
  priority: taskPriorityEnum.default('medium'),
});
```

---

## 3. Drizzle ORM Best Practices

### 3.1 Schema File Organization

```
api/src/db/
+-- index.ts              # Drizzle client connection
+-- schema/
|   +-- index.ts          # Re-export all tables + relations
|   +-- projects.ts       # projects table + relations
|   +-- tasks.ts          # tasks table + relations
|   +-- sessions.ts       # sessions table + relations
|   +-- users.ts          # users table (add when auth needed)
```

**Why split files:** Each schema file corresponds to one API route module. Keeps the mental model simple: `schema/projects.ts` feeds `routes/projects.ts`.

### 3.2 Naming Conventions

```
+==============================================================================+
|                     NAMING CONVENTION MAP                                     |
+==============================================================================+

  Layer              Convention        Example
  =====              ==========        =======

  PostgreSQL table   snake_case        projects, work_sessions, user_settings
                     plural noun

  PostgreSQL column  snake_case        project_id, created_at, is_archived
                     descriptive

  Drizzle variable   camelCase         projects, workSessions, userSettings
  (table export)     plural noun

  Drizzle column     camelCase prop    projectId, createdAt, isArchived
  (TypeScript)       -> snake DB name

  JSON response      camelCase         projectId, createdAt, isArchived
  (API output)       matches Drizzle

  REST endpoint      kebab-case        /api/projects, /api/work-sessions
                     plural noun
```

**Drizzle handles the mapping:**

```typescript
export const projects = pgTable('projects', {
  // TypeScript: projects.projectId
  // PostgreSQL: projects.project_id
  // JSON API:   { "projectId": "..." }
  projectId: uuid('project_id'),
});
```

### 3.3 Table Definition Patterns

```typescript
// src/db/schema/projects.ts

import { pgTable, uuid, text, timestamp, boolean, index } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { uuidv7 } from 'uuidv7';
import { tasks } from './tasks';

// ---------- TABLE DEFINITION ----------
export const projects = pgTable('projects', {
  // Primary key
  id: uuid('id').primaryKey().$defaultFn(() => uuidv7()),

  // Foreign keys
  userId: text('user_id').notNull().default('default-user'),

  // Domain columns
  name: text('name').notNull(),
  description: text('description').default(''),
  color: text('color').notNull().default('#3B82F6'),
  icon: text('icon'),
  isArchived: boolean('is_archived').notNull().default(false),

  // Audit columns
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
    .defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'string' })
    .defaultNow().notNull(),
  deletedAt: timestamp('deleted_at', { withTimezone: true, mode: 'string' }),
}, (table) => [
  // Indexes
  index('idx_projects_user_id').on(table.userId),
  index('idx_projects_user_archived').on(table.userId, table.isArchived),
]);

// ---------- RELATIONS ----------
export const projectsRelations = relations(projects, ({ many }) => ({
  tasks: many(tasks),
}));

// ---------- TYPE EXPORTS ----------
export type Project = typeof projects.$inferSelect;
export type NewProject = typeof projects.$inferInsert;
```

### 3.4 Drizzle Query Patterns

```typescript
// ---------- SELECT with relations (Drizzle Query API) ----------
// Use for: Detail endpoints that need nested data
const project = await db.query.projects.findFirst({
  where: eq(projects.id, projectId),
  with: {
    tasks: {
      where: isNull(tasks.deletedAt),
      orderBy: [asc(tasks.displayOrder)],
    },
  },
});

// ---------- SELECT with aggregation (Drizzle Select API) ----------
// Use for: List endpoints that need computed stats
const projectsWithStats = await db
  .select({
    id: projects.id,
    name: projects.name,
    color: projects.color,
    taskCount: count(tasks.id),
    totalMinutes: sum(sessions.duration),
  })
  .from(projects)
  .leftJoin(tasks, eq(tasks.projectId, projects.id))
  .leftJoin(sessions, eq(sessions.taskId, tasks.id))
  .where(and(
    eq(projects.userId, userId),
    isNull(projects.deletedAt),
  ))
  .groupBy(projects.id);

// ---------- INSERT with returning ----------
const [newProject] = await db
  .insert(projects)
  .values({ name: 'Learn React', color: '#3B82F6', userId })
  .returning();

// ---------- UPDATE with returning ----------
const [updated] = await db
  .update(projects)
  .set({ name: 'Learn React 19', updatedAt: new Date().toISOString() })
  .where(eq(projects.id, projectId))
  .returning();

// ---------- SOFT DELETE ----------
const [deleted] = await db
  .update(projects)
  .set({ deletedAt: new Date().toISOString() })
  .where(eq(projects.id, projectId))
  .returning();
```

### 3.5 Drizzle Config

```typescript
// drizzle.config.ts
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  schema: './src/db/schema/index.ts',
  out: './drizzle',           // Migration files output directory
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
  verbose: true,
  strict: true,
});
```

**Migration commands:**

```bash
# Development: push schema directly (fast iteration)
bunx drizzle-kit push

# Production: generate + apply migrations (safe, reversible)
bunx drizzle-kit generate   # Creates SQL migration file
bunx drizzle-kit migrate    # Applies pending migrations
```

### 3.6 Drizzle + Zod Integration

```typescript
// Use drizzle-zod for automatic schema-to-validation mapping
import { createInsertSchema, createSelectSchema } from 'drizzle-zod';
import { z } from 'zod';

// Auto-generate Zod schemas from Drizzle table
const insertProjectSchema = createInsertSchema(projects, {
  // Override specific fields for stricter validation
  name: z.string().min(1).max(255),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
});

const selectProjectSchema = createSelectSchema(projects);

// Use in Hono route
app.post('/api/projects', async (c) => {
  const body = await c.req.json();
  const parsed = insertProjectSchema.parse(body);  // Throws on invalid
  const [project] = await db.insert(projects).values(parsed).returning();
  return c.json({ data: project }, 201);
});
```

---

## 4. Multi-Table Relationship Patterns

### 4.1 Relationship Map for Make10000 Hours

```
+==============================================================================+
|                     ENTITY RELATIONSHIP MAP                                  |
+==============================================================================+

  +-----------+     1:N     +-----------+     1:N     +-----------+
  |   users   |------------>|  projects |------------>|   tasks   |
  +-----------+             +-----------+             +-----------+
       |                                                    |
       |                                              1:N   |
       |                                                    v
       |                                              +-----------+
       |                                              | sessions  |
       |                                              +-----------+
       |
       |    1:N     +-----------+     1:N     +-----------+
       +----------->|  folders  |------------>|   notes   |
                    +-----------+             +-----------+

  RELATIONSHIP RULES:
  ====================
  users    -> projects    ON DELETE CASCADE (user deleted = all data gone)
  projects -> tasks       ON DELETE CASCADE (project deleted = tasks gone)
  tasks    -> sessions    ON DELETE SET NULL (task deleted, sessions kept for analytics)
  users    -> folders     ON DELETE CASCADE
  folders  -> notes       ON DELETE SET NULL (folder deleted, notes become unfiled)
```

### 4.2 Foreign Key Conventions

```typescript
// PATTERN: Always name FKs explicitly for clarity
projectId: uuid('project_id')
  .notNull()
  .references(() => projects.id, { onDelete: 'cascade' }),

// CASCADE options per relationship:
//
// projects -> tasks:    onDelete: 'cascade'      (delete project = delete tasks)
// tasks -> sessions:    onDelete: 'set null'      (delete task, keep session data)
// users -> projects:    onDelete: 'cascade'      (delete user = delete everything)
// folders -> notes:     onDelete: 'set null'      (delete folder, notes become loose)
```

### 4.3 Index Strategy

```
+==============================================================================+
|                     INDEX STRATEGY                                            |
+==============================================================================+

  INDEX TYPE             WHEN TO USE                    EXAMPLE
  ==========             ===========                    =======

  Single column          Filter/sort on one column      idx_tasks_status
  (B-tree)                                              ON tasks(status)

  Composite              Multi-column WHERE clause      idx_tasks_user_project
  (B-tree)               (order matters: selective      ON tasks(user_id, project_id)
                          column first)

  Partial                Filter on subset of rows       idx_tasks_active
  (conditional)          (common for soft delete)       ON tasks(user_id)
                                                        WHERE deleted_at IS NULL

  Covering               Avoid table lookup             idx_projects_list
  (include columns)      (all SELECT cols in index)     ON projects(user_id)
                                                        INCLUDE (name, color)
```

**Recommended indexes for Make10000 Hours:**

```typescript
// projects table
index('idx_projects_user').on(table.userId),
index('idx_projects_user_archived').on(table.userId, table.isArchived),

// tasks table
index('idx_tasks_project').on(table.projectId),
index('idx_tasks_user_status').on(table.userId, table.status),
index('idx_tasks_user_project').on(table.userId, table.projectId),
index('idx_tasks_scheduled_date').on(table.scheduledDate),

// sessions table
index('idx_sessions_task').on(table.taskId),
index('idx_sessions_user_date').on(table.userId, table.date),
index('idx_sessions_started_at').on(table.startedAt),
```

### 4.4 Avoid N+1 Queries

```
+==============================================================================+
|                     N+1 PROBLEM & SOLUTIONS                                  |
+==============================================================================+

  BAD (N+1): Fetching projects list with task counts
  ====================================================

  // 1 query for projects
  const projects = await db.select().from(projects);

  // N queries for task counts (one per project!)
  for (const project of projects) {
    const taskCount = await db.select({ count: count() })
      .from(tasks)
      .where(eq(tasks.projectId, project.id));
  }
  // Total: 1 + N queries = SLOW

  GOOD: Single query with JOIN + GROUP BY
  ========================================

  const projectsWithStats = await db
    .select({
      ...getTableColumns(projects),
      taskCount: count(tasks.id),
    })
    .from(projects)
    .leftJoin(tasks, eq(tasks.projectId, projects.id))
    .groupBy(projects.id);
  // Total: 1 query = FAST

  GOOD: Drizzle Relations API (automatic JOINs)
  ===============================================

  const result = await db.query.projects.findMany({
    with: { tasks: true },       // Drizzle handles the JOIN
  });
  // Total: 2 queries (projects + tasks) with automatic mapping
```

---

## 5. MVP-to-Production Migration Strategy

### 5.1 The "user_id Column from Day 1" Pattern

```
+==============================================================================+
|                     MVP -> PRODUCTION: AUTH MIGRATION                         |
+==============================================================================+

  PHASE 1: MVP (No Auth)                    PHASE 2: Production (With Auth)
  =======================                   ================================

  Schema:                                   Schema:
  user_id TEXT DEFAULT 'default-user'       user_id TEXT NOT NULL (from JWT)
                                            + users table with auth data

  API:                                      API:
  app.get('/api/projects', (c) => {         app.get('/api/projects', authMiddleware, (c) => {
    const userId = 'default-user';            const userId = c.get('userId'); // from JWT
    return db.select()                        return db.select()
      .from(projects)                           .from(projects)
      .where(eq(projects.userId, userId));      .where(eq(projects.userId, userId));
  });                                       });

  MIGRATION:
  ==========
  1. Add users table
  2. Create user record for existing 'default-user' data
  3. Add auth middleware to Hono
  4. Update 'default-user' rows to real user ID
  5. Add NOT NULL constraint to user_id
  6. Done! Zero schema restructuring needed.
```

### 5.2 Schema Evolution Strategy

```
  PHASE 1: MVP (3 tables)
  ========================
  projects, tasks, sessions
  + user_id on each table (default value)
  + No foreign key to users table yet

  PHASE 2: Add Auth (4 tables)
  =============================
  + users table (id, email, name, timezone, created_at)
  + Foreign key from projects.user_id -> users.id
  + Auth middleware (JWT or session-based)

  PHASE 3: Add Features (6-8 tables)
  ====================================
  + folders, notes (knowledge management)
  + tags, task_tags (tagging system, many-to-many)
  + user_settings (preferences, timezone)

  PHASE 4: Scale (10+ tables)
  =============================
  + daily_stats (pre-aggregated analytics)
  + memories (AI context)
  + integrations (Notion, Calendar tokens)
  + audit_log (who changed what when)
```

### 5.3 Migration Tools

```
  DEVELOPMENT (fast iteration):
  ==============================
  bunx drizzle-kit push
  - Directly syncs schema to database
  - Destructive (may drop columns)
  - No migration files generated
  - Perfect for MVP development

  PRODUCTION (safe, versioned):
  ==============================
  bunx drizzle-kit generate   # Creates SQL file in /drizzle/
  bunx drizzle-kit migrate    # Applies pending migrations
  - Non-destructive
  - Version-controlled SQL files
  - Rollback possible
  - Required for production deployments
```

### 5.4 Backward-Compatible Column Additions

When adding columns to existing tables, always use defaults or nullable:

```typescript
// SAFE: New nullable column (no data migration needed)
scheduledDate: text('scheduled_date'),

// SAFE: New column with default (existing rows get default)
priority: text('priority').notNull().default('medium'),

// DANGEROUS: New NOT NULL column without default
// This FAILS if table has existing rows!
category: text('category').notNull(),  // ERROR on migration!
```

---

## 6. Productivity/Task Management App Schema Patterns

### 6.1 Common Patterns from Todoist, TickTick, Notion

```
+==============================================================================+
|                     INDUSTRY SCHEMA PATTERNS                                 |
+==============================================================================+

  PATTERN 1: Status as Workflow State Machine
  ============================================
  Todoist:   uncompleted -> completed
  TickTick:  todo -> in_progress -> completed -> abandoned
  Notion:    custom status (configurable per database)

  Make10000: todo -> doing -> done (MVP)
             todo -> in_progress -> pomodoro -> completed (Full BRD)

  Best practice: Use text column, validate with Zod enum.
  Future-proof: Add new states without schema migration.


  PATTERN 2: Display Order (Drag-and-Drop Reordering)
  =====================================================
  Todoist:   Integer order (1, 2, 3, ...)
  TickTick:  Sort order integer
  Notion:    Fractional indexing ("V", "a0", "a1")

  Options:
  ┌──────────────────────┬────────────────────┬──────────────────────────────┐
  │ Strategy             │ Reorder Cost       │ Use When                     │
  ├──────────────────────┼────────────────────┼──────────────────────────────┤
  │ Integer (1,2,3)      │ O(N) renumber      │ Simple lists, < 100 items    │
  │ Gap integers         │ O(1) usually       │ Medium lists, occasional     │
  │ (1000, 2000, 3000)   │ O(N) when gaps run │ reordering                   │
  │                      │ out                │                              │
  │ Fractional index     │ O(1) always        │ Frequent reordering,         │
  │ (string-based)       │                    │ collaborative editing        │
  └──────────────────────┴────────────────────┴──────────────────────────────┘

  Recommended for MVP: Integer with gaps (e.g., 1000, 2000, 3000).
  Renumber when gap < 1. Simple to implement.


  PATTERN 3: Time Tracking (Sessions as Events)
  ===============================================
  Toggl:     start_time + stop_time + duration (redundant for reliability)
  Clockify:  start + end, duration computed
  TickTick:  pomodoro_count per task (simplified)

  Make10000: Store start + end + duration (redundant but reliable)
             duration = computed at end, stored for fast aggregation

  ┌──────────────────────────────────────────────────────────────────────┐
  │ Why store duration redundantly?                                      │
  │                                                                      │
  │ - Avoids computing end - start for every aggregation query           │
  │ - SUM(duration) is fast (no date arithmetic)                         │
  │ - Handles edge cases: paused sessions, timezone changes              │
  │ - Trade-off: 4 bytes per row for major query speed improvement       │
  └──────────────────────────────────────────────────────────────────────┘


  PATTERN 4: Hierarchical Data (Projects -> Tasks -> Subtasks)
  =============================================================
  Todoist:   project -> section -> task -> subtask (4 levels)
  TickTick:  list -> task -> subtask -> checklist item
  Notion:    page -> sub-page (unlimited nesting)

  Make10000 MVP: project -> task (2 levels, flat)
  Make10000 Future: project -> task -> subtask (3 levels, parent_id self-ref)

  // Future subtask pattern (self-referential FK):
  parentId: uuid('parent_id').references(() => tasks.id, { onDelete: 'cascade' }),
  depth: integer('depth').notNull().default(0),  // 0 = task, 1 = subtask


  PATTERN 5: Tags / Labels (Many-to-Many)
  =========================================
  Todoist:   labels (many-to-many with tasks)
  TickTick:  tags (stored as array on task)
  Notion:    multi-select properties

  // Junction table pattern (normalized, scalable):
  tags:       { id, name, color, user_id }
  task_tags:  { task_id, tag_id }

  // Array pattern (simpler, denormalized):
  tasks: { ..., tags: text[] }  // PostgreSQL array type

  Recommended for MVP: Skip tags. Add in Phase 3.
```

### 6.2 Daily Stats Pre-Aggregation Pattern

For analytics dashboards, pre-compute daily stats instead of querying raw sessions:

```typescript
// daily_stats table (Phase 3)
export const dailyStats = pgTable('daily_stats', {
  id: uuid('id').primaryKey().$defaultFn(() => uuidv7()),
  userId: text('user_id').notNull(),
  date: text('date').notNull(),                    // 'YYYY-MM-DD'
  totalMinutes: integer('total_minutes').default(0),
  pomodoroCount: integer('pomodoro_count').default(0),
  tasksCompleted: integer('tasks_completed').default(0),
  longestSession: integer('longest_session').default(0),  // minutes
}, (table) => [
  index('idx_daily_stats_user_date').on(table.userId, table.date),
]);

// Populate via cron job or trigger after each session completion
```

---

## 7. Recommended Schema for Make10000 Hours

### 7.1 Complete MVP Schema (Drizzle ORM)

```typescript
// ============================================================
// src/db/schema/projects.ts
// ============================================================
import { pgTable, uuid, text, timestamp, boolean, index } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { uuidv7 } from 'uuidv7';

export const projects = pgTable('projects', {
  id:          uuid('id').primaryKey().$defaultFn(() => uuidv7()),
  userId:      text('user_id').notNull().default('default-user'),
  name:        text('name').notNull(),
  description: text('description').default(''),
  color:       text('color').notNull().default('#3B82F6'),
  icon:        text('icon'),
  isArchived:  boolean('is_archived').notNull().default(false),
  createdAt:   timestamp('created_at', { withTimezone: true, mode: 'string' })
                 .defaultNow().notNull(),
  updatedAt:   timestamp('updated_at', { withTimezone: true, mode: 'string' })
                 .defaultNow().notNull(),
  deletedAt:   timestamp('deleted_at', { withTimezone: true, mode: 'string' }),
}, (table) => [
  index('idx_projects_user').on(table.userId),
  index('idx_projects_user_archived').on(table.userId, table.isArchived),
]);

export const projectsRelations = relations(projects, ({ many }) => ({
  tasks: many(tasks),
}));

export type Project = typeof projects.$inferSelect;
export type NewProject = typeof projects.$inferInsert;


// ============================================================
// src/db/schema/tasks.ts
// ============================================================
import { pgTable, uuid, text, timestamp, boolean, integer, index } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { uuidv7 } from 'uuidv7';
import { projects } from './projects';

export const tasks = pgTable('tasks', {
  id:              uuid('id').primaryKey().$defaultFn(() => uuidv7()),
  userId:          text('user_id').notNull().default('default-user'),
  projectId:       uuid('project_id').notNull()
                     .references(() => projects.id, { onDelete: 'cascade' }),
  title:           text('title').notNull(),
  description:     text('description').default(''),
  status:          text('status').notNull().default('todo'),
  priority:        text('priority').default('medium'),
  completed:       boolean('completed').notNull().default(false),
  scheduledDate:   text('scheduled_date'),              // 'YYYY-MM-DD'
  scheduledTimeUtc:text('scheduled_time_utc'),           // ISO 8601
  scheduledTimezone: text('scheduled_timezone').default('Asia/Saigon'),
  hideFromPomodoro:boolean('hide_from_pomodoro').notNull().default(false),
  estimatedMinutes:integer('estimated_minutes'),
  displayOrder:    integer('display_order').notNull().default(0),
  createdAt:       timestamp('created_at', { withTimezone: true, mode: 'string' })
                     .defaultNow().notNull(),
  updatedAt:       timestamp('updated_at', { withTimezone: true, mode: 'string' })
                     .defaultNow().notNull(),
  deletedAt:       timestamp('deleted_at', { withTimezone: true, mode: 'string' }),
}, (table) => [
  index('idx_tasks_project').on(table.projectId),
  index('idx_tasks_user_status').on(table.userId, table.status),
  index('idx_tasks_user_project').on(table.userId, table.projectId),
  index('idx_tasks_scheduled').on(table.scheduledDate),
]);

export const tasksRelations = relations(tasks, ({ one, many }) => ({
  project: one(projects, {
    fields: [tasks.projectId],
    references: [projects.id],
  }),
  sessions: many(sessions),
}));

export type Task = typeof tasks.$inferSelect;
export type NewTask = typeof tasks.$inferInsert;


// ============================================================
// src/db/schema/sessions.ts
// ============================================================
import { pgTable, uuid, text, timestamp, integer, boolean, index } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { uuidv7 } from 'uuidv7';
import { tasks } from './tasks';

export const sessions = pgTable('sessions', {
  id:         uuid('id').primaryKey().$defaultFn(() => uuidv7()),
  userId:     text('user_id').notNull().default('default-user'),
  taskId:     uuid('task_id')
                .references(() => tasks.id, { onDelete: 'set null' }),
  projectId:  uuid('project_id')
                .references(() => projects.id, { onDelete: 'set null' }),
  type:       text('type').notNull(),               // pomodoro | shortBreak | longBreak
  status:     text('status').notNull().default('active'), // active | completed | paused
  duration:   integer('duration'),                  // minutes (computed on completion)
  date:       text('date').notNull(),               // 'YYYY-MM-DD' for fast date grouping
  startedAt:  timestamp('started_at', { withTimezone: true, mode: 'string' })
                .notNull(),
  endedAt:    timestamp('ended_at', { withTimezone: true, mode: 'string' }),
  notes:      text('notes'),
  createdAt:  timestamp('created_at', { withTimezone: true, mode: 'string' })
                .defaultNow().notNull(),
}, (table) => [
  index('idx_sessions_task').on(table.taskId),
  index('idx_sessions_user_date').on(table.userId, table.date),
  index('idx_sessions_started').on(table.startedAt),
]);

export const sessionsRelations = relations(sessions, ({ one }) => ({
  task: one(tasks, {
    fields: [sessions.taskId],
    references: [tasks.id],
  }),
}));

export type Session = typeof sessions.$inferSelect;
export type NewSession = typeof sessions.$inferInsert;


// ============================================================
// src/db/schema/index.ts
// ============================================================
export * from './projects';
export * from './tasks';
export * from './sessions';
```

### 7.2 Index Summary

```
+==============================================================================+
|                     INDEX INVENTORY                                           |
+==============================================================================+

  Table        Index Name                    Columns                 Query Pattern
  =====        ==========                    =======                 =============

  projects     idx_projects_user             (user_id)               List user's projects
  projects     idx_projects_user_archived    (user_id, is_archived)  Filter active/archived

  tasks        idx_tasks_project             (project_id)            List project's tasks
  tasks        idx_tasks_user_status         (user_id, status)       Filter by status
  tasks        idx_tasks_user_project        (user_id, project_id)   User's tasks in project
  tasks        idx_tasks_scheduled           (scheduled_date)        Today's tasks query

  sessions     idx_sessions_task             (task_id)               Task's sessions
  sessions     idx_sessions_user_date        (user_id, date)         Daily/weekly analytics
  sessions     idx_sessions_started          (started_at)            Time range queries
```

### 7.3 Differences from Current TECHSTACK-v1 Schema

| Aspect | TECHSTACK-v1 Schema | This Research Recommendation | Why |
|--------|--------------------|-----------------------------|-----|
| Primary key | `uuid().defaultRandom()` (UUIDv4) | `uuid().$defaultFn(() => uuidv7())` (UUIDv7) | Better B-tree performance, sortable |
| user_id | Not present | Present with default `'default-user'` | Zero-cost auth migration path |
| Timestamps | `timestamp()` (no timezone) | `timestamp({ withTimezone: true, mode: 'string' })` | Correct UTC handling, JSON-safe output |
| Soft delete | Not present | `deleted_at` nullable timestamp | Preserve data for recovery |
| Session `projectId` | Not present | Present (denormalized FK) | Avoid JOIN through tasks for project analytics |
| Session `date` | Not present | `text` column for `YYYY-MM-DD` | Fast date-based grouping without date extraction |
| Indexes | Not defined | 9 indexes covering all query patterns | Query performance for all API endpoints |
| Enum handling | `text` columns only | `text` + Zod validation at API layer | Type-safe without migration pain |
| Schema files | Single `schema.ts` | Split per entity (`schema/projects.ts`, etc.) | Scales with codebase, matches route structure |

---

## Quality Checklist

```
  Schema Design:
  [x] UUIDv7 primary keys (sortable, no fragmentation)
  [x] snake_case PostgreSQL columns, camelCase TypeScript
  [x] timestamptz for all time columns
  [x] Soft delete via deleted_at nullable timestamp
  [x] user_id on every table from Day 1
  [x] Explicit foreign key names and cascade rules
  [x] Composite indexes for all API query patterns
  [x] Text columns with Zod validation for enums

  API Compatibility:
  [x] Tables map 1:1 to REST resources
  [x] Column names map to JSON response fields
  [x] mode: 'string' for JSON-safe timestamp output
  [x] Computed fields (taskCount, totalMinutes) via queries, not stored
  [x] Pagination support (cursor for sessions, offset for projects)

  Migration Path:
  [x] MVP works with 'default-user' constant
  [x] Adding auth = add users table + middleware (no schema change)
  [x] All new columns are nullable or have defaults
  [x] drizzle-kit push for dev, drizzle-kit generate+migrate for prod
```

---

## Document Lineage

| Version | Document | Focus | Status |
|---------|----------|-------|--------|
| v1 | COMPARE-v1-make10000hours-tech-stack.md | Production-scale comparison | Completed |
| v1 | TECHSTACK-v1-make10000hours-vibe-coding-mvp.md | MVP tech selection + initial schema | Completed |
| v1 | RESEARCH-v1-make10000hours-postgresql-schema-design.md | Schema design best practices (this doc) | Current |

---

*End of Research Document*
