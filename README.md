# Make 10,000 Hours

Track your deliberate practice toward mastery. A full-stack productivity platform built with Next.js 16 and Supabase.

## Overview

Make 10,000 Hours helps users structure work into projects, break them into tasks, track focused time via Pomodoro/deep focus sessions, analyze productivity patterns, manage knowledge through notes, monitor browser habits, and get AI-powered coaching.

### Context

- **Previous stack:** Firebase + Hono.js/Bun + Drizzle ORM + PostgreSQL 16 + Docker Compose
- **Current rebuild:** Fresh start on Supabase (auth, DB, realtime, storage, edge functions) + Next.js 16
- **Solo developer project** — optimized for simplicity and maintainability
- **Strategy:** Full build then ship. No incremental releases. No data migration from Firebase.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16.2.1 (App Router, React 19, TypeScript, Turbopack) |
| UI | shadcn/ui (base-ui) + Tailwind CSS v4 |
| Auth | Supabase Auth (GoTrue) with @supabase/ssr cookie-based sessions |
| Database | PostgreSQL 16 via Supabase Cloud (Row Level Security on all tables) |
| Charts | Recharts |
| Validation | Zod |
| Icons | Lucide React |
| Dev environment | Supabase Cloud (free tier, Singapore region) |
| Production | Docker (multi-stage) + Nginx reverse proxy |

## Features

### Core (Phases 01-07)

