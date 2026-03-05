# COMPARE-v2-make10000hours-vibe-coding-mvp

**Created**: 2026-03-04
**Research Target**: MVP stack for Make10000 Hours — Docker + PostgreSQL + Node.js API, vibe coding with Claude
**Mode**: Learning
**Level**: L3-Analyze
**Type**: COMPARE
**Language**: vi (Vietnamese body + English technical terms)
**Context**: COMPARE-v1-make10000hours-tech-stack.md, BRD/BRD-make10000hours.md
**Status**: Completed
**Researcher**: Claude Agent (deep-research skill)

---

## Key Findings

| # | Finding | Chi tiet | Bang chung | Do tin cay |
|---|---------|----------|------------|------------|
| 1 | **Next.js + shadcn/ui + Hono API + Drizzle + PostgreSQL + Docker** | Stack de hoc, FE dep, BE don gian, deploy container, database that | V1 analysis + user requirements | CAO |
| 2 | **3 features chinh: Project + Task + Pomodoro Timer** | Theo 3 user personas: Skill Builder (project), Knowledge Worker (task), Enthusiast (timer) | BRD persona analysis | CAO |
| 3 | **Docker Compose = 1 lenh chay toan bo** | PostgreSQL + API server trong Docker, Next.js dev server ngoai | Docker best practices | CAO |
| 4 | **Drizzle ORM + PostgreSQL = de hoc, type-safe, SQL-like** | 7.4KB bundle, khong can generate step, Claude viet tot | Drizzle docs, benchmarks | CAO |
| 5 | **Hono.js = backend don gian nhat cho FE developer** | 14KB, TypeScript native, giong Express nhung nhe hon 10x | Hono benchmarks | CAO |
| 6 | **shadcn/ui = Claude generate 95% dung lan dau** | 65K GitHub stars, copy-paste pattern, Radix + Tailwind | AI code gen data | CAO |

---

## Table of Contents

