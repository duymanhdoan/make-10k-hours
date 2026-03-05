# PLAN-v1-make10000hours-implementation

> **Version:** 1.0 | **Date:** 2026-03-05 | **Author:** Wind Agent | **Status:** Draft

**Purpose:** Overview implementation plan to build all Make10000 Hours features from MVP to full platform

**Input Documents:**
- BRD/BRD-make10000hours.md (full requirements, 8 features, 3 personas)
- TECHSTACK-v1-make10000hours-vibe-coding-mvp.md (MVP stack decision)
- UI-v1-make10000hours-mvp-screens.md (7 MVP screens)

---

## Table of Contents

1. [Implementation Strategy Overview](#1-implementation-strategy-overview)
2. [Phase Map & Timeline](#2-phase-map--timeline)
3. [Phase 0: Infrastructure Setup](#3-phase-0-infrastructure-setup)
4. [Phase 1: MVP Core (3 Features)](#4-phase-1-mvp-core)
5. [Phase 2: Auth & User System](#5-phase-2-auth--user-system)
6. [Phase 3: Analytics & Insights](#6-phase-3-analytics--insights)
7. [Phase 4: Knowledge Management](#7-phase-4-knowledge-management)
8. [Phase 5: Site Usage Tracking](#8-phase-5-site-usage-tracking)
9. [Phase 6: Wind Agent (AI)](#9-phase-6-wind-agent-ai)
10. [Phase 7: Polish & Production](#10-phase-7-polish--production)
11. [Risk Assessment](#11-risk-assessment)
12. [Decision Log](#12-decision-log)
13. [Document Lineage](#13-document-lineage)

---

## 1. Implementation Strategy Overview

### Approach: Incremental Feature Delivery

```
+==============================================================================+
|                     IMPLEMENTATION STRATEGY                                   |
+==============================================================================+
|                                                                              |
|  PRINCIPLE: Build outward from the core                                      |
|  ========================================                                    |
|                                                                              |
|  Phase 0         Phase 1          Phase 2         Phase 3-6       Phase 7   |
|  INFRA            MVP CORE         AUTH            FEATURES        PROD      |
|  ========         ========         ====            ========        ====      |
|                                                                              |
|  Docker           Project Mgmt     Email/PW        Analytics       Deploy   |
|  PostgreSQL       Task Mgmt        Google OAuth     Notes           CI/CD   |
|  Hono API         Pomodoro Timer   Session mgmt     Site Tracking   Monitor |
|  Next.js          7 screens        User isolation   Wind Agent AI   Scale   |
|  shadcn/ui                         Multi-device                             |
|                                                                              |
|  |-1 day-|       |---5 days---|    |--3 days--|    |--10 days--|  |--3d--|  |
|                                                                              |
|  TOTAL ESTIMATED: ~22 working days (4-5 weeks)                              |
|                                                                              |
+==============================================================================+
```

### Why This Order?

```
+==============================================================================+
|                     FEATURE DEPENDENCY CHAIN                                  |
+==============================================================================+

  Phase 0: Infrastructure (foundation for everything)
       |
       v
  Phase 1: MVP Core (Project + Task + Timer)
       |   Core data model: Project -> Task -> Session
       |   These 3 features are interdependent
       |
       v
  Phase 2: Auth & User System
       |   Must exist before multi-user features
       |   Adds userId FK to all tables
       |
       +--------+--------+--------+
       |        |        |        |
       v        v        v        v
  Phase 3   Phase 4   Phase 5   Phase 6
  Analytics  Notes    Site Use   AI Agent
  (reads     (new     (browser   (reads all
   sessions)  entity)  extension)  data)

  All Phase 3-6 features are INDEPENDENT of each other.
  They can be built in any order or in parallel.

       |        |        |        |
       +--------+--------+--------+
       |
       v
  Phase 7: Polish & Production Deploy
```

---

## 2. Phase Map & Timeline

### Overview Timeline

```
+==============================================================================+
|                     IMPLEMENTATION TIMELINE                                   |
+==============================================================================+

  Week 1                Week 2              Week 3-4            Week 5
  ====================  ==================  ==================  ============

  Phase 0 (Day 0)       Phase 2 (Day 6-8)   Phase 3 (Day 9-11)  Phase 7
  - Docker Compose       - Firebase Auth      - Activity analytics  - Deploy
  - DB + API scaffold    - User model         - Work metrics        - CI/CD
  - Next.js + shadcn     - Session tokens     - Focus analytics     - Monitoring
                         - Route protection    - Dashboard

  Phase 1 (Day 1-5)                          Phase 4 (Day 12-14)
  - Day 1: Layout +      [Auth gates all     - Notes CRUD
    Project CRUD           subsequent          - Folder structure
  - Day 2: Task CRUD      features]           - Notion integration
    + status workflow
  - Day 3: Pomodoro                          Phase 5 (Day 15-17)
    timer + sessions                          - Browser extension
  - Day 4: Polish +                           - Site categorization
    project stats                             - Productivity scoring
  - Day 5: Session
    history + responsive                     Phase 6 (Day 18-20)
                                              - Wind Agent AI
                                              - Memory system
                                              - Task orchestration
```

### Feature-to-Phase Mapping

| BRD Feature | Phase | Priority | Screens | Effort |
|-------------|-------|----------|---------|--------|
| 3.1 Project Management | Phase 1 | P0 | S1, S2, S3 | 2 days |
| 3.2 Task Management | Phase 1 | P0 | S4, S5 | 2 days |
| 3.3 Time Tracking (Sessions) | Phase 1 | P0 | part of S5, S6 | 1 day |
| 3.4 Focus & Deep Work (Pomodoro) | Phase 1 | P0 | S6, S7 | 1 day |
| Auth & User System | Phase 2 | P0 | Login, Register | 3 days |
| 3.5 Analytics & Insights | Phase 3 | P1 | Dashboard, Charts | 3 days |
| 3.6 Knowledge Management | Phase 4 | P1 | Notes, Folders | 3 days |
| 3.7 Site Usage Tracking | Phase 5 | P2 | Extension popup | 3 days |
| 3.8 Wind Agent (AI) | Phase 6 | P2 | Chat panel | 3 days |
| Production Deploy | Phase 7 | P0 | - | 3 days |

---

## 3. Phase 0: Infrastructure Setup

**Duration:** 1 day (Day 0)
**Goal:** Working dev environment with database, API, and frontend shell

### Tasks

| # | Task | Detail | Output |
|---|------|--------|--------|
| 0.1 | Create project structure | Monorepo: `/api`, `/frontend`, `docker-compose.yml` | Directory tree |
| 0.2 | Docker Compose setup | PostgreSQL 16 + Hono API containers | `docker-compose.yml` |
| 0.3 | API scaffolding | Hono.js + Bun + Drizzle ORM, health check route | `api/src/index.ts` |
| 0.4 | Database schema | Drizzle schema for projects, tasks, sessions | `api/src/db/schema.ts` |
| 0.5 | Run migrations | `drizzle-kit push` to create tables | Tables in PostgreSQL |
| 0.6 | Frontend init | Next.js 15 + shadcn/ui + Tailwind v4 + Lucide | `frontend/` |
| 0.7 | API client | Fetch wrapper for frontend-to-API calls | `frontend/src/lib/api.ts` |
| 0.8 | Verify end-to-end | `docker compose up` + `bun run dev` + health check | Working stack |

### Project Structure

```
make10000hours-app/
+-- docker-compose.yml
+-- api/
|   +-- Dockerfile
|   +-- package.json
|   +-- drizzle.config.ts
|   +-- src/
|       +-- index.ts              # Hono app entry + CORS
|       +-- db/
|       |   +-- index.ts          # Drizzle client
|       |   +-- schema.ts         # Table definitions
|       +-- routes/
|           +-- projects.ts
|           +-- tasks.ts
|           +-- sessions.ts
+-- frontend/
    +-- package.json
    +-- src/
        +-- app/
        |   +-- layout.tsx
        |   +-- page.tsx
        |   +-- projects/
        |   +-- tasks/
        |   +-- timer/
        +-- components/
        |   +-- ui/               # shadcn/ui
        |   +-- layout/
        |   +-- projects/
        |   +-- tasks/
        |   +-- timer/
        +-- lib/
            +-- api.ts
            +-- utils.ts
```

### Database Schema (Phase 0 — MVP)

```
+==============================================================================+
|                     PHASE 0 DATABASE (3 Tables)                              |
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

  NOTE: No userId yet — added in Phase 2 (Auth)
```

### Definition of Done (Phase 0)

- [ ] `docker compose up -d` starts PostgreSQL + API
- [ ] `GET http://localhost:3001/api/health` returns `{ status: "ok" }`
- [ ] `bun run dev` starts Next.js on localhost:3000
- [ ] shadcn/ui components installed and rendering
- [ ] Database tables created via Drizzle push

---

## 4. Phase 1: MVP Core

**Duration:** 5 days (Day 1-5)
**Goal:** 3 working features with 7 screens, connected to real database

### Day 1: App Layout + Project Management

**Morning (4h): Layout + Project List**

| # | Task | shadcn/ui Components | Screen |
|---|------|---------------------|--------|
| 1.1 | App layout shell | Custom navbar | Layout |
| 1.2 | Navigation bar | `Button` links: Projects, Tasks, Timer | Layout |
| 1.3 | Project list page `/projects` | `Card`, grid layout | S1 |
| 1.4 | Project card component | `Card` + color dot + stats | S1 |
| 1.5 | Empty state | Dashed border card | S1 |

**Afternoon (4h): Project CRUD + API**

| # | Task | API Endpoint | Screen |
|---|------|-------------|--------|
| 1.6 | API: Project CRUD routes | GET/POST/PUT/DELETE `/api/projects` | - |
| 1.7 | Create project dialog | POST `/api/projects` | S2 |
| 1.8 | Color picker (6 colors) | - | S2 |
| 1.9 | Edit project dialog | PUT `/api/projects/:id` | S2 |
| 1.10 | Archive project | DELETE `/api/projects/:id` | S1 |
| 1.11 | Connect frontend to API | `fetch()` + state management | S1 |

### Day 2: Task Management

**Morning (4h): Task List + CRUD**

| # | Task | API Endpoint | Screen |
|---|------|-------------|--------|
| 2.1 | Project detail page `/projects/[id]` | GET `/api/projects/:id` | S3 |
| 2.2 | Task list component | GET `/api/projects/:id/tasks` | S3 |
| 2.3 | Create task dialog | POST `/api/projects/:id/tasks` | S3 |
| 2.4 | API: Task CRUD routes | GET/POST/PUT/DELETE | - |

**Afternoon (4h): Status Workflow + Filters**

| # | Task | Detail | Screen |
|---|------|--------|--------|
| 2.5 | Status badge (todo/doing/done) | `Badge` with color variants | S3, S4 |
| 2.6 | Status toggle (click to cycle) | PUT `/api/tasks/:id` | S3, S4 |
| 2.7 | Priority badge (low/medium/high) | `Badge` with color coding | S3, S4 |
| 2.8 | Filter tabs (All/Todo/Doing/Done) | `Tabs` component | S4 |
| 2.9 | Search by title | `Input` with filter | S4 |
| 2.10 | Today's Work page `/tasks` | Show all tasks across projects | S4 |

### Day 3: Pomodoro Timer

**Morning (4h): Timer UI**

| # | Task | Detail | Screen |
|---|------|--------|--------|
| 3.1 | Timer page `/timer` | Center layout | S6 |
| 3.2 | Circular countdown (SVG ring) | 250px, MM:SS display | S6 |
| 3.3 | Mode tabs | Pomodoro 25m / Short Break 5m / Long Break 15m | S6 |
| 3.4 | Start / Pause / Reset buttons | `Button` primary/secondary | S6 |
| 3.5 | Timer logic | `useState` + `useEffect` + `setInterval` | S6 |

**Afternoon (4h): Timer Integration**

| # | Task | Detail | Screen |
|---|------|--------|--------|
| 3.6 | Task selector dropdown | Fetch doing tasks, `Select` | S6 |
| 3.7 | Auto-record session on complete | POST `/api/sessions` | S6 |
| 3.8 | Sound notification | `new Audio()` on timer end | S6 |
| 3.9 | Keyboard shortcuts | Space = start/pause, R = reset | S6 |
| 3.10 | Pomodoro counter | 4 dots, long break after 4 | S6 |
| 3.11 | API: Session routes | POST `/api/sessions`, GET recent | - |

### Day 4: Polish + Stats

| # | Task | Detail | Screen |
|---|------|--------|--------|
| 4.1 | Project stats on cards | Task count, hours, completion % | S1 |
| 4.2 | Project stats API | GET `/api/projects/:id/stats` | - |
| 4.3 | Progress bar on project detail | Task completion percentage | S3 |
| 4.4 | Time breakdown on project detail | Pomodoro sessions + total time | S3 |
| 4.5 | Dark mode toggle | `next-themes` provider | Layout |

### Day 5: Session History + Responsive

| # | Task | Detail | Screen |
|---|------|--------|--------|
| 5.1 | Task detail page `/tasks/[id]` | Task info + session log | S5 |
| 5.2 | Session history table | `Table` with duration, time, status | S5 |
| 5.3 | Time summary card | Total time, sessions, avg, success rate | S5 |
| 5.4 | Focus dashboard | Stats cards + time breakdown | S7 |
| 5.5 | Responsive layout | Mobile nav, grid breakpoints | All |
| 5.6 | Loading states | Skeleton loaders for cards and lists | All |
| 5.7 | Error handling | Toast notifications for API errors | All |

### Definition of Done (Phase 1)

- [ ] 7 screens all functional and connected to API
- [ ] CRUD operations work for projects, tasks, sessions
- [ ] Pomodoro timer counts down, records sessions, plays sound
- [ ] Status workflow: todo -> doing -> done with click toggle
- [ ] Project stats show real data from sessions table
- [ ] Responsive on desktop (1440px) and mobile (375px)
- [ ] Dark mode working

---

## 5. Phase 2: Auth & User System

**Duration:** 3 days (Day 6-8)
**Goal:** User registration, login, and data isolation per user

### Architecture Decision

```
+==============================================================================+
|                     AUTH ARCHITECTURE                                         |
+==============================================================================+

  Option A: Firebase Auth (BRD spec)      Option B: Custom Auth (MVP simpler)
  ================================        =================================

  + Managed, secure                       + No external dependency
  + OAuth ready (Google, GitHub)           + Full control
  + JWT tokens built-in                   + Simpler to understand
  - Firebase SDK dependency               - Must implement security
  - Vendor lock-in                        - No OAuth without extra work

  RECOMMENDATION: Option B for MVP (custom JWT auth with Hono middleware)
  Migrate to Firebase Auth in Phase 7 if needed for OAuth
```

### Tasks

| Day | # | Task | Detail |
|-----|---|------|--------|
| 6 | 2.1 | Add `users` table | id, email, password_hash, display_name, timezone, created_at |
| 6 | 2.2 | Add `userId` FK to all tables | projects, tasks, sessions all get userId |
| 6 | 2.3 | Register endpoint | POST `/api/auth/register` — hash password (bcrypt) |
| 6 | 2.4 | Login endpoint | POST `/api/auth/login` — return JWT token |
| 7 | 2.5 | Auth middleware (Hono) | Verify JWT on all `/api/*` routes |
| 7 | 2.6 | Scope queries by userId | All CRUD queries filter by `userId` |
| 7 | 2.7 | Login page `/login` | Email + password form |
| 7 | 2.8 | Register page `/register` | Email + password + display name |
| 8 | 2.9 | Auth context (React) | Store token, user info, logout |
| 8 | 2.10 | Route protection | Redirect to `/login` if not authenticated |
| 8 | 2.11 | User profile dropdown | Display name, logout button |
| 8 | 2.12 | Token refresh logic | Auto-refresh before expiry |

### Database Migration

```
  Phase 0 Schema                    Phase 2 Schema
  ==============                    ==============

  projects                          projects
  + id                              + id
  + name                            + name
                                    + user_id (FK) <-- NEW
  + ...                             + ...

  tasks                             tasks
  + id                              + id
                                    + user_id (FK) <-- NEW
  + ...                             + ...

  sessions                          sessions
  + id                              + id
                                    + user_id (FK) <-- NEW
  + ...                             + ...

                                    users          <-- NEW TABLE
                                    + id
                                    + email
                                    + password_hash
                                    + display_name
                                    + timezone
                                    + created_at
```

### Definition of Done (Phase 2)

- [ ] Users can register with email/password
- [ ] Users can login and receive JWT token
- [ ] All API routes require valid token
- [ ] Each user sees only their own data
- [ ] Unauthorized access returns 401
- [ ] Token persists across page refreshes (localStorage)

---

## 6. Phase 3: Analytics & Insights

**Duration:** 3 days (Day 9-11)
**BRD Reference:** Feature 3.5 Analytics & Insights System

### Feature Scope

```
+==============================================================================+
|                     ANALYTICS FEATURE SCOPE                                   |
+==============================================================================+

  BRD Section              MVP Scope                   Deferred
  ===========              =========                   ========

  3.4.1 Activity           Daily activity summary       Heatmap calendar
        Analytics          Sessions/day chart           Week-over-week
                           Most active time-of-day

  3.4.2 Work Metrics       Total time (day/week/month)  Deep work tracking
                           Session count + avg length   Streak calculation
                           Completion rate

  3.4.3 Productivity       Time-of-day breakdown        Energy patterns
        Patterns           Session duration chart        Break correlation

  3.4.4 Focus Analytics    Pomodoro stats summary       Deep focus vs pomo
                           Completion rate               Quality metrics

  3.4.5 Project            Time by project (pie chart)  Priority alignment
        Distribution       Task completion by project

  3.4.6 Dashboard          Unified overview page         Cross-metric
                           3 KPI cards + 2 charts        correlation
```

### Tasks

| Day | # | Task | Detail |
|-----|---|------|--------|
| 9 | 3.1 | Analytics API endpoints | GET `/api/analytics/overview`, `/daily`, `/by-project` |
| 9 | 3.2 | SQL aggregation queries | SUM, AVG, COUNT with date filters via Drizzle |
| 9 | 3.3 | Analytics dashboard page `/analytics` | New nav item |
| 10 | 3.4 | KPI summary cards | Total hours, sessions, completion rate, streak |
| 10 | 3.5 | Time by project chart | Horizontal bar chart or pie (lightweight lib) |
| 10 | 3.6 | Daily activity chart | Sessions per day for last 30 days |
| 11 | 3.7 | Time-of-day breakdown | Bar chart: hours 0-23 |
| 11 | 3.8 | Session duration distribution | Short/medium/long breakdown |
| 11 | 3.9 | Date range selector | Last 7d / 30d / 90d / custom |
| 11 | 3.10 | Update Focus Dashboard (S7) | Connect to real analytics API |

### New API Endpoints

```
  GET /api/analytics/overview?days=30
      Response: { totalMinutes, totalSessions, completionRate, streak,
                  avgSessionLength, mostActiveDay, activeDays }

  GET /api/analytics/daily?days=30
      Response: [{ date, sessions, minutes, tasksCompleted }]

  GET /api/analytics/by-project?days=30
      Response: [{ projectId, name, color, minutes, sessions, tasksDone }]

  GET /api/analytics/hourly?days=30
      Response: [{ hour, minutes, sessions }]  (0-23)
```

### Chart Library Decision

| Option | Size | Effort | Quality |
|--------|------|--------|---------|
| recharts | 170KB | Low | High |
| chart.js + react-chartjs-2 | 200KB | Low | High |
| Custom SVG | 0KB | High | Medium |
| shadcn/ui charts (built-in) | 0KB | Low | Good |

> **Recommendation:** Use `recharts` — widely used, good React integration, Claude generates it well.

### Definition of Done (Phase 3)

- [ ] Analytics dashboard shows real aggregated data
- [ ] 3 KPI cards with live values
- [ ] At least 2 interactive charts (project distribution + daily activity)
- [ ] Date range filtering works
- [ ] Focus Dashboard (S7) uses analytics API

---

## 7. Phase 4: Knowledge Management

**Duration:** 3 days (Day 12-14)
**BRD Reference:** Feature 3.8 Knowledge Management System

### Feature Scope

```
  BRD Section              MVP Scope                   Deferred
  ===========              =========                   ========

  3.6.1 Internal Notes     Note CRUD                   Full rich text
                           Folder structure             Markdown editor
                           Plain text + basic format    Auto-save
                           Note-task association         Search

  3.6.2 Notion Integration Page listing (read-only)    Advanced queries
                           Page content reading         Property filters
```

### Tasks

| Day | # | Task | Detail |
|-----|---|------|--------|
| 12 | 4.1 | Add `folders` + `notes` tables | Drizzle schema migration |
| 12 | 4.2 | Folder CRUD API | GET/POST/PUT/DELETE `/api/folders` |
| 12 | 4.3 | Note CRUD API | GET/POST/PUT/DELETE `/api/notes` |
| 12 | 4.4 | Notes sidebar | Folder tree + note list |
| 13 | 4.5 | Notes page `/notes` | Two-panel: sidebar + editor |
| 13 | 4.6 | Note editor | `Textarea` with basic formatting (or Tiptap) |
| 13 | 4.7 | Note-task association | Optional `taskId` FK, link from task detail |
| 14 | 4.8 | Notion OAuth setup | Register Notion integration |
| 14 | 4.9 | Notion page listing | GET `/api/notion/pages` (proxy) |
| 14 | 4.10 | Notion page viewer | Read-only content display |

### Database Addition

```
  +------------------+       +------------------+
  |    folders       |       |     notes        |
  |------------------|       |------------------|
  | id (PK, uuid)    |--1:N->| id (PK, uuid)    |
  | user_id (FK)     |       | folder_id (FK)   |
  | name             |       | user_id (FK)     |
  | parent_id (FK)   |       | title            |
  | created_at       |       | content          |
  +------------------+       | task_id (FK)     |  (optional)
                              | created_at       |
                              | updated_at       |
                              +------------------+
```

### Definition of Done (Phase 4)

- [ ] Users can create folders and organize notes
- [ ] Notes support plain text editing with save
- [ ] Notes can be linked to tasks
- [ ] Notion pages listed via API (read-only)
- [ ] Basic Notion page content viewable

---

## 8. Phase 5: Site Usage Tracking

**Duration:** 3 days (Day 15-17)
**BRD Reference:** Feature 3.7 Site Usage & Productivity Tracking

### Feature Scope

```
  BRD Section              MVP Scope                   Deferred
  ===========              =========                   ========

  3.5.1 Site Monitoring    Extension tracks active tab  Multi-browser
                           Logs domain + time spent     Subdomain handling

  3.5.2 Productivity       Category DB (prod/neu/dist)  ML classification
        Scoring            Score calculation             Custom categories
                           Daily averages

  3.5.3 Usage Analytics    Daily summary                Trend analysis
                           Category breakdown            Correlation engine
                           Top sites list
```

### Tasks

| Day | # | Task | Detail |
|-----|---|------|--------|
| 15 | 5.1 | Add `site_usage` table | domain, category, duration_ms, date, userId |
| 15 | 5.2 | Site usage API | POST `/api/site-usage/log`, GET `/api/site-usage/daily` |
| 15 | 5.3 | Category database | JSON mapping: domain -> productive/neutral/distracting |
| 15 | 5.4 | Chrome extension manifest | Chrome MV3, permissions: tabs, activeTab |
| 16 | 5.5 | Extension background script | Track active tab, log every 30s |
| 16 | 5.6 | Extension popup UI | Current score, time tracked today |
| 16 | 5.7 | Extension -> API sync | POST batched site usage data |
| 17 | 5.8 | Site usage dashboard | `/analytics/sites` — category breakdown |
| 17 | 5.9 | Top sites list | Sorted by time, with category badges |
| 17 | 5.10 | Productivity score on analytics | Integrate with Phase 3 dashboard |

### Extension Architecture

```
  Chrome Extension (MV3)
  +----------------------------------------------------------+
  |                                                           |
  |  background.js (Service Worker)                          |
  |  +-----------------------------------------------------+ |
  |  | - chrome.tabs.onActivated listener                   | |
  |  | - Track active tab URL + time                        | |
  |  | - Buffer logs, send batch every 60s                  | |
  |  | - POST /api/site-usage/log                          | |
  |  +-----------------------------------------------------+ |
  |                                                           |
  |  popup.html / popup.js                                   |
  |  +-----------------------------------------------------+ |
  |  | - Today's productivity score                         | |
  |  | - Time tracked: Xh Ym                                | |
  |  | - Category breakdown (pie)                           | |
  |  | - Link to full dashboard                             | |
  |  +-----------------------------------------------------+ |
  |                                                           |
  +----------------------------------------------------------+
            |
            | POST /api/site-usage/log
            | Authorization: Bearer {jwt}
            v
  +----------------------------------------------------------+
  |  Hono API Server                                          |
  |  - Validate JWT                                           |
  |  - Classify domain -> category                            |
  |  - Store to site_usage table                              |
  +----------------------------------------------------------+
```

### Definition of Done (Phase 5)

- [ ] Chrome extension installed and tracking active tab
- [ ] Site usage data flowing to database
- [ ] Domains categorized as productive/neutral/distracting
- [ ] Daily productivity score calculated
- [ ] Site usage visible on analytics dashboard

---

## 9. Phase 6: Wind Agent (AI)

**Duration:** 3 days (Day 18-20)
**BRD Reference:** Feature 3.7 AI Assistant System

### Feature Scope

```
  BRD Section              MVP Scope                   Deferred
  ===========              =========                   ========

  3.7.1 Personalization    Timezone awareness           Preference learning
                           Basic memory (key-value)     Long-term context

  3.7.2 Task Management    Search tasks by keyword      Bulk operations
                           Move task to today's work     Auto-scheduling
                           Update task status

  3.7.3 Analytics          Summarize project stats      Pattern recognition
                           Daily productivity summary    Predictive insights

  3.7.4 Guidance           Basic coaching tips           Habit building
                           Context-aware responses       Multi-language
```

### Tasks

| Day | # | Task | Detail |
|-----|---|------|--------|
| 18 | 6.1 | Add `memories` table | userId, key, value, context, created_at |
| 18 | 6.2 | LLM integration | Claude API or OpenAI — chat completion endpoint |
| 18 | 6.3 | Chat API endpoint | POST `/api/agent/chat` with tool-use support |
| 18 | 6.4 | Define agent tools | search_tasks, update_task, get_analytics, save_memory |
| 19 | 6.5 | Chat panel UI | Slide-out panel or `/agent` page |
| 19 | 6.6 | Message history | Display conversation with user/assistant roles |
| 19 | 6.7 | Tool execution | Agent calls tools, results shown in chat |
| 20 | 6.8 | System prompt | Productivity coach persona with user context |
| 20 | 6.9 | Memory read/write | Agent can store and recall user preferences |
| 20 | 6.10 | Quick actions | "What should I work on?" "Summarize my day" |

### Agent Architecture

```
+==============================================================================+
|                     WIND AGENT ARCHITECTURE                                   |
+==============================================================================+

  User                    Chat API                 LLM (Claude)
    |                        |                         |
    | "What should I         |                         |
    |  work on today?"       |                         |
    |----------------------->|                         |
    |                        | Build context:           |
    |                        | - User timezone          |
    |                        | - User memories          |
    |                        | - Available tools        |
    |                        |------------------------>|
    |                        |                         |
    |                        |    Tool call:            |
    |                        |    search_tasks({        |
    |                        |      status: "todo"     |
    |                        |    })                    |
    |                        |<------------------------|
    |                        |                         |
    |                        | Execute tool locally     |
    |                        | Return results           |
    |                        |------------------------>|
    |                        |                         |
    |                        |    "Based on your 5     |
    |                        |     todo tasks, I       |
    |                        |     recommend..."       |
    |                        |<------------------------|
    |                        |                         |
    | AI response with        |                         |
    | task recommendations   |                         |
    |<-----------------------|                         |
```

### Definition of Done (Phase 6)

- [ ] Chat panel opens and user can type messages
- [ ] Agent can search tasks, read analytics, update task status
- [ ] Agent remembers user preferences across sessions
- [ ] Basic coaching responses ("What should I work on?")
- [ ] System prompt includes user timezone and context

---

## 10. Phase 7: Polish & Production

**Duration:** 3 days (Day 21-23)
**Goal:** Production-ready deployment with monitoring

### Tasks

| Day | # | Task | Detail |
|-----|---|------|--------|
| 21 | 7.1 | Production Docker config | Multi-stage build, env vars, secrets |
| 21 | 7.2 | Environment configuration | `.env.production`, `DATABASE_URL`, `JWT_SECRET` |
| 21 | 7.3 | API rate limiting | Hono middleware: 100 req/min |
| 21 | 7.4 | Input validation | Zod schemas on all API endpoints |
| 22 | 7.5 | Deploy database | Supabase (managed PG) or Docker VPS |
| 22 | 7.6 | Deploy API | Railway / Fly.io / Docker VPS |
| 22 | 7.7 | Deploy frontend | Vercel (free tier) |
| 22 | 7.8 | Domain + HTTPS | Custom domain, SSL certificate |
| 23 | 7.9 | Health monitoring | Uptime check, error alerting |
| 23 | 7.10 | Database backups | Automated daily backup |
| 23 | 7.11 | Performance audit | Lighthouse score, API response times |
| 23 | 7.12 | Documentation | README.md with setup instructions |

### Deployment Architecture

```
+==============================================================================+
|                     PRODUCTION DEPLOYMENT                                     |
+==============================================================================+

  Users (Browser)
       |
       | HTTPS
       v
  +------------------+     +------------------+     +------------------+
  | Vercel           |     | Railway/Fly.io   |     | Supabase         |
  |                  |     |                  |     |                  |
  | Next.js          |---->| Hono.js API      |---->| PostgreSQL       |
  | (Static + SSR)   | API | (Docker)         | SQL | (Managed)        |
  |                  |     |                  |     |                  |
  | $0/mo (free)     |     | $5-10/mo         |     | $0 (free tier)   |
  +------------------+     +------------------+     +------------------+

  Total monthly cost: $5-10

  ENVIRONMENT VARIABLES:
  ======================
  Frontend:  NEXT_PUBLIC_API_URL=https://api.make10000hours.com
  API:       DATABASE_URL=postgres://...
             JWT_SECRET=...
             CORS_ORIGIN=https://app.make10000hours.com
  Database:  Managed by Supabase
```

### Definition of Done (Phase 7)

- [ ] App accessible at production URL (HTTPS)
- [ ] All features working in production
- [ ] Database backups configured
- [ ] API rate limiting active
- [ ] Input validation on all endpoints
- [ ] Lighthouse performance score > 80

---

## 11. Risk Assessment

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Scope creep (adding features mid-phase) | High | Medium | Stick to phase scope, defer to next phase |
| Auth complexity slows Phase 2 | Medium | High | Start with simple JWT, skip OAuth for MVP |
| Notion API rate limits | Medium | Low | Cache responses, read-only is simpler |
| Chrome extension store review delay | Medium | Medium | Side-load for development, submit early |
| LLM API costs (Phase 6) | Low | Medium | Use Claude Haiku for low cost, rate limit |
| Database migration issues | Low | High | Use Drizzle push (schema-first), backup before migration |
| Performance at scale | Low | Medium | PostgreSQL handles MVP scale easily, optimize later |

---

## 12. Decision Log

| # | Decision | Options Considered | Chosen | Rationale |
|---|----------|-------------------|--------|-----------|
| D1 | Auth approach | Firebase Auth vs Custom JWT | Custom JWT | Simpler for MVP, no vendor dependency |
| D2 | Chart library | recharts vs chart.js vs custom SVG | recharts | Best React integration, Claude generates well |
| D3 | Note editor | Plain textarea vs Tiptap vs Slate | Tiptap (deferred) | Start with textarea, upgrade later |
| D4 | AI provider | Claude API vs OpenAI | Claude API | Better tool-use support, project alignment |
| D5 | Deploy target | Docker VPS vs Cloud services | Cloud mix | Vercel (free FE) + Railway (cheap API) + Supabase (free DB) |
| D6 | Extension platform | Chrome-only vs multi-browser | Chrome first | 65%+ market share, others later |

---

## 13. Document Lineage

| Version | Document | Focus | Status |
|---------|----------|-------|--------|
| v1 | COMPARE-v1-make10000hours-tech-stack.md | Production-scale tech comparison | Completed |
| v1 | TECHSTACK-v1-make10000hours-vibe-coding-mvp.md | MVP stack selection | Completed |
| v1 | UI-v1-make10000hours-mvp-screens.md | 7 MVP screen designs | Completed |
| v1 | PLAN-v1-make10000hours-implementation.md | Implementation plan (this doc) | Current |

### Related Documents

| Document | Relationship | Status |
|----------|-------------|--------|
| BRD/BRD-make10000hours.md | Input — full requirements | Completed |
| TECHSTACK-v1-make10000hours-vibe-coding-mvp.md | Input — tech stack | Completed |
| UI-v1-make10000hours-mvp-screens.md | Input — screen designs | Completed |

### Suggested Next Documents

| Document | Purpose |
|----------|---------|
| GUIDE-v1-make10000hours-docker-setup.md | Step-by-step Docker + Drizzle setup guide |
| SPEC-v1-make10000hours-api.md | Full API specification with request/response examples |
| DESIGN-v1-make10000hours-data-model.md | Complete database schema for all phases |

---

## Summary

```
+==============================================================================+
|                     PLAN SUMMARY                                              |
+==============================================================================+

  Phase    Feature                  Duration    Effort    Priority
  -----    -------                  --------    ------    --------
  0        Infrastructure Setup     1 day       Low       P0
  1        MVP Core (3 features)    5 days      High      P0
  2        Auth & User System       3 days      Medium    P0
  3        Analytics & Insights     3 days      Medium    P1
  4        Knowledge Management     3 days      Medium    P1
  5        Site Usage Tracking      3 days      High      P2
  6        Wind Agent (AI)          3 days      High      P2
  7        Polish & Production      3 days      Medium    P0
  -----    -------                  --------    ------    --------
  TOTAL                             ~24 days    -         -

  MILESTONES:
  ===========
  Day 0:   Dev environment working
  Day 5:   MVP demo-able (3 features, 7 screens)
  Day 8:   Multi-user with auth
  Day 11:  Analytics dashboard live
  Day 20:  All 8 features complete
  Day 23:  Production deployed

+==============================================================================+
```

---

*End of Implementation Plan*
