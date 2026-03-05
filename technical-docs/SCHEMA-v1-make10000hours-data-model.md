# SCHEMA-v1-make10000hours-data-model

> **Version:** 1.0 | **Date:** 2026-03-05 | **Author:** Wind Agent | **Status:** Draft

**Purpose:** Complete database schema design for Make10000 Hours — from MVP (3 tables) to full production (10 tables), with Drizzle ORM TypeScript definitions, relationships, indexes, and migration strategy.

**Input Documents:**
- BRD/BRD-make10000hours.md (full requirements, 8 features, ER diagram)
- BRD/3.1-3.7 feature detail docs (entity fields, API shapes, enums)
- TECHSTACK-v1-make10000hours-vibe-coding-mvp.md (Drizzle ORM + PostgreSQL 16)
- PLAN-v1-make10000hours-implementation.md (8-phase build order)
- RESEARCH-v1-make10000hours-postgresql-schema-design.md (best practices research)

---

## Table of Contents

1. [Schema Design Principles](#1-schema-design-principles)
2. [Entity Overview & Phase Map](#2-entity-overview--phase-map)
3. [Master ER Diagram (All Phases)](#3-master-er-diagram-all-phases)
4. [Phase 0-1: MVP Schema (3 Tables)](#4-phase-0-1-mvp-schema-3-tables)
5. [Phase 2: Auth Schema (+1 Table)](#5-phase-2-auth-schema-1-table)
6. [Phase 4: Knowledge Schema (+2 Tables)](#6-phase-4-knowledge-schema-2-tables)
7. [Phase 5: Site Usage Schema (+2 Tables)](#7-phase-5-site-usage-schema-2-tables)
8. [Phase 6: AI Agent Schema (+2 Tables)](#8-phase-6-ai-agent-schema-2-tables)
9. [Enum Reference](#9-enum-reference)
10. [Index Strategy](#10-index-strategy)
11. [Migration Strategy: MVP to Production](#11-migration-strategy-mvp-to-production)
12. [API Response Shape Guide](#12-api-response-shape-guide)
13. [Schema File Organization](#13-schema-file-organization)
14. [Document Lineage](#14-document-lineage)

---

## 1. Schema Design Principles

### 1.1 Core Decisions

```
+==============================================================================+
|                     SCHEMA DESIGN DECISIONS                                  |
+==============================================================================+
|                                                                              |
|  DECISION               CHOSEN                   RATIONALE                  |
|  ========               ======                   =========                  |
|                                                                              |
|  Primary Key            UUIDv7                   Time-sortable, no B-tree   |
|                         ($defaultFn)             fragmentation, secure      |
|                                                                              |
|  Soft Delete            deleted_at (nullable     Knows WHEN deleted,        |
|                         timestamptz)             enables auto-purge         |
|                                                                              |
|  Timestamps             timestamptz + UTC        No timezone ambiguity,     |
|                         mode: 'string'           JSON-safe ISO 8601 output  |
|                                                                              |
|  Enums                  text column + Zod        No migration to add new    |
|                         validation               values, flexible           |
|                                                                              |
|  Auth Migration         user_id from Day 1       Default 'default-user',    |
|                         (default value)          zero schema change later   |
|                                                                              |
|  Naming                 snake_case (PG)          Drizzle maps auto,         |
|                         camelCase (TS/JSON)      idiomatic for each layer   |
|                                                                              |
|  Column Order           PK -> FK -> domain       Consistent, scannable,     |
|                         -> audit columns         predictable                |
|                                                                              |
+==============================================================================+
```

### 1.2 Standard Column Patterns

```typescript
// Reusable audit columns for every table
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

// Standard primary key
id: uuid('id').primaryKey().$defaultFn(() => uuidv7()),

// Standard user FK (allows no-auth MVP)
userId: text('user_id').notNull().default('default-user'),
```

### 1.3 Naming Convention Map

```
+==============================================================================+
|                     NAMING CONVENTIONS                                        |
+==============================================================================+

  Layer              Convention        Example
  =====              ==========        =======

  PostgreSQL table   snake_case        projects, work_sessions, site_usage
                     plural noun

  PostgreSQL column  snake_case        project_id, created_at, is_archived

  Drizzle export     camelCase         projects, sessions, siteUsage
  (TS variable)      plural noun

  Drizzle column     camelCase prop    projectId, createdAt, isArchived
  (TS property)      maps to snake

  JSON API output    camelCase         { projectId, createdAt, isArchived }
                     matches TS

  REST endpoint      kebab-case path   /api/projects, /api/site-usage
                     plural noun
```

---

## 2. Entity Overview & Phase Map

### 2.1 All Entities by Phase

```
+==============================================================================+
|                     ENTITY PHASE MAP                                         |
+==============================================================================+

  Phase    Tables Added                    Running    BRD Feature
                                           Total
  =====    ============                    =======    ===========

  0-1      projects                        3          3.1 Project Management
           tasks                                      3.2 Task Management
           sessions                                   3.3 Time Tracking
                                                      3.4 Focus & Deep Work

  2        users                           4          Auth & User System

  4        folders                         6          3.8 Knowledge Management
           notes

  5        site_categories                 8          3.6 Site Usage Tracking
           site_usage

  6        memories                        10         3.7 Wind Agent (AI)
           conversations

  TOTAL: 10 tables across 5 schema additions
```

### 2.2 Entity Summary Table

| Entity | Table Name | Phase | Records/User | Growth | Relationships |
|--------|-----------|-------|-------------|--------|---------------|
| User | `users` | 2 | 1 | Static | Has many: all tables |
| Project | `projects` | 0-1 | 5-50 | Low | Has many: tasks |
| Task | `tasks` | 0-1 | 50-500 | Medium | Belongs to: project. Has many: sessions |
| Session | `sessions` | 0-1 | 500-10K | High | Belongs to: task, project |
| Folder | `folders` | 4 | 5-30 | Low | Self-ref (parent). Has many: notes |
| Note | `notes` | 4 | 20-200 | Medium | Belongs to: folder. Optional: task |
| Site Category | `site_categories` | 5 | 50-500 | Low | Referenced by: site_usage |
| Site Usage | `site_usage` | 5 | 1K-50K | Very High | Belongs to: user |
| Memory | `memories` | 6 | 10-100 | Low | Belongs to: user |
| Conversation | `conversations` | 6 | 50-500 | Medium | Belongs to: user |

---

## 3. Master ER Diagram (All Phases)

```
+==============================================================================+
|                     MAKE10000 HOURS: COMPLETE ER DIAGRAM                     |
|                     (10 Tables, All Phases)                                  |
+==============================================================================+

  +------------------+
  |      users       |  (Phase 2)
  |------------------|
  | id          (PK) |
  | email            |
  | password_hash    |
  | display_name     |
  | timezone         |
  | avatar_url       |
  | created_at       |
  | updated_at       |
  | deleted_at       |
  +--------+---------+
           |
           | 1:N (user_id FK on all tables below)
           |
     +-----+------+------+------+------+------+------+------+
     |     |      |      |      |      |      |      |      |
     v     v      v      v      v      v      v      v      v

  +------------------+     +------------------+     +------------------+
  |    projects      |     |    folders       |     |   memories       |
  |------------------|     |------------------|     |------------------|
  | id          (PK) |     | id          (PK) |     | id          (PK) |
  | user_id     (FK) |     | user_id     (FK) |     | user_id     (FK) |
  | name             |     | name             |     | content          |
  | description      |     | parent_id   (FK) |--+  | topics           |
  | color            |     | display_order    |  |  | created_at       |
  | icon             |     | created_at       |  |  | updated_at       |
  | is_archived      |     | updated_at       |<-+  | deleted_at       |
  | created_at       |     | deleted_at       |     +------------------+
  | updated_at       |     +--------+---------+
  | deleted_at       |              |
  +--------+---------+              | 1:N
           |                        v
           | 1:N             +------------------+
           v                 |     notes        |
  +------------------+      |------------------|
  |     tasks        |      | id          (PK) |
  |------------------|      | user_id     (FK) |
  | id          (PK) |      | folder_id   (FK) |
  | user_id     (FK) |      | task_id     (FK) |----> (optional link to tasks)
  | project_id  (FK) |      | title            |
  | title            |      | content          |
  | description      |      | rich_content     |
  | status           |      | display_order    |
  | priority         |      | created_at       |
  | scheduled_date   |      | updated_at       |
  | due_date         |      | deleted_at       |
  | estimated_min    |      +------------------+
  | display_order    |
  | completed_at     |
  | created_at       |     +------------------+     +------------------+
  | updated_at       |     | site_categories  |     | conversations    |
  | deleted_at       |     |------------------|     |------------------|
  +--------+---------+     | id          (PK) |     | id          (PK) |
           |               | domain           |     | user_id     (FK) |
           | 1:N           | category         |     | role             |
           v               | is_custom        |     | content          |
  +------------------+     | user_id     (FK) |     | tool_calls       |
  |    sessions      |     | created_at       |     | created_at       |
  |------------------|     +------------------+     +------------------+
  | id          (PK) |
  | user_id     (FK) |     +------------------+
  | task_id     (FK) |     |   site_usage     |
  | project_id  (FK) |     |------------------|
  | type             |     | id          (PK) |
  | duration         |     | user_id     (FK) |
  | started_at       |     | domain           |
  | ended_at         |     | category         |
  | status           |     | duration_ms      |
  | notes            |     | date             |
  | date             |     | created_at       |
  | created_at       |     +------------------+
  +------------------+

+==============================================================================+
```

---

## 4. Phase 0-1: MVP Schema (3 Tables)

### 4.1 projects

```typescript
// api/src/db/schema/projects.ts

import { pgTable, uuid, text, timestamp, boolean, index } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { uuidv7 } from 'uuidv7';
import { tasks } from './tasks';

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
  index('idx_projects_user_id').on(table.userId),
  index('idx_projects_user_archived').on(table.userId, table.isArchived),
]);

// Relations
export const projectsRelations = relations(projects, ({ many }) => ({
  tasks: many(tasks),
}));

// Type exports
export type Project = typeof projects.$inferSelect;
export type NewProject = typeof projects.$inferInsert;
```

**Column Specification:**

| Column | Type | Nullable | Default | BRD Source | Notes |
|--------|------|----------|---------|------------|-------|
| id | uuid | NO | uuidv7() | 3.1 | Time-sortable PK |
| user_id | text | NO | 'default-user' | Auth prep | FK to users (Phase 2) |
| name | text | NO | - | 3.1 | Required, unique per user |
| description | text | YES | '' | 3.1 | Optional project description |
| color | text | NO | '#3B82F6' | 3.1 Sec 8.2 | Hex color from palette |
| icon | text | YES | NULL | 3.1 | Emoji or icon code |
| is_archived | boolean | NO | false | 3.1 | Soft archive (not delete) |
| created_at | timestamptz | NO | NOW() | Standard | Record creation |
| updated_at | timestamptz | NO | NOW() | Standard | Auto-update on change |
| deleted_at | timestamptz | YES | NULL | Best practice | NULL = active |

**Computed Fields (NOT stored, calculated in queries):**

| Field | Computation | Used In |
|-------|------------|---------|
| taskCount | `COUNT(tasks WHERE project_id = ?)` | Project list cards |
| completedTaskCount | `COUNT(tasks WHERE status = 'done')` | Project progress |
| completionRate | `completedTaskCount / taskCount * 100` | Progress bar |
| totalMinutes | `SUM(sessions.duration) / 60` | Project hours |
| lastActivity | `MAX(sessions.created_at)` | "Updated X ago" |

---

### 4.2 tasks

```typescript
// api/src/db/schema/tasks.ts

import { pgTable, uuid, text, timestamp, integer, boolean, index } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { uuidv7 } from 'uuidv7';
import { projects } from './projects';
import { sessions } from './sessions';

export const tasks = pgTable('tasks', {
  // Primary key
  id: uuid('id').primaryKey().$defaultFn(() => uuidv7()),

  // Foreign keys
  userId: text('user_id').notNull().default('default-user'),
  projectId: uuid('project_id')
    .notNull()
    .references(() => projects.id, { onDelete: 'cascade' }),

  // Domain columns
  title: text('title').notNull(),
  description: text('description').default(''),
  status: text('status').notNull().default('todo'),
  priority: text('priority').default('medium'),
  scheduledDate: text('scheduled_date'),
  dueDate: text('due_date'),
  estimatedMin: integer('estimated_min'),
  displayOrder: integer('display_order').notNull().default(0),
  completedAt: timestamp('completed_at', { withTimezone: true, mode: 'string' }),

  // Audit columns
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
    .defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'string' })
    .defaultNow().notNull(),
  deletedAt: timestamp('deleted_at', { withTimezone: true, mode: 'string' }),
}, (table) => [
  index('idx_tasks_user_id').on(table.userId),
  index('idx_tasks_project_id').on(table.projectId),
  index('idx_tasks_user_status').on(table.userId, table.status),
  index('idx_tasks_user_scheduled').on(table.userId, table.scheduledDate),
  index('idx_tasks_user_project_status').on(table.userId, table.projectId, table.status),
]);

// Relations
export const tasksRelations = relations(tasks, ({ one, many }) => ({
  project: one(projects, {
    fields: [tasks.projectId],
    references: [projects.id],
  }),
  sessions: many(sessions),
}));

// Type exports
export type Task = typeof tasks.$inferSelect;
export type NewTask = typeof tasks.$inferInsert;
```

**Column Specification:**

| Column | Type | Nullable | Default | BRD Source | Notes |
|--------|------|----------|---------|------------|-------|
| id | uuid | NO | uuidv7() | 3.2 | Time-sortable PK |
| user_id | text | NO | 'default-user' | Auth prep | FK to users (Phase 2) |
| project_id | uuid | NO | - | 3.2 | FK to projects. CASCADE delete |
| title | text | NO | - | 3.2 | Required task title |
| description | text | YES | '' | 3.2 | Optional details |
| status | text | NO | 'todo' | 3.2 Sec 1 | Enum: todo/doing/done (MVP) |
| priority | text | YES | 'medium' | 3.2 Sec 3 | Enum: low/medium/high (MVP) |
| scheduled_date | text | YES | NULL | 3.2 Sec 2 | YYYY-MM-DD for today's work |
| due_date | text | YES | NULL | 3.2 | YYYY-MM-DD deadline |
| estimated_min | integer | YES | NULL | 3.2 | Estimated duration (minutes) |
| display_order | integer | NO | 0 | 3.2 | Drag-and-drop ordering |
| completed_at | timestamptz | YES | NULL | 3.2 | Set when status -> done |
| created_at | timestamptz | NO | NOW() | Standard | |
| updated_at | timestamptz | NO | NOW() | Standard | |
| deleted_at | timestamptz | YES | NULL | Best practice | |

**Status Workflow (MVP):**

```
  todo -> doing -> done
    ^                |
    +--- (reset) ----+

  MVP Values:        Full BRD Values (future):
  todo               todo
  doing              in_progress
  done               pomodoro
                     completed
```

**Priority Levels (MVP):**

```
  MVP Values:        Full BRD Values (future):
  low                low
  medium             medium
  high               high
                     critical
                     null (unprioritized)
```

---

### 4.3 sessions

```typescript
// api/src/db/schema/sessions.ts

import { pgTable, uuid, text, timestamp, integer, boolean, index } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { uuidv7 } from 'uuidv7';
import { tasks } from './tasks';
import { projects } from './projects';

export const sessions = pgTable('sessions', {
  // Primary key
  id: uuid('id').primaryKey().$defaultFn(() => uuidv7()),

  // Foreign keys
  userId: text('user_id').notNull().default('default-user'),
  taskId: uuid('task_id')
    .references(() => tasks.id, { onDelete: 'set null' }),
  projectId: uuid('project_id')
    .references(() => projects.id, { onDelete: 'set null' }),

  // Domain columns
  type: text('type').notNull().default('pomodoro'),
  duration: integer('duration').notNull(),
  startedAt: timestamp('started_at', { withTimezone: true, mode: 'string' })
    .notNull(),
  endedAt: timestamp('ended_at', { withTimezone: true, mode: 'string' }),
  status: text('status').notNull().default('completed'),
  notes: text('notes'),
  date: text('date').notNull(),

  // Audit columns
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
    .defaultNow().notNull(),
}, (table) => [
  index('idx_sessions_user_id').on(table.userId),
  index('idx_sessions_task_id').on(table.taskId),
  index('idx_sessions_user_date').on(table.userId, table.date),
  index('idx_sessions_user_type_date').on(table.userId, table.type, table.date),
  index('idx_sessions_project_id').on(table.projectId),
]);

// Relations
export const sessionsRelations = relations(sessions, ({ one }) => ({
  task: one(tasks, {
    fields: [sessions.taskId],
    references: [tasks.id],
  }),
  project: one(projects, {
    fields: [sessions.projectId],
    references: [projects.id],
  }),
}));

// Type exports
export type Session = typeof sessions.$inferSelect;
export type NewSession = typeof sessions.$inferInsert;
```

**Column Specification:**

| Column | Type | Nullable | Default | BRD Source | Notes |
|--------|------|----------|---------|------------|-------|
| id | uuid | NO | uuidv7() | 3.3 | Time-sortable PK |
| user_id | text | NO | 'default-user' | Auth prep | FK to users |
| task_id | uuid | YES | NULL | 3.3 | FK to tasks. SET NULL on delete |
| project_id | uuid | YES | NULL | 3.3 | Denormalized FK for fast analytics |
| type | text | NO | 'pomodoro' | 3.3, 3.4 | Session type enum |
| duration | integer | NO | - | 3.3 | Duration in seconds |
| started_at | timestamptz | NO | - | 3.3 | When session began |
| ended_at | timestamptz | YES | NULL | 3.3 | NULL = still active |
| status | text | NO | 'completed' | 3.3 | Session status enum |
| notes | text | YES | NULL | 3.3 | Optional session notes |
| date | text | NO | - | Best practice | 'YYYY-MM-DD' for fast grouping |
| created_at | timestamptz | NO | NOW() | Standard | |

**Design Decisions:**

```
WHY denormalize project_id on sessions?
========================================
Without:  SELECT SUM(duration) FROM sessions
          JOIN tasks ON sessions.task_id = tasks.id
          WHERE tasks.project_id = ?

With:     SELECT SUM(duration) FROM sessions
          WHERE project_id = ?

Savings: 1 JOIN eliminated on every analytics query.
The project_id is set once at session creation (from the task's project)
and never changes, so denormalization is safe.

WHY store duration AND started_at/ended_at?
============================================
- SUM(duration) is 10x faster than SUM(EXTRACT(EPOCH FROM ended_at - started_at))
- duration is the "truth" for completed sessions (user may pause/resume)
- started_at/ended_at provide context for the session timeline
- ended_at = NULL means session is active/paused

WHY text 'date' column?
========================
- Enables: WHERE date = '2026-03-05'  (fast, uses index)
- Without: WHERE DATE(started_at AT TIME ZONE 'Asia/Saigon') = '2026-03-05'
- Computed from user's timezone at creation, stored as YYYY-MM-DD string
```

---

## 5. Phase 2: Auth Schema (+1 Table)

### 5.1 users

```typescript
// api/src/db/schema/users.ts

import { pgTable, uuid, text, timestamp, index, uniqueIndex } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { uuidv7 } from 'uuidv7';
import { projects } from './projects';
import { tasks } from './tasks';
import { sessions } from './sessions';

export const users = pgTable('users', {
  // Primary key
  id: uuid('id').primaryKey().$defaultFn(() => uuidv7()),

  // Domain columns
  email: text('email').notNull(),
  passwordHash: text('password_hash').notNull(),
  displayName: text('display_name').notNull(),
  timezone: text('timezone').notNull().default('Asia/Saigon'),
  avatarUrl: text('avatar_url'),

  // Audit columns
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
    .defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'string' })
    .defaultNow().notNull(),
  deletedAt: timestamp('deleted_at', { withTimezone: true, mode: 'string' }),
}, (table) => [
  uniqueIndex('idx_users_email').on(table.email),
]);

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  projects: many(projects),
  tasks: many(tasks),
  sessions: many(sessions),
}));

// Type exports
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;
```

**Column Specification:**

| Column | Type | Nullable | Default | BRD Source | Notes |
|--------|------|----------|---------|------------|-------|
| id | uuid | NO | uuidv7() | Auth | PK, used as JWT subject |
| email | text | NO | - | Auth | Unique, login identifier |
| password_hash | text | NO | - | Auth | bcrypt hash |
| display_name | text | NO | - | BRD Sec 6 | Shown in UI |
| timezone | text | NO | 'Asia/Saigon' | BRD Sec 15 | IANA timezone string |
| avatar_url | text | YES | NULL | UI | Profile picture URL |
| created_at | timestamptz | NO | NOW() | Standard | |
| updated_at | timestamptz | NO | NOW() | Standard | |
| deleted_at | timestamptz | YES | NULL | Best practice | |

### 5.2 Migration: Add user_id FK Constraint

```
+==============================================================================+
|              PHASE 2 MIGRATION: user_id Constraint                           |
+==============================================================================+

  BEFORE (Phase 0-1):
  ===================
  user_id = text, default 'default-user', no FK constraint

  AFTER (Phase 2):
  ================
  1. Create 'users' table
  2. Insert default user:
     INSERT INTO users (id, email, password_hash, display_name)
     VALUES ('default-user-uuid', 'admin@local', 'hash', 'Default User');
  3. Update existing rows:
     UPDATE projects SET user_id = 'default-user-uuid'
       WHERE user_id = 'default-user';
     (same for tasks, sessions)
  4. Change user_id column type from text to uuid
  5. Add FK constraint: REFERENCES users(id)

  ZERO DATA LOSS: All existing data retains association via default user
```

---

## 6. Phase 4: Knowledge Schema (+2 Tables)

### 6.1 folders

```typescript
// api/src/db/schema/folders.ts

import { pgTable, uuid, text, timestamp, integer, index } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { uuidv7 } from 'uuidv7';
import { notes } from './notes';

export const folders = pgTable('folders', {
  // Primary key
  id: uuid('id').primaryKey().$defaultFn(() => uuidv7()),

  // Foreign keys
  userId: text('user_id').notNull().default('default-user'),
  parentId: uuid('parent_id'),

  // Domain columns
  name: text('name').notNull(),
  displayOrder: integer('display_order').notNull().default(0),

  // Audit columns
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
    .defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'string' })
    .defaultNow().notNull(),
  deletedAt: timestamp('deleted_at', { withTimezone: true, mode: 'string' }),
}, (table) => [
  index('idx_folders_user_id').on(table.userId),
  index('idx_folders_parent_id').on(table.parentId),
]);

// Relations (self-referencing for nested folders)
export const foldersRelations = relations(folders, ({ one, many }) => ({
  parent: one(folders, {
    fields: [folders.parentId],
    references: [folders.id],
    relationName: 'folderHierarchy',
  }),
  children: many(folders, { relationName: 'folderHierarchy' }),
  notes: many(notes),
}));

export type Folder = typeof folders.$inferSelect;
export type NewFolder = typeof folders.$inferInsert;
```

**Column Specification:**

| Column | Type | Nullable | Default | BRD Source | Notes |
|--------|------|----------|---------|------------|-------|
| id | uuid | NO | uuidv7() | 3.6 Sec 4.2 | PK |
| user_id | text | NO | 'default-user' | Auth | FK to users |
| parent_id | uuid | YES | NULL | BRD ER | Self-ref for nesting. NULL = root |
| name | text | NO | - | 3.6 | Folder name |
| display_order | integer | NO | 0 | 3.6 | Sort order in sidebar |
| created_at | timestamptz | NO | NOW() | Standard | |
| updated_at | timestamptz | NO | NOW() | Standard | |
| deleted_at | timestamptz | YES | NULL | Best practice | |

---

### 6.2 notes

```typescript
// api/src/db/schema/notes.ts

import { pgTable, uuid, text, timestamp, integer, jsonb, index } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { uuidv7 } from 'uuidv7';
import { folders } from './folders';
import { tasks } from './tasks';

export const notes = pgTable('notes', {
  // Primary key
  id: uuid('id').primaryKey().$defaultFn(() => uuidv7()),

  // Foreign keys
  userId: text('user_id').notNull().default('default-user'),
  folderId: uuid('folder_id')
    .references(() => folders.id, { onDelete: 'set null' }),
  taskId: uuid('task_id')
    .references(() => tasks.id, { onDelete: 'set null' }),

  // Domain columns
  title: text('title').notNull(),
  content: text('content').default(''),
  richContent: jsonb('rich_content'),
  displayOrder: integer('display_order').notNull().default(0),

  // Audit columns
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
    .defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'string' })
    .defaultNow().notNull(),
  deletedAt: timestamp('deleted_at', { withTimezone: true, mode: 'string' }),
}, (table) => [
  index('idx_notes_user_id').on(table.userId),
  index('idx_notes_folder_id').on(table.folderId),
  index('idx_notes_task_id').on(table.taskId),
]);

// Relations
export const notesRelations = relations(notes, ({ one }) => ({
  folder: one(folders, {
    fields: [notes.folderId],
    references: [folders.id],
  }),
  task: one(tasks, {
    fields: [notes.taskId],
    references: [tasks.id],
  }),
}));

export type Note = typeof notes.$inferSelect;
export type NewNote = typeof notes.$inferInsert;
```

**Column Specification:**

| Column | Type | Nullable | Default | BRD Source | Notes |
|--------|------|----------|---------|------------|-------|
| id | uuid | NO | uuidv7() | 3.6 Sec 4.1 | PK |
| user_id | text | NO | 'default-user' | Auth | FK to users |
| folder_id | uuid | YES | NULL | 3.6 | FK to folders. NULL = root level |
| task_id | uuid | YES | NULL | BRD ER | Optional link to task |
| title | text | NO | - | 3.6 | Note title |
| content | text | YES | '' | 3.6 | Plain text content |
| rich_content | jsonb | YES | NULL | 3.6 Sec 1.1 | TipTap/ProseMirror JSON doc |
| display_order | integer | NO | 0 | 3.6 | Sort order in list |
| created_at | timestamptz | NO | NOW() | Standard | |
| updated_at | timestamptz | NO | NOW() | Standard | |
| deleted_at | timestamptz | YES | NULL | Best practice | |

**rich_content JSONB Structure (TipTap format from BRD 3.6):**

```json
{
  "type": "doc",
  "content": [
    {
      "type": "heading",
      "attrs": { "level": 1 },
      "content": [{ "type": "text", "text": "Title" }]
    },
    {
      "type": "paragraph",
      "content": [
        { "type": "text", "text": "Normal text " },
        { "type": "text", "marks": [{ "type": "bold" }], "text": "bold text" }
      ]
    },
    {
      "type": "codeBlock",
      "attrs": { "language": "typescript" },
      "content": [{ "type": "text", "text": "const x = 1;" }]
    }
  ]
}
```

---

## 7. Phase 5: Site Usage Schema (+2 Tables)

### 7.1 site_categories

```typescript
// api/src/db/schema/site-categories.ts

import { pgTable, uuid, text, timestamp, boolean, index, uniqueIndex } from 'drizzle-orm/pg-core';
import { uuidv7 } from 'uuidv7';

export const siteCategories = pgTable('site_categories', {
  // Primary key
  id: uuid('id').primaryKey().$defaultFn(() => uuidv7()),

  // Foreign keys
  userId: text('user_id'),

  // Domain columns
  domain: text('domain').notNull(),
  category: text('category').notNull().default('neutral'),
  isCustom: boolean('is_custom').notNull().default(false),

  // Audit columns
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
    .defaultNow().notNull(),
}, (table) => [
  uniqueIndex('idx_site_categories_domain_user')
    .on(table.domain, table.userId),
  index('idx_site_categories_category').on(table.category),
]);

export type SiteCategory = typeof siteCategories.$inferSelect;
export type NewSiteCategory = typeof siteCategories.$inferInsert;
```

**Column Specification:**

| Column | Type | Nullable | Default | BRD Source | Notes |
|--------|------|----------|---------|------------|-------|
| id | uuid | NO | uuidv7() | 3.5 | PK |
| user_id | text | YES | NULL | 3.5 | NULL = global default, non-null = user override |
| domain | text | NO | - | 3.5 | e.g. 'github.com', 'youtube.com' |
| category | text | NO | 'neutral' | 3.5 Sec 3.5.2 | productive/neutral/distracting |
| is_custom | boolean | NO | false | 3.5 | User-customized categorization |
| created_at | timestamptz | NO | NOW() | Standard | |

**Category Enum:**

```
  +--------------------+    +--------------------+    +--------------------+
  | productive (+)     |    | neutral (0)        |    | distracting (-)    |
  |--------------------|    |--------------------|    |--------------------|
  | github.com         |    | google.com         |    | facebook.com       |
  | stackoverflow.com  |    | gmail.com          |    | youtube.com        |
  | docs.google.com    |    | weather.com        |    | reddit.com         |
  | notion.so          |    | news sites         |    | twitter.com        |
  +--------------------+    +--------------------+    +--------------------+

  Lookup Priority:
  1. User-specific rule (user_id = ?, domain = ?) -> is_custom = true
  2. Global default rule (user_id IS NULL, domain = ?) -> is_custom = false
  3. Fallback: 'neutral'
```

---

### 7.2 site_usage

```typescript
// api/src/db/schema/site-usage.ts

import { pgTable, uuid, text, timestamp, integer, index } from 'drizzle-orm/pg-core';
import { uuidv7 } from 'uuidv7';

export const siteUsage = pgTable('site_usage', {
  // Primary key
  id: uuid('id').primaryKey().$defaultFn(() => uuidv7()),

  // Foreign keys
  userId: text('user_id').notNull().default('default-user'),

  // Domain columns
  domain: text('domain').notNull(),
  category: text('category').notNull().default('neutral'),
  durationMs: integer('duration_ms').notNull(),
  date: text('date').notNull(),

  // Audit columns
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
    .defaultNow().notNull(),
}, (table) => [
  index('idx_site_usage_user_date').on(table.userId, table.date),
  index('idx_site_usage_user_domain_date').on(table.userId, table.domain, table.date),
  index('idx_site_usage_user_category_date').on(table.userId, table.category, table.date),
]);

export type SiteUsageRecord = typeof siteUsage.$inferSelect;
export type NewSiteUsageRecord = typeof siteUsage.$inferInsert;
```

**Column Specification:**

| Column | Type | Nullable | Default | BRD Source | Notes |
|--------|------|----------|---------|------------|-------|
| id | uuid | NO | uuidv7() | 3.5 | PK |
| user_id | text | NO | 'default-user' | Auth | FK to users |
| domain | text | NO | - | 3.5 Sec 3.5.1 | e.g. 'github.com' |
| category | text | NO | 'neutral' | 3.5 Sec 3.5.2 | Denormalized from site_categories |
| duration_ms | integer | NO | - | 3.5 | Time spent in milliseconds |
| date | text | NO | - | 3.5 | 'YYYY-MM-DD' for daily grouping |
| created_at | timestamptz | NO | NOW() | Standard | |

**Productivity Score Formula (from BRD 3.5):**

```
Score = (Productive_Time - Distracting_Time) / Total_Time * 100

Range: -100% (all distracting) to +100% (all productive)

SQL:
  SELECT
    SUM(CASE WHEN category = 'productive' THEN duration_ms ELSE 0 END) as productive,
    SUM(CASE WHEN category = 'distracting' THEN duration_ms ELSE 0 END) as distracting,
    SUM(duration_ms) as total
  FROM site_usage
  WHERE user_id = ? AND date = ?;
```

---

## 8. Phase 6: AI Agent Schema (+2 Tables)

### 8.1 memories

```typescript
// api/src/db/schema/memories.ts

import { pgTable, uuid, text, timestamp, jsonb, index } from 'drizzle-orm/pg-core';
import { uuidv7 } from 'uuidv7';

export const memories = pgTable('memories', {
  // Primary key
  id: uuid('id').primaryKey().$defaultFn(() => uuidv7()),

  // Foreign keys
  userId: text('user_id').notNull().default('default-user'),

  // Domain columns
  content: text('content').notNull(),
  topics: jsonb('topics').$type<string[]>().default([]),

  // Audit columns
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
    .defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true, mode: 'string' })
    .defaultNow().notNull(),
  deletedAt: timestamp('deleted_at', { withTimezone: true, mode: 'string' }),
}, (table) => [
  index('idx_memories_user_id').on(table.userId),
]);

export type Memory = typeof memories.$inferSelect;
export type NewMemory = typeof memories.$inferInsert;
```

**Column Specification:**

| Column | Type | Nullable | Default | BRD Source | Notes |
|--------|------|----------|---------|------------|-------|
| id | uuid | NO | uuidv7() | 3.7 Sec 3.7.1 | PK |
| user_id | text | NO | 'default-user' | Auth | FK to users |
| content | text | NO | - | 3.7 | Memory text, e.g. "User prefers morning work" |
| topics | jsonb | YES | [] | 3.7 | Tag array: ["productivity", "schedule"] |
| created_at | timestamptz | NO | NOW() | Standard | |
| updated_at | timestamptz | NO | NOW() | Standard | |
| deleted_at | timestamptz | YES | NULL | Best practice | |

**Memory Types (conceptual, stored as topics):**

| Type | Example Content | Example Topics |
|------|----------------|----------------|
| Preference | "I prefer working in the morning" | ["work_schedule", "preferences"] |
| Fact | "My deadline is next Friday" | ["deadlines", "project_x"] |
| Goal | "Focus more on deep work this month" | ["goals", "deep_work"] |
| Pattern | "Most productive 9-11 AM" | ["patterns", "productivity"] |

---

### 8.2 conversations

```typescript
// api/src/db/schema/conversations.ts

import { pgTable, uuid, text, timestamp, jsonb, index } from 'drizzle-orm/pg-core';
import { uuidv7 } from 'uuidv7';

export const conversations = pgTable('conversations', {
  // Primary key
  id: uuid('id').primaryKey().$defaultFn(() => uuidv7()),

  // Foreign keys
  userId: text('user_id').notNull().default('default-user'),

  // Domain columns
  role: text('role').notNull(),
  content: text('content').notNull(),
  toolCalls: jsonb('tool_calls').$type<object[]>(),

  // Audit columns
  createdAt: timestamp('created_at', { withTimezone: true, mode: 'string' })
    .defaultNow().notNull(),
}, (table) => [
  index('idx_conversations_user_id').on(table.userId),
  index('idx_conversations_user_created').on(table.userId, table.createdAt),
]);

export type Conversation = typeof conversations.$inferSelect;
export type NewConversation = typeof conversations.$inferInsert;
```

**Column Specification:**

| Column | Type | Nullable | Default | BRD Source | Notes |
|--------|------|----------|---------|------------|-------|
| id | uuid | NO | uuidv7() | 3.7 | PK |
| user_id | text | NO | 'default-user' | Auth | FK to users |
| role | text | NO | - | 3.7 | 'user' or 'assistant' |
| content | text | NO | - | 3.7 | Message text |
| tool_calls | jsonb | YES | NULL | 3.7 | Array of tool call objects (for agent) |
| created_at | timestamptz | NO | NOW() | Standard | |

---

## 9. Enum Reference

### 9.1 All Enum Values

```
+==============================================================================+
|                     COMPLETE ENUM REFERENCE                                   |
+==============================================================================+

  ENTITY     COLUMN      MVP VALUES              FULL BRD VALUES
  ======     ======      ==========              ===============

  Task       status      todo                    todo
                         doing                   in_progress
                         done                    pomodoro
                                                 completed

  Task       priority    low                     low
                         medium                  medium
                         high                    high
                                                 critical
                                                 (null)

  Session    type        pomodoro                pomodoro
                         shortBreak              shortBreak
                         longBreak               longBreak
                                                 manual
                                                 deepFocus

  Session    status      completed               completed
                         paused                  paused
                         active                  active

  Site       category    productive              productive
  Category               neutral                 neutral
                         distracting             distracting

  Conversa-  role        user                    user
  tion                   assistant               assistant
                                                 system
```

### 9.2 Zod Validation Schemas

```typescript
// api/src/validators/enums.ts

import { z } from 'zod';

// MVP enums
export const taskStatusEnum = z.enum(['todo', 'doing', 'done']);
export const taskPriorityEnum = z.enum(['low', 'medium', 'high']);
export const sessionTypeEnum = z.enum(['pomodoro', 'shortBreak', 'longBreak']);
export const sessionStatusEnum = z.enum(['completed', 'paused', 'active']);
export const siteCategoryEnum = z.enum(['productive', 'neutral', 'distracting']);
export const conversationRoleEnum = z.enum(['user', 'assistant']);

// Full BRD enums (activate when features scale)
export const taskStatusFullEnum = z.enum([
  'todo', 'in_progress', 'pomodoro', 'completed'
]);
export const taskPriorityFullEnum = z.enum([
  'low', 'medium', 'high', 'critical'
]).nullable();
export const sessionTypeFullEnum = z.enum([
  'pomodoro', 'shortBreak', 'longBreak', 'manual', 'deepFocus'
]);
```

---

## 10. Index Strategy

### 10.1 All Indexes

```
+==============================================================================+
|                     INDEX CATALOG (23 Indexes)                               |
+==============================================================================+

  TABLE              INDEX NAME                          COLUMNS
  =====              ==========                          =======

  projects           idx_projects_user_id                (user_id)
                     idx_projects_user_archived          (user_id, is_archived)

  tasks              idx_tasks_user_id                   (user_id)
                     idx_tasks_project_id                (project_id)
                     idx_tasks_user_status               (user_id, status)
                     idx_tasks_user_scheduled            (user_id, scheduled_date)
                     idx_tasks_user_project_status       (user_id, project_id, status)

  sessions           idx_sessions_user_id                (user_id)
                     idx_sessions_task_id                (task_id)
                     idx_sessions_user_date              (user_id, date)
                     idx_sessions_user_type_date         (user_id, type, date)
                     idx_sessions_project_id             (project_id)

  users              idx_users_email                     (email) UNIQUE

  folders            idx_folders_user_id                 (user_id)
                     idx_folders_parent_id               (parent_id)

  notes              idx_notes_user_id                   (user_id)
                     idx_notes_folder_id                 (folder_id)
                     idx_notes_task_id                   (task_id)

  site_categories    idx_site_categories_domain_user     (domain, user_id) UNIQUE
                     idx_site_categories_category        (category)

  site_usage         idx_site_usage_user_date            (user_id, date)
                     idx_site_usage_user_domain_date     (user_id, domain, date)
                     idx_site_usage_user_category_date   (user_id, category, date)

  memories           idx_memories_user_id                (user_id)

  conversations      idx_conversations_user_id           (user_id)
                     idx_conversations_user_created      (user_id, created_at)
```

### 10.2 Index-to-Query Mapping

| API Query Pattern | Index Used | Table |
|-------------------|-----------|-------|
| `GET /api/projects` (user's projects) | idx_projects_user_archived | projects |
| `GET /api/tasks?status=doing` | idx_tasks_user_status | tasks |
| `GET /api/tasks?scheduledDate=today` | idx_tasks_user_scheduled | tasks |
| `GET /api/projects/:id/tasks?status=` | idx_tasks_user_project_status | tasks |
| `GET /api/sessions?date=2026-03-05` | idx_sessions_user_date | sessions |
| `GET /api/analytics/daily?days=30` | idx_sessions_user_date | sessions |
| `GET /api/analytics/by-project` | idx_sessions_project_id | sessions |
| `GET /api/sessions?type=pomodoro&date=` | idx_sessions_user_type_date | sessions |
| `GET /api/site-usage/daily` | idx_site_usage_user_date | site_usage |
| `GET /api/site-usage?domain=github.com` | idx_site_usage_user_domain_date | site_usage |
| `GET /api/notes?folderId=` | idx_notes_folder_id | notes |
| `POST /api/auth/login (email lookup)` | idx_users_email | users |

---

## 11. Migration Strategy: MVP to Production

### 11.1 Phase-by-Phase Table Growth

```
+==============================================================================+
|                     MIGRATION TIMELINE                                        |
+==============================================================================+

  Phase 0-1 (Day 0-5)          Phase 2 (Day 6-8)
  3 tables, no auth             +1 table, add auth
  ======================        ===================

  [+] projects                  [+] users
  [+] tasks                     [~] ALTER projects ADD CONSTRAINT FK user_id
  [+] sessions                  [~] ALTER tasks ADD CONSTRAINT FK user_id
                                [~] ALTER sessions ADD CONSTRAINT FK user_id
  user_id = 'default-user'     user_id = UUID -> FK to users.id
  (text, no FK)                 (uuid, with FK)


  Phase 4 (Day 12-14)          Phase 5 (Day 15-17)
  +2 tables                     +2 tables
  ======================        ===================

  [+] folders                   [+] site_categories
  [+] notes                     [+] site_usage
  (independent of other         (independent of other
   tables except users)          tables except users)


  Phase 6 (Day 18-20)
  +2 tables
  ======================

  [+] memories
  [+] conversations
  (independent of other
   tables except users)


  RUNNING TOTAL:
  ==============
  Phase 0-1:  3 tables
  Phase 2:    4 tables  (+1)
  Phase 4:    6 tables  (+2)
  Phase 5:    8 tables  (+2)
  Phase 6:   10 tables  (+2)
```

### 11.2 Zero-Downtime Migration Rules

```
+==============================================================================+
|                     MIGRATION SAFETY RULES                                    |
+==============================================================================+

  RULE 1: New columns MUST have defaults or be nullable
  =====================================================
  GOOD:  ALTER TABLE tasks ADD COLUMN scheduled_date TEXT;
  GOOD:  ALTER TABLE tasks ADD COLUMN priority TEXT DEFAULT 'medium';
  BAD:   ALTER TABLE tasks ADD COLUMN priority TEXT NOT NULL;  (breaks old rows)

  RULE 2: Never rename columns — add new, migrate data, drop old
  ================================================================
  Step 1: ALTER TABLE ADD new_column
  Step 2: UPDATE table SET new_column = old_column
  Step 3: Deploy code using new_column
  Step 4: ALTER TABLE DROP old_column

  RULE 3: New tables are always safe (no existing data affected)
  ================================================================
  Adding folders, notes, site_usage, etc. is zero-risk.

  RULE 4: Use Drizzle migration workflow
  =======================================
  MVP:        drizzle-kit push  (fast, no migration files)
  Production: drizzle-kit generate -> drizzle-kit migrate (versioned SQL)
```

---

## 12. API Response Shape Guide

### 12.1 Standard Response Patterns

```typescript
// List endpoint -> Flat response with pagination
// GET /api/projects
{
  "data": [
    {
      "id": "01904d73-...",
      "name": "Learn React",
      "color": "#3B82F6",
      "isArchived": false,
      "createdAt": "2026-03-05T07:00:00.000Z",
      "updatedAt": "2026-03-05T07:00:00.000Z"
    }
  ],
  "meta": {
    "total": 5,
    "page": 1,
    "pageSize": 20
  }
}

// Detail endpoint -> Enriched response with computed fields
// GET /api/projects/:id
{
  "data": {
    "id": "01904d73-...",
    "name": "Learn React",
    "color": "#3B82F6",
    "description": "Master React framework",
    "isArchived": false,
    "taskCount": 12,
    "completedTaskCount": 5,
    "completionRate": 41.7,
    "totalMinutes": 750,
    "createdAt": "2026-03-05T07:00:00.000Z",
    "updatedAt": "2026-03-05T08:30:00.000Z"
  }
}

// Create endpoint -> Return created entity
// POST /api/projects
{
  "data": {
    "id": "01904d73-...",
    "name": "New Project",
    "color": "#3B82F6",
    "createdAt": "2026-03-05T09:00:00.000Z"
  }
}

// Error response
// 400, 401, 404, 500
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Name is required",
    "details": [
      { "field": "name", "message": "Required" }
    ]
  }
}
```

### 12.2 Table-to-Endpoint Mapping

```
+==============================================================================+
|                     TABLE -> ENDPOINT -> RESPONSE MAPPING                    |
+==============================================================================+

  TABLE              ENDPOINT                     COMPUTED FIELDS
  =====              ========                     ===============

  projects           GET  /api/projects           taskCount, totalMinutes
                     POST /api/projects           -
                     GET  /api/projects/:id        taskCount, completedTaskCount,
                                                   completionRate, totalMinutes
                     PUT  /api/projects/:id        -
                     DELETE /api/projects/:id      - (soft delete)
                     GET  /api/projects/:id/stats  taskCount, sessionCount,
                                                   totalMinutes, avgSession

  tasks              GET  /api/tasks               totalMinutes (per task)
                     POST /api/tasks               -
                     GET  /api/tasks/:id            totalMinutes, sessionCount
                     PUT  /api/tasks/:id            -
                     DELETE /api/tasks/:id          - (soft delete)
                     GET  /api/projects/:id/tasks   totalMinutes (per task)

  sessions           POST /api/sessions            -
                     GET  /api/tasks/:id/sessions   -
                     GET  /api/sessions/recent      -

  users              POST /api/auth/register       - (no password in response)
                     POST /api/auth/login          token, user
                     GET  /api/auth/me             -

  folders            GET  /api/folders              noteCount
                     POST /api/folders              -
                     PUT  /api/folders/:id          -
                     DELETE /api/folders/:id        -

  notes              GET  /api/notes                - (exclude richContent)
                     POST /api/notes                -
                     GET  /api/notes/:id            include richContent
                     PUT  /api/notes/:id            -
                     DELETE /api/notes/:id          -

  site_categories    GET  /api/site-categories      -
                     POST /api/site-categories      -
                     PUT  /api/site-categories/:id  -

  site_usage         POST /api/site-usage/log       -
                     GET  /api/site-usage/daily      productivityScore
                     GET  /api/site-usage/breakdown  categoryTotals

  memories           GET  /api/memories             -
                     POST /api/memories             -
                     PUT  /api/memories/:id         -
                     DELETE /api/memories/:id       -

  conversations      POST /api/agent/chat          toolCalls results
                     GET  /api/agent/history        -
```

---

## 13. Schema File Organization

```
+==============================================================================+
|                     SCHEMA FILE STRUCTURE                                     |
+==============================================================================+

api/src/db/
+-- index.ts                   # Drizzle client connection
+-- schema/
|   +-- index.ts               # Re-export all tables + relations
|   +-- projects.ts            # Phase 0-1
|   +-- tasks.ts               # Phase 0-1
|   +-- sessions.ts            # Phase 0-1
|   +-- users.ts               # Phase 2
|   +-- folders.ts             # Phase 4
|   +-- notes.ts               # Phase 4
|   +-- site-categories.ts     # Phase 5
|   +-- site-usage.ts          # Phase 5
|   +-- memories.ts            # Phase 6
|   +-- conversations.ts       # Phase 6

api/src/validators/
+-- enums.ts                   # Zod enum schemas
+-- projects.ts                # createProjectSchema, updateProjectSchema
+-- tasks.ts                   # createTaskSchema, updateTaskSchema
+-- sessions.ts                # createSessionSchema
+-- auth.ts                    # loginSchema, registerSchema
```

**schema/index.ts:**

```typescript
// Re-export everything for Drizzle client
export * from './projects';
export * from './tasks';
export * from './sessions';
// Uncomment as phases are built:
// export * from './users';
// export * from './folders';
// export * from './notes';
// export * from './site-categories';
// export * from './site-usage';
// export * from './memories';
// export * from './conversations';
```

---

## 14. Document Lineage

| Version | Document | Focus | Status |
|---------|----------|-------|--------|
| v1 | COMPARE-v1-make10000hours-tech-stack.md | Production-scale tech comparison | Completed |
| v1 | TECHSTACK-v1-make10000hours-vibe-coding-mvp.md | MVP stack selection | Completed |
| v1 | UI-v1-make10000hours-mvp-screens.md | 7 MVP screen designs | Completed |
| v1 | PLAN-v1-make10000hours-implementation.md | 8-phase implementation plan | Completed |
| v1 | UI-WORKFLOW-v1-make10000hours-mvp-features.md | UI workflow & process flows | Completed |
| v1 | RESEARCH-v1-make10000hours-postgresql-schema-design.md | Schema best practices research | Completed |
| v1 | SCHEMA-v1-make10000hours-data-model.md | Database schema (this doc) | Current |

### Related Documents

| Document | Relationship | Usage |
|----------|-------------|-------|
| BRD/BRD-make10000hours.md | Input | ER diagram (Sec 6), state machine (Sec 7), session types (Sec 8) |
| BRD/3.1-3.7 feature docs | Input | All entity fields, API shapes, sample JSON, enums |
| PLAN-v1-make10000hours-implementation.md | Input | Phase order for schema additions |
| RESEARCH-v1-make10000hours-postgresql-schema-design.md | Input | Best practices (UUIDv7, soft delete, indexes) |
| task-mvp-implementation-status.md | Related | Task tracker for monitoring progress |

---

*End of Schema Document*