| Feature | Description |
|---------|-------------|
| **Auth System** | Email/password signup/login, SSR session management via middleware, protected routes with redirect, profile settings (display name, timezone), email confirmation handling, AuthProvider context for client components |
| **Project Management** | CRUD with Zod validation, color-coded portfolio grid with stats (hours, sessions, tasks), create dialog with color picker (12 presets), project detail page with progress bar toward target hours, archive/unarchive, cascade delete |
| **Task Management** | CRUD within projects, status workflow state machine (todo → in_progress → pomodoro → completed/cancelled), priority badges (critical/high/medium/low), task detail slide-over sheet, inline status change via dropdown, sort by order |
| **Timer & Focus** | Pomodoro timer with SVG countdown ring, 4 session types (pomodoro/short break/long break/deep focus), drift-corrected countdown using wall clock (`Date.now()` delta), task selector linking sessions to tasks, auto-progression (work → break → work), session auto-saved to DB on complete/stop, configurable durations from user_preferences |
| **Analytics Dashboard** | 4 KPI cards (today's hours, focus streak, sessions today, avg session length), 30-day working history bar chart (Recharts), project breakdown donut chart, 4 DB functions for aggregation (daily stats, hourly distribution, project breakdown, focus streak) |

### Extensions (Phases 08-11)

| Feature | Description |
|---------|-------------|
| **Knowledge Management** | Notes CRUD, auto-save textarea editor (1.5s debounce), folder support (DB ready), pin/unpin toggle, note list with delete, back navigation |
| **Site Usage Tracking** | Web dashboard showing top domains aggregated by category (productive/neutral/distracting) for past 7 days. Chrome MV3 extension for data collection deferred. |
| **AI Assistant (Wind Agent)** | Chat UI with conversation list, message history, create/load conversations via Supabase client. Placeholder responses — Edge Function LLM integration deferred. |
| **PWA** | Web app manifest (`manifest.json`) with app name, theme color, icons config. Service worker + offline support deferred. |

### Production (Phase 12)

| Feature | Description |
|---------|-------------|
| **Docker** | Multi-stage Dockerfile (deps → build → runner), docker-compose with Next.js + Nginx services, standalone output enabled |
| **Nginx** | Reverse proxy config with WebSocket upgrade support, proper headers |

## Architecture

### Development

```
Browser --> Next.js 16 (localhost:3000) --> Supabase Cloud (free tier, Singapore)
                                              ├── Auth (GoTrue)
                                              ├── PostgreSQL (RLS)
                                              ├── Realtime
                                              ├── Storage
                                              └── Edge Functions
```

### Auth Flow

```
Login Form (Client) --> supabase.auth.signInWithPassword()
                          |
                          +--> GoTrue API --> JWT + refresh token
                          |
                          +--> Cookies set by @supabase/ssr

Every Request --> Middleware (middleware.ts)
                    |
                    +--> supabase.auth.getUser() validates JWT
                    +--> Refreshes expired tokens
                    +--> Redirects unauthenticated to /login
                    +--> Redirects authenticated away from /login, /register
```

### Timer State Machine

```
         IDLE  <-- initial
          │ start()
          v
       RUNNING  <----> PAUSED
          │              (pause/resume)
          │ remaining=0
          v
       FINISHED --> auto-start break or idle

  stop() from any state --> IDLE (saves partial session to DB)
```

## Project Structure

```
make10000hours/
├── web/                    # Next.js 16 app
│   ├── src/
│   │   ├── app/            # App Router pages
│   │   │   ├── (auth)/     # Login, register, auth actions
│   │   │   ├── analytics/  # Analytics dashboard
│   │   │   ├── assistant/  # AI chat interface
│   │   │   ├── auth/       # OAuth callback route
│   │   │   ├── notes/      # Notes list + editor
│   │   │   ├── projects/   # Portfolio + detail + task actions
│   │   │   ├── settings/   # Profile settings
│   │   │   ├── site-usage/ # Site usage dashboard
│   │   │   └── timer/      # Pomodoro timer
│   │   ├── components/
│   │   │   ├── analytics/  # kpi-cards, working-history-chart, project-breakdown-chart
│   │   │   ├── projects/   # project-card, create-project-dialog
│   │   │   ├── providers/  # auth-provider (AuthContext)
│   │   │   ├── tasks/      # task-list-view, task-detail-sheet, create-task-dialog, priority-badge, status-select
│   │   │   ├── timer/      # timer-ring, timer-controls, session-type-selector, task-selector
│   │   │   └── ui/         # shadcn/ui (button, card, dialog, input, label, sheet, sidebar, tabs, sonner, tooltip, etc.)
│   │   ├── hooks/          # use-timer.ts (core timer logic), use-mobile.ts
│   │   ├── lib/
│   │   │   ├── supabase/   # client.ts, server.ts, middleware.ts
│   │   │   ├── types/      # project.ts, task.ts
│   │   │   ├── validations/# project-schema.ts, task-schema.ts
│   │   │   ├── utils/      # task-status-transitions.ts
│   │   │   ├── format-duration.ts
│   │   │   └── utils.ts    # cn() utility
│   │   └── middleware.ts    # Auth + route protection
│   ├── public/             # manifest.json, static assets
│   └── next.config.ts      # output: "standalone"
├── supabase/               # Supabase CLI project
│   ├── migrations/         # 6 SQL migration files
│   ├── seed.sql            # Demo data (2 projects, 6 tasks, 10 sessions, 3 tags)
│   └── config.toml         # Linked to cloud project
├── extension/              # Chrome MV3 extension (future)
├── docker/                 # Production Docker (Dockerfile, compose, nginx)
├── .env.example            # Environment template
└── .gitignore
```

## Database Schema

14 tables with Row Level Security on all. 3 custom enums. 6 DB functions.

### Entity Relationship

```
profiles (1) ──< projects (1) ──< tasks (1) ──< sessions
  |                               |
  |                               +──< task_tags ──> tags
  |
  +──< folders (1) ──< notes
  |
  +──< site_usage_logs
  |    site_categories
  |
  +──< ai_conversations (1) ──< ai_messages
  |
  +──< ai_memories
  |
  +──< user_preferences
```

### Tables

| Table | Key Fields | Notes |
|-------|-----------|-------|
| `profiles` | display_name, timezone, locale | Auto-created via trigger on auth.users insert |
| `projects` | name, color, icon, target_hours, is_archived | UUID PK, FK cascade to profiles |
| `tasks` | title, status (enum), priority (enum), due_date, sort_order | Status: todo/in_progress/pomodoro/completed/cancelled |
| `sessions` | type (enum), planned_duration, actual_duration, is_completed | Types: pomodoro/short_break/long_break/deep_focus/manual |
| `tags` / `task_tags` | name, color / task_id, tag_id | Junction table, unique(user_id, name) |
| `folders` / `notes` | parent_id (recursive) / content_text, is_pinned | GIN index for full-text search |
| `site_usage_logs` | domain, category, duration_seconds | Indexed on (user_id, started_at) |
| `site_categories` | domain, category | Unique(user_id, domain) |
| `ai_conversations` / `ai_messages` | title / role, content | role CHECK: user/assistant/system |
| `ai_memories` | type, content, source | type CHECK: preference/fact/goal/pattern |
| `user_preferences` | pomodoro_duration, daily_goal_minutes, theme | Defaults: 25min work, 5min short, 15min long |

### Migrations Applied

1. `001_initial_schema.sql` — 3 enums, 14 tables, all indexes
2. `002_rls_policies.sql` — RLS enabled on all 14 tables (dynamic DO $$ loop for 10 user_id tables + manual policies for profiles, task_tags, ai_messages, user_preferences)
3. `003_triggers.sql` — `updated_at` auto-update on 7 tables + profile auto-creation trigger
4. `004_schema_fixes.sql` — `SET search_path = public` on SECURITY DEFINER, auto-create user_preferences on signup, UPDATE policy for ai_messages, index on task_tags(tag_id)
5. `005_project_stats_function.sql` — `get_projects_with_stats(p_user_id)` RPC with aggregated hours/sessions/tasks
6. `006_analytics_functions.sql` — `get_daily_stats()`, `get_hourly_distribution()`, `get_project_breakdown()`, `get_focus_streak()`

### RLS Policy Pattern

Every user-owned table:
```sql
SELECT/INSERT/UPDATE/DELETE WHERE user_id = auth.uid()
```

Junction tables (`task_tags`, `ai_messages`): ownership verified via EXISTS subquery on parent table.

## Routes

14 routes, all server-rendered on demand:

| Route | Auth | Components |
|-------|------|------------|
| `/login` | Public | Login form with useActionState, error display |
| `/register` | Public | Register form with email confirmation handling |
| `/auth/callback` | Public | OAuth code exchange with error redirect |
| `/` | Protected | Home page with nav links (Projects, Timer, Analytics, Settings) |
| `/projects` | Protected | Portfolio grid (ProjectCard), CreateProjectDialog, empty state |
| `/projects/[id]` | Protected | Stats cards, progress bar, TaskListView, CreateTaskDialog |
| `/timer` | Protected | TimerRing SVG, TimerControls, SessionTypeSelector, TaskSelector |
| `/analytics` | Protected | KpiCards, WorkingHistoryChart, ProjectBreakdownChart |
| `/notes` | Protected | Notes list with create/delete, pin indicators |
| `/notes/[id]` | Protected | Auto-save editor, title editing, pin toggle |
| `/site-usage` | Protected | Domain aggregation table by category |
| `/assistant` | Protected | Conversation list, chat messages, send input |
| `/settings/profile` | Protected | Display name + timezone form with revalidatePath |

## Getting Started

### Prerequisites

- Node.js 20+
- Supabase account ([supabase.com](https://supabase.com) — free tier)
- Supabase CLI (`npm install -g supabase`)

### Setup

```bash
# 1. Install dependencies
cd web && npm install

# 2. Configure environment
cp ../.env.example .env.local
# Edit .env.local — get credentials from supabase.com/dashboard → Settings → API:
#   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
#   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key (starts with eyJ...)
#   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key (starts with eyJ...)

# 3. Link and apply migrations
cd ..
npx supabase link --project-ref <your-project-ref>
npx supabase db push

# 4. Start dev server
cd web && npm run dev
# Open http://localhost:3000
```

### Demo Account

After creating a user in Supabase Dashboard (Authentication → Add User):
- **Email:** `demo@make10000hours.com`
- **Password:** `password123`

Then run seed: `npx supabase db seed`

The seed creates 2 projects, 6 tasks, 10 sessions, 3 tags, and user preferences.

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL (public, safe for client) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase anonymous key (public, safe for client) |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Server-only. NEVER prefix with NEXT_PUBLIC_ |

## Key Architecture Decisions

| Decision | Rationale |
|----------|-----------|
| **Supabase Cloud for dev** | Avoids running 13+ Docker services locally. Free tier sufficient for development. |
| **Flat repo (no monorepo tooling)** | Solo dev. `web/`, `extension/`, `supabase/` are independent. KISS. |
| **RLS over app-layer auth** | All authorization at DB level. No ORM needed. Supabase JS client carries user JWT. |
| **@supabase/ssr for auth** | Cookie-based sessions. `getUser()` (not `getSession()`) for security. Token refresh in middleware. |
| **Server Actions (no API routes)** | Forms submit directly to server actions. `useActionState` (React 19) for form state. |
| **Wall-clock timer** | `Date.now()` delta for drift correction, not `setInterval` decrement. Accurate within 1s over 25min. |
| **DB functions for analytics** | Heavy aggregation in PostgreSQL. `get_daily_stats()`, `get_focus_streak()`, etc. |
| **SECURITY DEFINER + SET search_path** | DB functions that need cross-table access use SECURITY DEFINER with explicit search_path for safety. |
| **No data migration** | Clean slate rebuild. Previous Firebase data was minimal. |

## Implementation Summary

All 12 phases implemented in a single session:

| # | Phase | Status | What Was Built |
|---|-------|--------|----------------|
| 01 | Infrastructure | Done | Next.js 16 scaffold, Supabase CLI link, shadcn/ui (13 components), env files |
| 02 | Database | Done | 14 tables, 3 enums, RLS, triggers, 4 migrations applied |
| 03 | Auth | Done | Login/register/logout, middleware protection, AuthProvider, profile settings |
| 04 | Projects | Done | CRUD actions, portfolio grid, stats DB function, create dialog, detail page |
| 05 | Tasks | Done | CRUD actions, status workflow, list view, detail sheet, priority badges |
| 06 | Timer | Done | useTimer hook, SVG ring, controls, session persistence, auto-progression |
| 07 | Analytics | Done | 4 DB functions, KPI cards, recharts bar + donut charts |
| 08 | Notes | Done | CRUD actions, auto-save editor, pin toggle, folder support |
| 09 | Site Usage | Done | Web dashboard (Chrome extension deferred) |
| 10 | AI Assistant | Done | Chat UI + conversation management (LLM integration deferred) |
| 11 | PWA | Done | Web app manifest |
| 12 | Production | Done | Dockerfile, docker-compose, nginx, standalone output |

**Build result:** 14 routes, 0 TypeScript errors, 6 migrations applied to Supabase Cloud.

## Deferred Features

| Feature | Current State | What's Needed |
|---------|--------------|---------------|
| Kanban drag-and-drop | List view only | @dnd-kit integration in task view |
| Realtime timer sync | Single-device | Supabase Realtime broadcast channels |
| Rich text editor | Textarea | TipTap/ProseMirror integration |
| Chrome extension | Dashboard only | Manifest V3 extension for tab tracking |
| AI responses | Chat UI only | Supabase Edge Function + LLM API key |
| Offline support | Manifest only | Service worker + IndexedDB |
| Self-hosted Supabase | Cloud only | Full Supabase Docker Compose stack |
| middleware → proxy | Deprecated warning | Migrate to Next.js 16 proxy convention |