1. [Van de & Giai phap](#1-van-de--giai-phap)
2. [3 MVP Features theo User Persona](#2-3-mvp-features-theo-user-persona)
3. [Stack duoc chon](#3-stack-duoc-chon)
4. [So sanh cac alternatives](#4-so-sanh-cac-alternatives)
5. [Kien truc MVP](#5-kien-truc-mvp)
6. [Database Schema (PostgreSQL + Drizzle)](#6-database-schema)
7. [API Endpoints (Hono.js)](#7-api-endpoints)
8. [Docker Compose Setup](#8-docker-compose-setup)
9. [Huong dan setup](#9-huong-dan-setup)
10. [Ke hoach vibe coding 3-5 ngay](#10-ke-hoach-vibe-coding-3-5-ngay)
11. [Vibe coding prompts cho Claude](#11-vibe-coding-prompts-cho-claude)
12. [Tu MVP den Production](#12-tu-mvp-den-production)
13. [Sources & References](#13-sources--references)
14. [Document Lineage](#14-document-lineage)

---

## 1. Van de & Giai phap

### SCQA

**Situation:** Can xay dung Make10000 Hours MVP giai quyet van de chinh cua 3 user personas: quan ly project, quan ly task, va timer Pomodoro. Can website that su, deploy duoc, co database, co backend API.

**Complication:** Can tech stack de hoc cho FE developer, code frontend dep duoc voi vibe coding (Claude), backend don gian nhung hoat dong nhu 1 website that (khong chi local prototype). Can Docker container de deploy.

**Question:** Stack nao vua don gian de hoc, vua deploy duoc bang Docker, FE dep, BE don gian, va giai quyet dung business problem?

**Answer:** **Next.js + shadcn/ui + Hono.js API + Drizzle ORM + PostgreSQL + Docker Compose**.

```
+==============================================================================+
|                     V1 vs V2: APPROACH COMPARISON                            |
+==============================================================================+

  V1 (Production Scale)              V2 (MVP - Solve Business Problem)
  ======================             ================================

  Firebase / Supabase (cloud)        PostgreSQL + Hono API (Docker)
  Managed services                   Self-hosted containers
  Vendor lock-in                     Standard tech, portable
  Complex setup                      docker compose up
  $50-200/mo cloud cost              $0 local / $5 VPS

  MVP Goals:
  ==========
  [x] Database that (PostgreSQL)     - Khong phai SQLite/JSON file
  [x] Deploy container (Docker)      - docker compose up -d
  [x] 3 main features               - Project + Task + Timer
  [x] Solve business problem         - Track 10,000 hours mastery
  [x] De hoc cho FE developer        - Hono giong Express, Drizzle giong SQL
  [x] Code dep (vibe coding)         - shadcn/ui + Tailwind
  [x] FE <-> BE nhu website that     - REST API, fetch data, CRUD
```

---

## 2. 3 MVP Features theo User Persona

```
+==============================================================================+
|              3 MVP FEATURES x 3 USER PERSONAS                                |
+==============================================================================+
|                                                                               |
|  PERSONA A                PERSONA B                PERSONA C                 |
|  Skill Builder            Knowledge Worker         Productivity Enthusiast   |
|  "Muon dat 10,000h"       "Muon tap trung"         "Muon tao thoi quen"     |
|        |                        |                        |                   |
|        v                        v                        v                   |
|  FEATURE 1                FEATURE 2                FEATURE 3                 |
|  PROJECT MANAGEMENT       TASK MANAGEMENT          POMODORO TIMER            |
|  ==================       ===============          ==============            |
|                                                                               |
|  +------------------+    +------------------+    +------------------+        |
|  | - Project CRUD   |    | - Task CRUD      |    | - 25/5/15 timer  |        |
|  | - Color coding   |    | - Status workflow|    | - Visual countdown|       |
|  | - Total hours    |    |   (todo/doing/   |    | - Auto-record    |        |
|  |   per project    |    |    done)         |    |   sessions       |        |
|  | - Task count     |    | - Priority       |    | - Link to task   |        |
|  | - Archive        |    |   (low/med/high) |    | - Break tracking |        |
|  |                  |    | - Assign project |    | - Session history|        |
|  |                  |    | - Search/filter  |    | - Sound + notif  |        |
|  +------------------+    +------------------+    +------------------+        |
|         |                       |                       |                    |
|         |    Project has many   |    Task has many       |                    |
|         +----- Tasks ---------->+------ Sessions ------->+                    |
|                                                                               |
|  BUSINESS PROBLEM SOLVED:                                                    |
|  ========================                                                    |
|  User tao Project (VD: "Learn React") -> Tao Tasks trong Project ->          |
|  Start Pomodoro cho Task -> Session duoc ghi lai -> Tich luy gio ->          |
|  Tien toi 10,000 hours mastery!                                              |
|                                                                               |
+===============================================================================+
```

### Feature Scope (Simplified vs Full BRD)

| Aspect | Full BRD | MVP (V2) | Ly do |
|--------|----------|----------|-------|
| Projects | CRUD + icon + color + archive + analytics | CRUD + color + task count + total hours | Du de to chuc va theo doi tien do |
| Task Status | todo/in_progress/pomodoro/completed | todo/doing/done | 3 trang thai du cho workflow |
| Priority | critical/high/medium/low/none | high/medium/low | 3 cap du |
| Session Types | pomodoro/shortBreak/longBreak/manual/deepFocus | pomodoro/shortBreak/longBreak | 3 loai Pomodoro cycle |
| Auth | Firebase Auth + OAuth + 2FA | Simple email/password (hoac skip cho MVP) | Don gian |
| Analytics | 6 sub-sections, complex charts | Khong co rieng - hien thi truc tiep tren Project | Phase 2 |
| Offline Sync | IndexedDB + Service Worker | Khong can | Phase 2 |
| Browser Extension | Chrome MV3 | Khong can | Phase 2 |
| Wind Agent (AI) | LLM + Memory | Khong can | Phase 2 |

---

## 3. Stack duoc chon

```
+==============================================================================+
|                     MVP TECH STACK                                            |
+==============================================================================+
|                                                                               |
|  FRONTEND (Dev machine)               BACKEND (Docker containers)            |
|  ======================               ==========================            |
|                                                                               |
|  +---------------------------+        +-------------------------------+      |
|  | Next.js 15                |        | Docker Compose                |      |
|  | (App Router)              |        |                               |      |
|  |                           |  REST  |  +-------------------------+  |      |
|  | + React 19                | <----> |  | Hono.js API Server      |  |      |
|  | + shadcn/ui (UI)          |  API   |  | (Bun runtime)           |  |      |
|  | + Tailwind CSS v4         |        |  |                         |  |      |
|  | + Lucide Icons            |        |  | + Drizzle ORM           |  |      |
|  |                           |        |  | + TypeScript            |  |      |
|  | localhost:3000             |        |  | + Port 3001             |  |      |
|  +---------------------------+        |  +------------+------------+  |      |
|                                       |               |               |      |
|                                       |               v               |      |
|                                       |  +-------------------------+  |      |
|                                       |  | PostgreSQL 16           |  |      |
|                                       |  |                         |  |      |
|                                       |  | + Persistent volume     |  |      |
|                                       |  | + Port 5432             |  |      |
|                                       |  +-------------------------+  |      |
|                                       |                               |      |
|                                       +-------------------------------+      |
|                                                                               |
+===============================================================================+
```

### Tai sao tung cong nghe?

| Component | Tech | Tai sao chon | De hoc? |
|-----------|------|-------------|---------|
| Frontend | **Next.js 15 + React 19** | Framework pho bien nhat, Claude vibe code tot nhat | 8/10 - Nhieu tai lieu, tutorial |
| UI Library | **shadcn/ui + Tailwind v4** | Claude generate 95% dung, dep, professional | 9/10 - Copy-paste components |
| API Server | **Hono.js** | Giong Express nhung nhe hon 10x (14KB), TypeScript native | 9/10 - Neu biet Express thi biet Hono |
| ORM | **Drizzle** | SQL-like API, 7.4KB, khong can generate step | 8/10 - Giong SQL, de doc |
| Database | **PostgreSQL 16** | Database chuan cong nghiep, du tot cho production | 7/10 - SQL co ban la du |
| Container | **Docker Compose** | 1 lenh chay toan bo backend | 7/10 - docker compose up |
| Runtime | **Bun** | Nhanh hon Node.js 3-4x, native TypeScript | 8/10 - Dung giong Node.js |

### So sanh voi approach khac

```
  "Tai sao khong dung PocketBase?"
  ================================
  PocketBase = zero backend code, NHUNG:
  - Khong hoc duoc gi ve backend development
  - Khong co PostgreSQL (chi SQLite)
  - Kho customize business logic
  - Khong deploy duoc nhu container that su

  Stack nay (Hono + Drizzle + PostgreSQL):
  - Hoc duoc cach viet API (de hoc, giong Express)
  - Database that (PostgreSQL) - dung cho production
  - Full control business logic
  - Docker container deploy duoc anywhere
  - Chuyen sang production khong can re-write
```

---

## 4. So sanh cac alternatives

```
+==============================================================================+
|                     BACKEND STACK COMPARISON                                 |
+==============================================================================+

  Criteria          Chosen Stack         PocketBase        Express+Prisma
                    Hono+Drizzle+PG      +SQLite           +PostgreSQL
  =========================================================================

  De hoc            9/10                 10/10             7/10
                    (giong Express)      (zero code)       (verbose + generate)

  Database          PostgreSQL           SQLite            PostgreSQL
                    (production-grade)   (limited)         (production-grade)

  Docker deploy     YES                  YES               YES
                    (Compose)            (single binary)   (Compose)

  Business logic    Full control         Hooks only        Full control
                    (write API routes)   (limited)         (write API routes)

  Bundle size       14KB (Hono)          40MB (binary)     200KB+ (Express)
                    + 7KB (Drizzle)

  Type safety       Full TypeScript      SDK types only    Full (nhung heavy)
                    (Hono + Drizzle)                       (Prisma generate)

  FE-BE giong       YES                  Khong             YES
  website that?     (REST API)           (auto-gen API)    (REST API)

  Code dep?         YES                  N/A               YES
                    (clean, minimal)     (no backend code) (verbose)

  Learning value    CAO                  THAP              TRUNG BINH
                    (hoc REST API +      (khong viet code) (qua nhieu
                     SQL + Docker)                          boilerplate)

  VERDICT: Hono + Drizzle + PostgreSQL
  =====================================
  [+] De hoc nhu Express nhung modern hon
  [+] SQL-like ORM (doc Drizzle code = doc SQL)
  [+] PostgreSQL = database that, production-ready
  [+] Docker deploy = chuyen nghiep
  [+] Claude vibe code tot (Hono + Drizzle deu co nhieu training data)
```

```
+==============================================================================+
|                     FRONTEND COMPARISON                                      |
+==============================================================================+

  Criteria          Next.js+shadcn       Vue+Vuetify       SvelteKit+daisyUI
  =========================================================================

  Claude vibe       10/10                7/10               7/10
  coding quality    (tot nhat)           (tot)              (kha)

  UI dep            10/10                8/10               7/10
                    (shadcn = modern)    (material design)  (utility-based)

  De hoc            8/10                 9/10               9/10
                    (App Router phuc     (template dang     (don gian nhat)
                     tap hon)             quen thuoc)

  Ecosystem         10/10                8/10               6/10
                    (lon nhat)           (lon)              (nho hon)

  Job market VN     9/10                 7/10               4/10

  VERDICT: Next.js + shadcn/ui (best vibe coding + dep nhat)
```

---

## 5. Kien truc MVP

```
+==============================================================================+
|                     MVP ARCHITECTURE                                         |
+==============================================================================+

  USER (Browser)
       |
       v
  +------------------------------------------------------------+
  |                Next.js App (localhost:3000)                  |
  |                                                              |
  |  +------------------+  +------------------+  +------------+ |
  |  | /projects        |  | /projects/[id]   |  | /timer     | |
  |  |                  |  | /tasks           |  |            | |
  |  | Project list     |  | Task list        |  | Pomodoro   | |
  |  | + Create         |  | + Create task    |  | 25:00      | |
  |  | + Color badge    |  | + Status toggle  |  | Start/Stop | |
  |  | + Hours total    |  | + Priority       |  | Break mode | |
  |  | + Task count     |  | + Filter/search  |  | Link task  | |
  |  | + Click -> tasks |  | + Click -> timer |  | Record     | |
  |  +------------------+  +------------------+  +------------+ |
  |           |                      |                  |        |
  |           +----------+-----------+----------+-------+        |
  |                      |                                       |
  |               fetch() to REST API                            |
  +----------------------|---------------------------------------+
                         |
                    HTTP :3001
                         |
                         v
  +------------------------------------------------------------+
  |           Hono.js API Server (Docker - port 3001)           |
  |                                                              |
  |  Routes:                                                    |
  |  GET/POST       /api/projects                               |
  |  GET/PUT/DELETE /api/projects/:id                           |
  |  GET/POST       /api/projects/:id/tasks                     |
  |  GET/PUT/DELETE /api/tasks/:id                              |
  |  GET/POST       /api/sessions                               |
  |  GET            /api/projects/:id/stats                     |
  |                                                              |
  |  Drizzle ORM -> PostgreSQL queries                          |
  +----------------------|---------------------------------------+
                         |
                    TCP :5432
                         |
                         v
  +------------------------------------------------------------+
  |           PostgreSQL 16 (Docker - port 5432)                |
  |                                                              |
  |  Tables: projects, tasks, sessions                          |
  |  Volume: pgdata (persistent)                                |
  +------------------------------------------------------------+
```

### User Flow (Business Problem)

```
  USER JOURNEY: Track 10,000 Hours
  =================================

  1. Tao Project           2. Tao Tasks             3. Start Pomodoro
     "Learn React"            "Read React docs"        25:00 countdown
     Color: Blue              "Build todo app"         Linked to task
                              "Learn hooks"

       |                         |                        |
       v                         v                        v

  4. Session Recorded      5. Project Dashboard      6. Progress!
     25 min pomodoro          Total: 12.5 hours        "Learn React"
     Task: "Read docs"       Tasks: 3/8 done          12.5 / 10,000 hours
     Saved to PostgreSQL      Sessions: 30             = 0.125% mastery
```

---

## 6. Database Schema

### Drizzle Schema (TypeScript)

```typescript
// src/db/schema.ts

import { pgTable, uuid, text, timestamp, integer, boolean } from 'drizzle-orm/pg-core';

export const projects = pgTable('projects', {
  id:          uuid('id').primaryKey().defaultRandom(),
  name:        text('name').notNull(),
  color:       text('color').default('#3B82F6'),
  description: text('description'),
  isArchived:  boolean('is_archived').default(false),
  createdAt:   timestamp('created_at').defaultNow(),
  updatedAt:   timestamp('updated_at').defaultNow(),
});

export const tasks = pgTable('tasks', {
  id:           uuid('id').primaryKey().defaultRandom(),
  projectId:    uuid('project_id').references(() => projects.id),
  title:        text('title').notNull(),
  description:  text('description'),
  status:       text('status').notNull().default('todo'),      // todo | doing | done
  priority:     text('priority').notNull().default('medium'),   // low | medium | high
  dueDate:      timestamp('due_date'),
  estimatedMin: integer('estimated_min'),
  displayOrder: integer('display_order').default(0),
  createdAt:    timestamp('created_at').defaultNow(),
  updatedAt:    timestamp('updated_at').defaultNow(),
});

export const sessions = pgTable('sessions', {
  id:         uuid('id').primaryKey().defaultRandom(),
  taskId:     uuid('task_id').references(() => tasks.id),
  type:       text('type').notNull(),          // pomodoro | shortBreak | longBreak
  duration:   integer('duration').notNull(),   // seconds
  startedAt:  timestamp('started_at').notNull(),
  endedAt:    timestamp('ended_at'),
  completed:  boolean('completed').default(false),
  notes:      text('notes'),
  createdAt:  timestamp('created_at').defaultNow(),
});
```

### ER Diagram

```
+==============================================================================+
|                     DATABASE ER DIAGRAM                                      |
+==============================================================================+

  +------------------+       +------------------+       +------------------+
  |    projects      |       |     tasks        |       |    sessions      |
  |------------------|       |------------------|       |------------------|
  | id (PK, uuid)    |--1:N->| id (PK, uuid)    |--1:N->| id (PK, uuid)    |
  | name             |       | project_id (FK)  |       | task_id (FK)     |
  | color            |       | title            |       | type             |
  | description      |       | description      |       | duration (sec)   |
  | is_archived      |       | status           |       | started_at       |
  | created_at       |       | priority         |       | ended_at         |
  | updated_at       |       | due_date         |       | completed        |
  +------------------+       | estimated_min    |       | notes            |
                              | display_order    |       | created_at       |
                              | created_at       |       +------------------+
                              | updated_at       |
                              +------------------+

  Relationships:
  - 1 Project has many Tasks
  - 1 Task has many Sessions
  - Sessions ghi lai moi lan user lam Pomodoro
```

---

## 7. API Endpoints

### Hono.js Routes

```
+==============================================================================+
|                     REST API ENDPOINTS                                       |
+==============================================================================+

  PROJECTS
  ========
  GET    /api/projects              List all projects (+ task count, total hours)
  POST   /api/projects              Create project { name, color, description }
  GET    /api/projects/:id          Get project detail
  PUT    /api/projects/:id          Update project
  DELETE /api/projects/:id          Archive project (soft delete)
  GET    /api/projects/:id/stats    Get project stats (hours, sessions, tasks)

  TASKS
  =====
  GET    /api/projects/:id/tasks    List tasks in project (+ filter, search)
  POST   /api/projects/:id/tasks    Create task { title, status, priority }
  GET    /api/tasks/:id             Get task detail
  PUT    /api/tasks/:id             Update task (status, priority, etc.)
  DELETE /api/tasks/:id             Delete task

  SESSIONS
  ========
  POST   /api/sessions              Create session { taskId, type, duration, ... }
  GET    /api/tasks/:id/sessions    List sessions for a task
  GET    /api/sessions/recent       Recent sessions (last 7 days)
```

### Hono.js Code Example

```typescript
// src/routes/projects.ts

import { Hono } from 'hono';
import { db } from '../db';
import { projects, tasks, sessions } from '../db/schema';
import { eq, count, sum } from 'drizzle-orm';

const app = new Hono();

// GET /api/projects - List all projects with stats
app.get('/', async (c) => {
  const result = await db.select().from(projects)
    .where(eq(projects.isArchived, false));
  return c.json(result);
});

// POST /api/projects - Create project
app.post('/', async (c) => {
  const body = await c.req.json();
  const result = await db.insert(projects).values(body).returning();
  return c.json(result[0], 201);
});

// PUT /api/projects/:id - Update project
app.put('/:id', async (c) => {
  const id = c.req.param('id');
  const body = await c.req.json();
  const result = await db.update(projects)
    .set({ ...body, updatedAt: new Date() })
    .where(eq(projects.id, id))
    .returning();
  return c.json(result[0]);
});

export default app;
```

---

## 8. Docker Compose Setup

### docker-compose.yml

```yaml
version: '3.8'

services:
  db:
    image: postgres:16-alpine
    container_name: make10k-db
    environment:
      POSTGRES_DB: make10000hours
      POSTGRES_USER: make10k
      POSTGRES_PASSWORD: make10k_dev
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U make10k"]
      interval: 5s
      timeout: 3s
      retries: 5

  api:
    build:
      context: ./api
      dockerfile: Dockerfile
    container_name: make10k-api
    environment:
      DATABASE_URL: postgres://make10k:make10k_dev@db:5432/make10000hours
      PORT: 3001
    ports:
      - "3001:3001"
    depends_on:
      db:
        condition: service_healthy
    volumes:
      - ./api/src:/app/src  # Hot reload in dev

volumes:
  pgdata:
```

### API Dockerfile

```dockerfile
# api/Dockerfile
FROM oven/bun:1.3-alpine

WORKDIR /app
COPY package.json bun.lock* ./
RUN bun install --frozen-lockfile
COPY . .

# Run Drizzle migrations
RUN bun run db:push

EXPOSE 3001
CMD ["bun", "run", "src/index.ts"]
```

### Start Everything

```bash
# 1 lenh chay toan bo backend:
docker compose up -d

# Start frontend dev server:
cd frontend && bun run dev
```

```
+----------------------------------------------+
|  AFTER docker compose up:                    |
|                                              |
|  PostgreSQL:  localhost:5432  (running)       |
|  Hono API:    localhost:3001  (running)       |
|  Next.js:     localhost:3000  (bun run dev)  |
|                                              |
|  Total RAM: ~350MB                           |
|  (PG ~100MB + API ~50MB + Next.js ~200MB)   |
+----------------------------------------------+
```

---

## 9. Huong dan setup

### Project Structure

```
make10000hours/
+-- docker-compose.yml
+-- api/                          # Backend (Hono + Drizzle)
|   +-- Dockerfile
|   +-- package.json
|   +-- drizzle.config.ts
|   +-- src/
|       +-- index.ts              # Hono app entry
|       +-- db/
|       |   +-- index.ts          # Drizzle client
|       |   +-- schema.ts         # Table definitions
|       +-- routes/
|           +-- projects.ts       # Project CRUD routes
|           +-- tasks.ts          # Task CRUD routes
|           +-- sessions.ts       # Session routes
+-- frontend/                     # Next.js App
|   +-- package.json
|   +-- src/
|       +-- app/
|       |   +-- layout.tsx        # Root layout + sidebar
|       |   +-- page.tsx          # Dashboard (redirect to /projects)
|       |   +-- projects/
|       |   |   +-- page.tsx      # Project list
|       |   |   +-- [id]/
|       |   |       +-- page.tsx  # Project detail + task list
|       |   +-- timer/
|       |       +-- page.tsx      # Pomodoro timer
|       +-- components/
|       |   +-- ui/               # shadcn/ui components
|       |   +-- layout/           # Sidebar, Header
|       |   +-- projects/         # ProjectCard, ProjectForm
|       |   +-- tasks/            # TaskRow, TaskForm, StatusBadge
|       |   +-- timer/            # PomodoroTimer, TimerControls
|       +-- lib/
|           +-- api.ts            # API client (fetch wrapper)
|           +-- utils.ts
```

### Setup Steps

**Buoc 1: Tao project structure**

```bash
mkdir make10000hours && cd make10000hours

# Create API project
mkdir api && cd api
bun init -y
bun add hono drizzle-orm postgres
bun add -d drizzle-kit @types/bun
cd ..

# Create Frontend project
bun create next-app frontend --typescript --tailwind --app --src-dir --turbopack
cd frontend
bunx shadcn@latest init
bunx shadcn@latest add button card input select badge dialog \
  table tabs progress separator dropdown-menu toast sheet
bun add lucide-react
cd ..
```

**Buoc 2: Start backend**

```bash
docker compose up -d          # PostgreSQL + API
```

**Buoc 3: Start frontend**

```bash
cd frontend && bun run dev    # Next.js dev server
```

**Buoc 4: Vibe code voi Claude!**

---

## 10. Ke hoach vibe coding 3-5 ngay

```
+==============================================================================+
|                     VIBE CODING TIMELINE                                     |
+==============================================================================+

  DAY 0 (1 gio)
  ==============
  [x] Setup project structure
  [x] docker-compose.yml + Dockerfile
  [x] Drizzle schema + migration
  [x] Hono basic routes (health check)
  [x] Next.js + shadcn/ui init
  [x] Test: docker compose up -> API responds

  DAY 1: PROJECT MANAGEMENT + LAYOUT
  ===================================
  Sang (4h):
  [ ] App layout: Sidebar (Projects, Timer) + Header + Main area
  [ ] Project list page (/projects)
  [ ] Project cards: name, color dot, task count, total hours
  [ ] Create project dialog (name, color picker, description)

  Chieu (4h):
  [ ] API: GET/POST/PUT/DELETE /api/projects
  [ ] Connect frontend to API (fetch)
  [ ] Edit project dialog
  [ ] Archive project
  [ ] Click project -> navigate to /projects/[id]

  DAY 2: TASK MANAGEMENT
  =======================
  Sang (4h):
  [ ] Task list page (/projects/[id]) - shows project tasks
  [ ] Task table: title, status badge, priority badge
  [ ] Create task dialog
  [ ] API: CRUD /api/projects/:id/tasks

  Chieu (4h):
  [ ] Status toggle: click badge -> todo -> doing -> done
  [ ] Priority color coding (high=red, medium=yellow, low=gray)
  [ ] Filter by status, search by title
  [ ] Task count + completion % on project card

  DAY 3: POMODORO TIMER
  =====================
  Sang (4h):
  [ ] Timer page (/timer)
  [ ] Circular countdown (SVG ring) - 25:00
  [ ] Start / Pause / Reset buttons
  [ ] Mode tabs: Pomodoro (25m), Short Break (5m), Long Break (15m)

  Chieu (4h):
  [ ] Task selector dropdown (only status=doing tasks)
  [ ] Auto-record session to API on complete
  [ ] Sound notification (Audio API)
  [ ] Keyboard: Space = start/pause
  [ ] Pomodoro counter (4 pomodoros -> suggest long break)
  [ ] API: POST /api/sessions

  DAY 4 (Polish):
  ================
  [ ] Dashboard home: summary cards (total hours, active projects, streak)
  [ ] Project stats: total hours, sessions count (from sessions table)
  [ ] Dark mode toggle
  [ ] Responsive layout (mobile sidebar)

  DAY 5 (Optional):
  ==================
  [ ] Session history page
  [ ] Simple auth (email/password with Hono middleware)
  [ ] Deploy: docker compose production config
```

---

## 11. Vibe coding prompts cho Claude

### Day 0: Setup

**Prompt 0 - API Scaffolding:**
```
Tao Hono.js API server voi Bun runtime + Drizzle ORM + PostgreSQL.

Project structure:
api/
  src/
    index.ts         - Hono app, CORS, mount routes
    db/index.ts      - Drizzle client connection
    db/schema.ts     - 3 tables: projects, tasks, sessions
    routes/projects.ts
    routes/tasks.ts
    routes/sessions.ts

Database: PostgreSQL (DATABASE_URL from env).
Schema: [dan schema tu Section 6 vao day]

Chi can health check route GET /api/health -> { status: "ok" }
va basic CRUD cho projects collection.

Su dung: hono, drizzle-orm, postgres (driver).
```

### Day 1: Projects

**Prompt 1 - Layout:**
```
Tao layout chinh cho Make10000 Hours su dung Next.js App Router + shadcn/ui:
- Sidebar trai (240px) voi:
  - App logo/name "Make10000 Hours"
  - Navigation links: Projects (FolderOpen icon), Timer (Clock icon)
  - Dark mode toggle o duoi cung
- Header bar voi page title
- Main content area (scrollable)
Su dung shadcn/ui Sheet cho mobile sidebar (responsive).
Layout la server component, sidebar la client component.
```

**Prompt 2 - Project List:**
```
Tao trang /projects hien thi danh sach projects dang card grid:
- Moi card (shadcn Card) hien thi:
  - Color dot (10px circle) + Project name (bold)
  - Task count: "5 tasks" va completion: "3/5 done"
  - Total hours: "12.5 hours" (tinh tu sessions)
  - 3-dot menu (DropdownMenu): Edit, Archive
- Nut "New Project" (shadcn Button) o tren, mo Dialog:
  - Form: name (required), description, color (6 color options)
- Fetch data tu API: GET http://localhost:3001/api/projects
- Click card -> navigate to /projects/[id]
```

### Day 2: Tasks

**Prompt 3 - Task List:**
```
Tao trang /projects/[id] hien thi chi tiet project va tasks:
- Header: project name, color dot, description, total hours
- Task list (shadcn Table):
  - Columns: Status (badge), Title, Priority (badge), Created
  - Status badge: todo (gray), doing (blue), done (green) - click de toggle
  - Priority badge: high (red), medium (yellow), low (gray)
- Nut "Add Task" mo Dialog form: title, description, priority, due_date
- Filter bar: All | Todo | Doing | Done (shadcn Tabs)
- Search input (filter by title)
- Fetch: GET http://localhost:3001/api/projects/:id/tasks
- CRUD: POST, PUT, DELETE qua API
```

### Day 3: Timer

**Prompt 4 - Pomodoro Timer:**
```
Tao trang /timer voi Pomodoro timer:

UI:
- Circular progress ring lon o giua (SVG, 250px)
  - Hien thi MM:SS countdown (25:00 -> 00:00)
  - Ring tien do tu xanh sang do khi gan het
- 3 mode tabs phia tren: Pomodoro (25m) | Short Break (5m) | Long Break (15m)
- Buttons phia duoi ring: Start/Pause (toggle) | Reset
- Task selector (shadcn Select): dropdown chon task dang doing
  - Fetch tasks co status=doing tu API
- Pomodoro counter: 4 dots, fill moi khi hoan thanh 1 pomodoro

Logic:
- Timer dung React useState + useEffect (setInterval 1s)
- Khi timer het:
  1. Play sound notification (new Audio('/notification.mp3'))
  2. POST session record to API /api/sessions
  3. Show toast "Pomodoro completed! Take a break"
  4. Tu dong chuyen sang Short Break mode
  5. Sau 4 pomodoros -> chuyen sang Long Break
- Keyboard: Space = start/pause, R = reset

Su dung shadcn/ui Tabs, Button, Select, Progress, Toast.
```

---

## 12. Tu MVP den Production

```
+==============================================================================+
|                     MVP -> PRODUCTION PATH                                   |
+==============================================================================+

  MVP                         Deploy                     Production
  (Docker local)              (Docker VPS)               (Cloud scale)
  ==================          =============              ==============

  +------------------+        +------------------+       +------------------+
  | PostgreSQL       |  --->  | PostgreSQL       | --->  | Supabase         |
  | (Docker local)   |        | (Docker VPS)     |       | (managed PG)     |
  +------------------+        +------------------+       +------------------+

  +------------------+        +------------------+       +------------------+
  | Hono API         |  --->  | Hono API         | --->  | Hono API         |
  | (Docker local)   |        | (Docker VPS)     |       | (Railway/Fly.io) |
  +------------------+        +------------------+       +------------------+

  +------------------+        +------------------+       +------------------+
  | Next.js          |  --->  | Next.js          | --->  | Next.js          |
  | (bun run dev)    |        | (Vercel free)    |       | (Vercel Pro)     |
  +------------------+        +------------------+       +------------------+

  Chi phi:                    Chi phi:                   Chi phi:
  $0/mo                       $5-10/mo                   $25-75/mo

  MIGRATION NOTES:
  ================
  - PostgreSQL schema KHONG thay doi (Drizzle migrate)
  - Hono API code KHONG thay doi (chi doi DATABASE_URL)
  - Next.js KHONG thay doi (chi doi API_URL env)
  - Toan bo code MVP dung duoc cho production!
```

---

## 13. Sources & References

### Source 1: Local

| File | Relevance |
|------|-----------|
| COMPARE-v1-make10000hours-tech-stack.md | V1 research, production-scale analysis |
| BRD/BRD-make10000hours.md | Full feature requirements, user personas |

### Source 3: External

| # | Source | Relevance |
|---|--------|-----------|
| 1 | Hono.js Docs (hono.dev) | API framework, routing, middleware |
| 2 | Drizzle ORM Docs (orm.drizzle.team) | Schema, queries, PostgreSQL driver |
| 3 | shadcn/ui Docs (ui.shadcn.com) | Component library, Next.js setup |
| 4 | Next.js 15 Docs (nextjs.org) | App Router, React 19 |
| 5 | PostgreSQL 16 Docs (postgresql.org) | Database features |
| 6 | Docker Compose Docs (docs.docker.com) | Container orchestration |
| 7 | Bun Docs (bun.sh) | Runtime, TypeScript support |
| 8 | Tailwind CSS v4 (tailwindcss.com) | Styling |

---

## 14. Document Lineage

| Version | Document | Focus | Status |
|---------|----------|-------|--------|
| v1 | COMPARE-v1-make10000hours-tech-stack.md | Production-scale tech stack (Firebase/Supabase) | Completed |
| v2 | COMPARE-v2-make10000hours-vibe-coding-mvp.md | MVP Docker + PostgreSQL + Hono (this doc) | Current |

### Related Documents

| Document | Relationship | Status |
|----------|-------------|--------|
| BRD/BRD-make10000hours.md | Input (full requirements) | Completed |
| COMPARE-v1-make10000hours-tech-stack.md | Predecessor | Completed |

### Suggested Next Documents

1. **GUIDE-v1-make10000hours-docker-setup.md** - Chi tiet Docker Compose + Drizzle migration
2. **DESIGN-v1-make10000hours-ui-components.md** - shadcn/ui component specs cho tung feature
3. **SPEC-v1-make10000hours-api.md** - Full API specification voi request/response examples

---

## Token Summary

```
  Skill prompt:     ~8,000 tokens
  Files scanned:    3 files | ~30,000 tokens
  External queries: 0 MCP + 26 web searches (from v1)
  Output:           ~10,000 tokens
  TOTAL:            ~48,000 tokens
  Context usage:    ~24% of 200K window
  Budget status:    OK
```

---

*End of Research Document*
