# UI-WORKFLOW-v1-make10000hours-mvp-features

> **Version:** 1.0 | **Date:** 2026-03-05 | **Author:** Wind Agent | **Status:** Draft

**Purpose:** Define business workflows, UI process flows, and screen navigation for the 3 MVP features (Project Management, Task Management, Pomodoro Timer)

**Input Documents:**
- BRD/BRD-make10000hours.md (full requirements, personas, state machines)
- PLAN-v1-make10000hours-implementation.md (8-phase implementation plan)
- UI-v1-make10000hours-mvp-screens.md (7 screen wireframes)

---

## Table of Contents

1. [End-User Workflow Overview](#1-end-user-workflow-overview)
2. [Feature 1: Project Management Workflow](#2-feature-1-project-management-workflow)
3. [Feature 2: Task Management Workflow](#3-feature-2-task-management-workflow)
4. [Feature 3: Pomodoro Timer Workflow](#4-feature-3-pomodoro-timer-workflow)
5. [Cross-Feature Navigation Map](#5-cross-feature-navigation-map)
6. [Screen Transition Matrix](#6-screen-transition-matrix)
7. [User Journey: Complete Daily Workflow](#7-user-journey-complete-daily-workflow)
8. [Implementation Order & Dependencies](#8-implementation-order--dependencies)
9. [Document Lineage](#9-document-lineage)

---

## 1. End-User Workflow Overview

### 1.1 Daily Workflow Pattern (3 Personas)

```
+==============================================================================+
|                     END-USER DAILY WORKFLOW                                   |
+==============================================================================+
|                                                                              |
|  ORGANIZE              PLAN                EXECUTE             REVIEW        |
|  (Projects)            (Tasks)             (Timer)             (Stats)       |
|  ==========            ======              =======             ======        |
|                                                                              |
|  1. Open app           3. Pick tasks       5. Start            7. Check      |
|  2. Review projects       for today           Pomodoro            project    |
|     + stats            4. Set priorities   6. Complete             stats     |
|                                               session                       |
|                                                                              |
|  S1: Project List      S4: Today's Work    S6: Timer           S3: Detail   |
|  S2: Create Modal      S3: Project Detail  S7: Dashboard       S7: Dash     |
|                        S5: Task Detail                                       |
|                                                                              |
|  PERSONA FOCUS:                                                              |
|  Skill Builder -----> Heavy on Projects + Stats tracking                    |
|  Knowledge Worker ---> Heavy on Tasks + Timer (deep work)                   |
|  Productivity -------> Heavy on Timer + Dashboard (streaks)                 |
|                                                                              |
+==============================================================================+
```

### 1.2 Feature Relationship (Business Logic)

```
+==============================================================================+
|                     FEATURE RELATIONSHIP MODEL                               |
+==============================================================================+

  PROJECT MANAGEMENT            TASK MANAGEMENT              POMODORO TIMER
  ==================            ===============              ==============

  Project is the               Tasks belong to              Timer records
  container for all            a single project.            sessions against
  tasks. Provides              Status workflow:             a selected task.
  color coding and             todo -> doing -> done        Pomodoro cycle:
  organization.                                             25m work -> 5m break

  +------------------+    1:N    +------------------+   1:N   +------------------+
  |    PROJECT       |---------->|     TASK         |-------->|    SESSION       |
  |                  |           |                  |         |                  |
  | - name           |           | - title          |         | - type           |
  | - color          |           | - status         |         | - duration       |
  | - description    |           | - priority       |         | - started_at     |
  | - is_archived    |           | - due_date       |         | - ended_at       |
  +------------------+           +------------------+         | - completed      |
                                                              +------------------+

  BUSINESS RULE:
  - A project must exist before tasks can be created
  - A task must exist before a timer session can start
  - Sessions are auto-recorded when timer completes
  - Project stats are computed from task + session data
```

---

## 2. Feature 1: Project Management Workflow

### 2.1 Business Process Flow

```
+==============================================================================+
|              PROJECT MANAGEMENT: Business Process Flow                        |
+==============================================================================+

  START
    |
    v
  +-----------------------+
  | User opens /projects  |
  +-----------------------+
    |
    v
  +--- Has projects? ---+
  |                      |
  No                    Yes
  |                      |
  v                      v
  +----------------+    +----------------------+
  | Show empty     |    | Show project cards   |
  | state card     |    | (grid layout)        |
  | with CTA       |    |                      |
  +-------+--------+    +---+--+--+--+---------+
          |                 |  |  |  |
          v                 |  |  |  |
  +----------------+        |  |  |  v
  | Click "+ New   |        |  |  | [Search / Sort / Filter]
  | Project"       |        |  |  |
  +-------+--------+        |  |  v
          |                 |  | Click card
          v                 |  |     |
  +------------------+      |  |     v
  | S2: Create Modal |      |  | +------------------+
  | - Enter name *   |      |  | | S3: Project      |
  | - Description    |      |  | |     Detail        |
  | - Pick color     |      |  | | (tasks + stats)  |
  +--------+---------+      |  | +------------------+
           |                |  |
     +-----+-----+          |  v
     |           |          | Click "Edit"
   Cancel     Submit        |    |
     |           |          |    v
     v           v          | +------------------+
   Close      POST /api/   | | S2: Edit Modal   |
   modal      projects     | | (pre-filled)     |
              |             | +------------------+
              v             |
          +--------+        v
          | Reload |    Click "Archive"
          | list   |        |
          +--------+        v
                        +------------------+
                        | Confirm dialog   |
                        | (AlertDialog)    |
                        +--------+---------+
                                 |
                           +-----+-----+
                           |           |
                        Cancel      Confirm
                           |           |
                           v           v
                         Close     DELETE /api/
                         dialog    projects/:id
                                       |
                                       v
                                  +--------+
                                  | Reload |
                                  | list   |
                                  +--------+
```

### 2.2 UI Screen Flow

```
+==============================================================================+
|              PROJECT MANAGEMENT: UI Screen Flow                              |
+==============================================================================+

  ENTRY POINT: Navbar click "Projects" or app root redirect
  ================================================================

  S1: PROJECT LIST (/projects)
  +----------------------------------------------------------------------+
  |  Page Header: "My Projects"  +  [+ New Project] button              |
  |  Controls: [Search] [Show Archived toggle] [Sort dropdown]           |
  |  Content: Grid of project cards (3-4 col desktop, 1 col mobile)     |
  +----------------------------------------------------------------------+
       |                    |                    |
       | Click "+ New"      | Click card         | Click Edit icon
       v                    v                    v
  S2: CREATE MODAL     S3: PROJECT DETAIL   S2: EDIT MODAL
  (Dialog overlay)     (/projects/{id})     (Dialog overlay)
  +------------------+ +------------------+ +------------------+
  | Name input *     | | Progress bar     | | Pre-filled name  |
  | Description      | | Task list        | | Description      |
  | Color picker     | | Time breakdown   | | Color picker     |
  | [Cancel][Create] | | [+ Add Task]     | | [Cancel][Save]   |
  +------------------+ +------------------+ +------------------+
                              |
                              | Click task row
                              v
                         S5: TASK DETAIL
                         (/tasks/{id})

  NAVIGATION BACK:
  S3 -> S1: "Back to Projects" button (top-left)
  S2 -> S1: Cancel button or close dialog (X)
```

### 2.3 State Management

```
+==============================================================================+
|              PROJECT: Client State Management                                |
+==============================================================================+

  STATE VARIABLES:
  ================

  projects[]          - Array of project objects (fetched from API)
  isLoading           - Boolean (show skeleton loaders)
  searchQuery         - String (filter projects by name)
  sortBy              - Enum: "newest" | "oldest" | "name"
  showArchived        - Boolean (include archived in list)
  selectedProject     - Project | null (for detail view)
  isModalOpen         - Boolean (create/edit dialog)
  editingProject      - Project | null (null = create, object = edit)

  DATA FLOW:
  ==========

  Page Load
    |
    v
  GET /api/projects --> set projects[] + isLoading=false
    |
  User Action                   State Change              API Call
  ===========                   ============              ========
  Type in search                searchQuery = value       (client filter)
  Change sort                   sortBy = value            (client sort)
  Toggle archived               showArchived = !value     (client filter)
  Click "+ New"                 isModalOpen = true        -
  Submit create form            projects.push(new)        POST /api/projects
  Click card                    navigate(/projects/{id})  GET /api/projects/:id
  Click edit                    editingProject = proj     -
  Submit edit form              projects.update(proj)     PUT /api/projects/:id
  Click archive                 confirm dialog            DELETE /api/projects/:id
  Confirm archive               projects.remove(proj)     (after confirm)
```

### 2.4 API Interaction Flow

```
+==============================================================================+
|              PROJECT MANAGEMENT: API Sequence                                |
+==============================================================================+

  Action: Create Project
  ======================

  Frontend                     Hono API                    PostgreSQL
     |                            |                           |
     | 1. POST /api/projects      |                           |
     |   { name, description,     |                           |
     |     color }                 |                           |
     |--------------------------->|                           |
     |                            | 2. Validate input         |
     |                            | 3. INSERT INTO projects   |
     |                            |-------------------------->|
     |                            |                           |
     |                            | 4. Return created row     |
     |                            |<--------------------------|
     | 5. 201 Created             |                           |
     |   { id, name, color, ... } |                           |
     |<---------------------------|                           |
     |                            |                           |
     | 6. Update local state      |                           |
     |    (add to projects[])     |                           |
     | 7. Close modal             |                           |
     | 8. Show success toast      |                           |


  Action: Load Project List
  =========================

  Frontend                     Hono API                    PostgreSQL
     |                            |                           |
     | 1. GET /api/projects       |                           |
     |--------------------------->|                           |
     |                            | 2. SELECT * FROM projects |
     |                            |    WHERE is_archived=false|
     |                            |    ORDER BY updated_at    |
     |                            |-------------------------->|
     |                            |                           |
     |                            | 3. Return rows            |
     |                            |<--------------------------|
     | 4. 200 OK                  |                           |
     |   [{ id, name, ... }, ...] |                           |
     |<---------------------------|                           |
     |                            |                           |
     | 5. Set projects[] state    |                           |
     | 6. Hide skeleton loaders   |                           |
```

---

## 3. Feature 2: Task Management Workflow

### 3.1 Business Process Flow

```
+==============================================================================+
|              TASK MANAGEMENT: Business Process Flow                           |
+==============================================================================+

  ENTRY POINTS:
  - From S3 (Project Detail): See tasks for one project
  - From S4 (Today's Work): See all tasks across projects
  - From navbar: Click "Tasks"

  START (from Project Detail S3)
    |
    v
  +-------------------------+
  | View task list          |
  | (filtered by project)   |
  +-------------------------+
    |
    +---- Click [+ Add Task] ----+
    |                             |
    | Click task row              v
    |                    +------------------+
    v                    | Create Task      |
  +------------------+   | Dialog           |
  | S5: Task Detail  |   | - Title *        |
  | - Task info      |   | - Description    |
  | - Session history|   | - Status         |
  | - Time summary   |   | - Priority       |
  | - [Start Timer]  |   | - Due date       |
  +------------------+   +--------+---------+
    |                             |
    | Click [Start Timer]    Submit
    v                             |
  S6: TIMER                       v
  (/timer?task={id})         POST /api/tasks
                                  |
                                  v
                             Refresh list


  START (from Today's Work S4)
    |
    v
  +---------------------------+
  | View all tasks for today  |
  | (across all projects)     |
  +---------------------------+
    |
    +---- Filter tabs: [All] [Todo] [Doing] [Done] ----+
    |                                                    |
    | Click task row          +--- Search by title ---+  |
    v                         v                          v
  +------------------+    Filter/search results     Status update
  | S5: Task Detail  |    (client-side)             (click badge
  +------------------+                               to cycle)
```

### 3.2 Task Status State Machine (from BRD)

```
+==============================================================================+
|              TASK STATUS: State Machine                                       |
+==============================================================================+

  MVP STATUS VALUES: todo | doing | done
  =============================================

                      +============+
                      ||   TODO   || <--- Default state
                      +============+
                            |
              User clicks status badge
              or starts working on task
                            |
                            v
                      +----------+
                      |  DOING   |
                      +----------+
                       |        |
         User clicks   |        |  User clicks
         status badge  |        |  status badge
         (cycle back)  |        |  (mark complete)
                       |        |
                       v        v
                +============+
                ||   DONE   ||
                +============+

  STATUS BADGE CLICK BEHAVIOR:
  ============================
  Current Status    Click Result      API Call
  --------------    ------------      --------
  todo              -> doing          PUT /api/tasks/:id { status: "doing" }
  doing             -> done           PUT /api/tasks/:id { status: "done" }
  done              -> todo           PUT /api/tasks/:id { status: "todo" }

  VISUAL INDICATORS:
  ==================
  todo    -> ○ Gray/Slate badge
  doing   -> ● Blue badge (active)
  done    -> ✓ Green badge (completed)
```

### 3.3 UI Screen Flow

```
+==============================================================================+
|              TASK MANAGEMENT: UI Screen Flow                                  |
+==============================================================================+

  ENTRY: Navbar "Tasks" or Project Detail task list
  ==================================================

  S4: TODAY'S WORK (/tasks)
  +----------------------------------------------------------------------+
  |  Page Header: "Today's Work" + date                                  |
  |  Filter: [All] [Todo] [In Progress] [Done]     [+ Add Task]         |
  |  Content: Task rows with project color dot, status, priority, time   |
  |  Footer: Summary (X doing | Y todo | Z done) + Total time           |
  +----------------------------------------------------------------------+
       |                    |                    |
       | Click task row     | Click status       | Click [+ Add Task]
       v                    | badge              v
  S5: TASK DETAIL      Toggle status         Create Task Dialog
  (/tasks/{id})        (inline update)       (select project first)
  +------------------+                       +------------------+
  | Project name     |                       | Project selector |
  | Status + Priority|                       | Title *          |
  | Session History  |                       | Status           |
  | Time Summary     |                       | Priority         |
  | [Start Timer]    |                       | [Cancel][Create] |
  +------------------+                       +------------------+
       |
       | Click [Start Timer]
       v
  S6: TIMER (/timer?task={id})
  (auto-selects this task)


  S3: PROJECT DETAIL (/projects/{id})
  +----------------------------------------------------------------------+
  |  Page Header: Project name  +  [Edit] [...]                          |
  |  Progress bar: X/Y tasks (Z%)                                        |
  |  Task list: Only tasks for this project                              |
  |  Time Breakdown: Sessions, total time, avg length                    |
  +----------------------------------------------------------------------+
       |                    |
       | Click task row     | Click [+ Add Task]
       v                    v
  S5: TASK DETAIL      Create Task Dialog
  (/tasks/{id})        (project pre-selected)

  NAVIGATION BACK:
  S5 -> S4: "Back to Tasks" (if came from Today's Work)
  S5 -> S3: "Back to {Project}" (if came from Project Detail)
  Use browser history or explicit back link
```

### 3.4 Task Row Component Anatomy

```
+==============================================================================+
|              TASK ROW: Component Anatomy                                      |
+==============================================================================+

  ┌────────────────────────────────────────────────────────────────────────┐
  │  ● Task title goes here (truncated if too long...)                    │
  │    {project name}          [Status Badge]  [Priority Badge]  {time}  │
  └────────────────────────────────────────────────────────────────────────┘

  INTERACTIVE ZONES:
  ==================

  ┌──────────────────────────────────────────────────────────────────────┐
  │  [1]  [2]                          [3]             [4]         [5]  │
  └──────────────────────────────────────────────────────────────────────┘

  [1] Color dot      - Project color indicator (not clickable)
  [2] Task title     - Click -> navigate to S5 (Task Detail)
  [3] Status badge   - Click -> cycle status (todo -> doing -> done)
  [4] Priority badge - Display only (edit in task detail)
  [5] Time display   - Accumulated session time (display only)
```

### 3.5 API Interaction Flow

```
+==============================================================================+
|              TASK MANAGEMENT: API Sequence                                    |
+==============================================================================+

  Action: Load Today's Work
  =========================

  Frontend                     Hono API                    PostgreSQL
     |                            |                           |
     | 1. GET /api/tasks          |                           |
     |    ?status=all             |                           |
     |--------------------------->|                           |
     |                            | 2. SELECT tasks           |
     |                            |    JOIN projects (color)  |
     |                            |    LEFT JOIN sessions     |
     |                            |    (SUM duration)         |
     |                            |-------------------------->|
     |                            |                           |
     |                            | 3. Return enriched rows   |
     |                            |<--------------------------|
     | 4. 200 OK                  |                           |
     |   [{ id, title, status,    |                           |
     |      priority, projectName,|                           |
     |      projectColor,         |                           |
     |      totalMinutes }, ...]  |                           |
     |<---------------------------|                           |
     |                            |                           |
     | 5. Render task list        |                           |
     | 6. Apply filters (client)  |                           |


  Action: Toggle Task Status
  ==========================

  Frontend                     Hono API                    PostgreSQL
     |                            |                           |
     | 1. PUT /api/tasks/:id      |                           |
     |   { status: "doing" }     |                           |
     |--------------------------->|                           |
     |                            | 2. UPDATE tasks           |
     |                            |    SET status = "doing"   |
     |                            |    WHERE id = :id         |
     |                            |-------------------------->|
     |                            |                           |
     | 3. 200 OK (updated task)   |                           |
     |<---------------------------|                           |
     |                            |                           |
     | 4. Update local state      |                           |
     |    (optimistic UI)         |                           |
```

---

## 4. Feature 3: Pomodoro Timer Workflow

### 4.1 Business Process Flow

```
+==============================================================================+
|              POMODORO TIMER: Business Process Flow                            |
+==============================================================================+

  ENTRY POINTS:
  - Navbar "Timer" -> /timer (no task pre-selected)
  - S5 Task Detail [Start Timer] -> /timer?task={id} (task pre-selected)

  START
    |
    v
  +-------------------------+
  | S6: Timer Page          |
  | Default: Pomodoro 25:00 |
  +-------------------------+
    |
    +--- Has task selected? ---+
    |                           |
    No                         Yes
    |                           |
    v                           v
  +------------------+    +------------------+
  | Show task        |    | Display current  |
  | selector         |    | task info        |
  | dropdown         |    | [Change Task]    |
  +--------+---------+    +--------+---------+
           |                       |
           v                       v
  +----------------------------------+
  | Select mode tab:                 |
  | [Pomodoro 25m] [Short 5m]       |
  | [Long 15m]                      |
  +----------------------------------+
           |
           v
  +------------------+
  | Click [START]    | (or press Space)
  +--------+---------+
           |
           v
  +---------------------------+
  | TIMER RUNNING             |
  | Countdown: MM:SS          |
  | Buttons: [PAUSE] [STOP]  |
  +---------------------------+
     |           |          |
     | Pause     | Stop     | Timer reaches 0:00
     v           v          v
  +--------+  +--------+  +----------------------------+
  | PAUSED |  | RESET  |  | TIMER COMPLETE             |
  | [RESUME]| | to     |  | 1. Play notification sound |
  | [STOP] |  | IDLE   |  | 2. Auto-record session     |
  +--------+  +--------+  |    POST /api/sessions       |
     |                     | 3. Update pomodoro counter  |
     | Resume              | 4. Suggest next mode        |
     v                     +----------------------------+
  TIMER RUNNING                      |
  (continue from                     v
   remaining time)           +--- Pomodoro count ---+
                             |                      |
                          < 4 pomodoros          4 pomodoros
                             |                      |
                             v                      v
                        Suggest              Suggest
                        SHORT BREAK          LONG BREAK
                        (5 min)              (15 min)
```

### 4.2 Timer State Machine

```
+==============================================================================+
|              POMODORO TIMER: State Machine                                    |
+==============================================================================+

                 +==========+
                 ||  IDLE  ||  <--- Initial state
                 || 25:00  ||      (or selected mode time)
                 +==========+
                      |
                 [START] or Space key
                      |
                      v
                 +----------+
           +---->| RUNNING  |<----+
           |     | countdown|     |
           |     | MM:SS    |     |
           |     +----+-----+     |
           |      |       |       |
           |  [PAUSE]  [STOP]  Timer=0:00
           |      |       |       |
           |      v       |       v
           | +--------+   |  +==========+
           | | PAUSED |   |  || DONE   ||
           | | frozen |   |  || record ||
           | +--------+   |  || session||
           |      |       |  +==========+
           |  [RESUME]    |       |
           |      |       |  [mode switch]
           +------+       |       |
                          v       v
                     +==========+
                     ||  IDLE  ||  (reset with new mode)
                     +==========+

  STATE TRANSITIONS TABLE:
  ========================

  From State   Action/Event        To State       Side Effect
  ----------   ------------        --------       -----------
  IDLE         START               RUNNING        Start setInterval
  IDLE         Mode tab click      IDLE           Reset timer to mode duration
  RUNNING      PAUSE               PAUSED         Clear setInterval, save remaining
  RUNNING      STOP                IDLE           Clear setInterval, discard session
  RUNNING      Timer reaches 0     DONE           Clear setInterval, play sound
  PAUSED       RESUME              RUNNING        Restart setInterval from remaining
  PAUSED       STOP                IDLE           Discard partial session
  DONE         (auto)              IDLE           POST session, update counter
```

### 4.3 Pomodoro Cycle Flow

```
+==============================================================================+
|              POMODORO CYCLE: 4-Pomodoro Rotation                              |
+==============================================================================+

  CYCLE PATTERN (from BRD Section 8):
  ====================================

  Pomo #1          Pomo #2          Pomo #3          Pomo #4
  [Work 25m]       [Work 25m]       [Work 25m]       [Work 25m]
       |                |                |                |
       v                v                v                v
  [Short Break     [Short Break     [Short Break     [Long Break
     5 min]           5 min]           5 min]          15 min]
       |                |                |                |
       v                v                v                v
  Counter: ●○○○    Counter: ●●○○    Counter: ●●●○    Counter: ●●●●
                                                          |
                                                     Reset to ○○○○
                                                     (new cycle)

  VISUAL COUNTER:
  ===============

  Today's Progress
  Sessions: ● ● ○ ○        2/4 pomodoros
  Time:     50 min          Target: 120 min

  COUNTER STATE:
  ==============
  pomodoroCount = 0..4
  After each completed pomodoro: pomodoroCount++
  If pomodoroCount === 4: suggest Long Break, reset to 0
  If pomodoroCount < 4: suggest Short Break

  TIMER MODES:
  ============
  Mode           Duration    When to Use
  ----           --------    -----------
  Pomodoro       25:00       Work session (default)
  Short Break     5:00       After each pomodoro (1-3)
  Long Break     15:00       After 4th pomodoro
```

### 4.4 UI Screen Flow

```
+==============================================================================+
|              POMODORO TIMER: UI Screen Flow                                   |
+==============================================================================+

  ENTRY: Navbar "Timer" or Task Detail [Start Timer]
  ===================================================

  S6: TIMER PAGE (/timer)
  +----------------------------------------------------------------------+
  |  Header: "FOCUS SESSION"                                             |
  |                                                                      |
  |  Timer Display:                                                      |
  |  +--------------------+                                              |
  |  | SVG circular ring  |  ← progress ring depletes as time passes    |
  |  | centered MM:SS     |  ← large monospace countdown               |
  |  +--------------------+                                              |
  |                                                                      |
  |  Action Button:                                                      |
  |  [START] -> [PAUSE] -> [RESUME] (context-dependent)                  |
  |  [STOP] (always available when running/paused)                       |
  |                                                                      |
  |  Mode Tabs:                                                          |
  |  [Pomodoro 25m] [Short Break 5m] [Long Break 15m]                    |
  |                                                                      |
  |  Current Task Section:                                               |
  |  +----------------------------------------------------------+       |
  |  | ● Task title                          [Change Task]      |       |
  |  |   Project name                                           |       |
  |  +----------------------------------------------------------+       |
  |                                                                      |
  |  Today's Progress:                                                   |
  |  Sessions: ● ● ○ ○   Time: 50 min / Target: 120 min                |
  +----------------------------------------------------------------------+
       |
       | Click session count or "View Dashboard"
       v
  S7: FOCUS DASHBOARD (/timer/dashboard)
  +----------------------------------------------------------------------+
  |  Header: "Focus Dashboard"               [Last 30 days v]           |
  |                                                                      |
  |  KPI Cards:                                                          |
  |  [Total Time: 119 min] [Sessions: 9] [Success Rate: 80%]           |
  |                                                                      |
  |  Time Breakdown:                                                     |
  |  Task Work:  ████████████████████████████████  115 min              |
  |  Deep Focus: █░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░    4 min              |
  |                                                                      |
  |  Daily Target Progress:                                              |
  |  Current: ████████████████░░░░░░░░░░░░  60/120 min                  |
  |                                                                      |
  |  Session Performance Table:                                          |
  |  Avg Pomodoro | Sessions/Day | Active Days | Work:Break Ratio        |
  +----------------------------------------------------------------------+

  NAVIGATION BACK:
  S7 -> S6: "Back to Timer" or browser back
  S6 -> S5: If came from task detail, back button returns to task
```

### 4.5 Session Recording Flow

```
+==============================================================================+
|              SESSION RECORDING: Auto-Record on Timer Complete                 |
+==============================================================================+

  Frontend                     Hono API                    PostgreSQL
     |                            |                           |
     | Timer reaches 0:00         |                           |
     | 1. Play notification       |                           |
     |    sound (Audio API)       |                           |
     |                            |                           |
     | 2. POST /api/sessions      |                           |
     |   { taskId,                |                           |
     |     type: "pomodoro",      |                           |
     |     duration: 1500,        |  (25 min in seconds)      |
     |     startedAt: timestamp,  |                           |
     |     endedAt: timestamp,    |                           |
     |     completed: true }      |                           |
     |--------------------------->|                           |
     |                            | 3. Validate session       |
     |                            | 4. INSERT INTO sessions   |
     |                            |-------------------------->|
     |                            |                           |
     | 5. 201 Created             |                           |
     |<---------------------------|                           |
     |                            |                           |
     | 6. Increment pomodoro      |                           |
     |    counter (local state)   |                           |
     | 7. Update today's progress |                           |
     | 8. Suggest break mode      |                           |
     |    (short or long)         |                           |

  STOP/CANCEL BEHAVIOR:
  =====================
  - If user clicks STOP while timer is running/paused:
    - Do NOT record session (work was not completed)
    - Reset timer to IDLE state
    - Do NOT increment pomodoro counter

  BREAK SESSION:
  ==============
  - Break sessions (short/long) are NOT recorded to the database
  - They only affect the local timer state and pomodoro counter
  - Only "pomodoro" type sessions create database records
```

### 4.6 Keyboard Shortcuts

```
+==============================================================================+
|              TIMER: Keyboard Shortcuts                                        |
+==============================================================================+

  Key              Action              When Available
  ---              ------              --------------
  Space            Start / Pause       Always (toggles state)
  R                Reset               When running or paused
  1                Switch to Pomodoro  When idle
  2                Switch to Short     When idle
  3                Switch to Long      When idle
  Escape           Stop timer          When running or paused

  IMPLEMENTATION:
  ===============
  - useEffect with window.addEventListener("keydown", handler)
  - Cleanup: return () => window.removeEventListener("keydown", handler)
  - Only active when Timer page is focused (not in modals/inputs)
```

---

## 5. Cross-Feature Navigation Map

### 5.1 Full Screen Navigation

```
+==============================================================================+
|              CROSS-FEATURE: Complete Navigation Map                           |
+==============================================================================+

  NAVBAR (always visible)
  ┌──────────────────────────────────────────────────────────────────────┐
  │  [Logo]  Make10000 Hours     [Projects] [Tasks] [Timer]  [Profile] │
  └──────────────────────────────────────────────────────────────────────┘
       |                              |          |        |
       v                              v          v        v
  / (redirect)                    /projects   /tasks   /timer

  SCREEN-TO-SCREEN NAVIGATION:
  =============================

  S1: /projects
    |---[+ New Project]-------> S2: Create Modal (overlay)
    |---[Click card]----------> S3: /projects/{id}
    |---[Click Edit on card]---> S2: Edit Modal (overlay)

  S3: /projects/{id}
    |---[Back to Projects]----> S1: /projects
    |---[Click task row]------> S5: /tasks/{id}
    |---[+ Add Task]----------> Create Task Dialog (overlay)
    |---[Edit]----------------> S2: Edit Modal (overlay)

  S4: /tasks
    |---[Click task row]------> S5: /tasks/{id}
    |---[+ Add Task]----------> Create Task Dialog (overlay)
    |---[Click status badge]--> (inline update, no navigation)

  S5: /tasks/{id}
    |---[Back to Tasks]-------> S4: /tasks (or S3 if came from project)
    |---[Start Timer]---------> S6: /timer?task={id}
    |---[Edit]----------------> Edit Task Dialog (overlay)

  S6: /timer
    |---[Change Task]---------> Task Selector Dropdown (inline)
    |---[View Dashboard]------> S7: /timer/dashboard

  S7: /timer/dashboard
    |---[Back to Timer]-------> S6: /timer
```

### 5.2 Cross-Feature User Flows

```
+==============================================================================+
|              CROSS-FEATURE: Common User Flows                                |
+==============================================================================+

  FLOW 1: "I want to work on a specific task" (most common)
  ==========================================================
  S1 Project List
    -> Click project card
  S3 Project Detail
    -> Click task row
  S5 Task Detail
    -> Click [Start Timer]
  S6 Timer
    -> Task pre-selected, click [START]
    -> Complete pomodoro, session recorded

  FLOW 2: "I want to start a quick pomodoro" (quick start)
  ==========================================================
  Navbar -> Timer
  S6 Timer
    -> Select task from dropdown (or work without task)
    -> Click [START]
    -> Complete pomodoro

  FLOW 3: "I want to plan my day" (morning routine)
  ==================================================
  Navbar -> Tasks
  S4 Today's Work
    -> Review tasks across all projects
    -> Toggle status: move tasks to "doing"
    -> Click [Start Timer] on first task
  S6 Timer
    -> Begin pomodoro cycle

  FLOW 4: "I want to check my progress" (end of day)
  ====================================================
  Navbar -> Timer -> Dashboard
  S7 Focus Dashboard
    -> Review session count, total time, success rate
  Navbar -> Projects
  S1 Project List
    -> See updated stats on cards
    -> Click project for detailed breakdown
  S3 Project Detail
    -> See progress bar and time breakdown
```

---

## 6. Screen Transition Matrix

### 6.1 Navigation Matrix

```
+==============================================================================+
|              SCREEN TRANSITION MATRIX                                        |
+==============================================================================+

  FROM \ TO    S1     S2     S3     S4     S5     S6     S7
  ========     ===    ===    ===    ===    ===    ===    ===
  S1 List      -      ✓M     ✓N     ✓nav   -      ✓nav   -
  S2 Modal     ✓C     -      -      -      -      -      -
  S3 Detail    ✓B     ✓M     -      -      ✓N     -      -
  S4 Tasks     ✓nav   -      -      -      ✓N     ✓nav   -
  S5 Task      -      -      ✓B     ✓B     -      ✓N     -
  S6 Timer     ✓nav   -      -      ✓nav   -      -      ✓N
  S7 Dash      ✓nav   -      -      ✓nav   -      ✓B     -

  LEGEND:
  ✓N = Navigate (full page transition)
  ✓M = Modal (dialog overlay, no page change)
  ✓B = Back navigation (browser back or explicit link)
  ✓C = Close modal (return to underlying page)
  ✓nav = Via navbar (always available)
  -  = No direct transition
```

### 6.2 URL Routing Table

```
+==============================================================================+
|              URL ROUTING TABLE                                               |
+==============================================================================+

  Route                    Screen    Component File              Layout
  -----                    ------    --------------              ------
  /                        -         page.tsx (redirect)         Root
  /projects                S1        projects/page.tsx           AppShell
  /projects/{id}           S3        projects/[id]/page.tsx      AppShell
  /tasks                   S4        tasks/page.tsx              AppShell
  /tasks/{id}              S5        tasks/[id]/page.tsx         AppShell
  /timer                   S6        timer/page.tsx              AppShell
  /timer/dashboard         S7        timer/dashboard/page.tsx    AppShell

  MODALS (no route change):
  S2: CreateProjectDialog         components/projects/create-dialog.tsx
  S2: EditProjectDialog           components/projects/edit-dialog.tsx
  CreateTaskDialog                components/tasks/create-dialog.tsx
  EditTaskDialog                  components/tasks/edit-dialog.tsx
  TaskSelectorDropdown            components/timer/task-selector.tsx
```

---

## 7. User Journey: Complete Daily Workflow

### 7.1 Morning Planning Session

```
+==============================================================================+
|              USER JOURNEY: Morning Planning (15 min)                          |
+==============================================================================+

  TIME      ACTION                     SCREEN    UI ELEMENTS USED
  ====      ======                     ======    ================

  08:00     Open app                   S1        Navbar loads, projects fetched
            Review project cards                 Card: tasks count, hours, %
            Notice "Web Dev" needs                Color dots for project ID
            more work (0 tasks)

  08:02     Click "Web Dev" card       S3        Progress bar (0%), task list
            Click [+ Add Task]                   Create task dialog
            Create 3 tasks:
            - "Setup Next.js project"            Title input, priority selector
            - "Design homepage layout"           Status defaults to "todo"
            - "Implement navbar"

  08:05     Click navbar "Tasks"       S4        Today's Work view
            See all tasks across                 Filter tabs, task rows
            projects                             Status badges, priority badges
            Toggle "Setup Next.js"               Status click: todo -> doing
            to "doing"

  08:07     Click task row             S5        Task detail: project name,
            "Setup Next.js project"              status, priority
            Review info                          Session history (empty)
            Click [Start Timer]        S6        Timer pre-selects task
```

### 7.2 Focus Work Session

```
+==============================================================================+
|              USER JOURNEY: Focus Work (2 hours)                               |
+==============================================================================+

  TIME      ACTION                     SCREEN    UI ELEMENTS USED
  ====      ======                     ======    ================

  08:10     On Timer page              S6        Pomodoro mode selected (25m)
            Task: "Setup Next.js"                Current task card displayed
            Click [START]                         Button changes to [PAUSE]
            Timer: 24:59 counting                SVG ring depleting

  08:35     Timer reaches 0:00         S6        Sound notification plays
            Session auto-recorded                Counter: ● ○ ○ ○ (1/4)
            Tab switches to                       Mode highlight: Short Break
            "Short Break" (suggest)

  08:36     Click [START] on break     S6        Timer: 4:59 (5 min break)
            Break countdown runs                 No session recorded for breaks

  08:41     Break complete             S6        Returns to Pomodoro mode
            Click [START]                        Timer: 24:59
            Pomodoro #2 begins                   Counter: ● ○ ○ ○ still

  09:06     Pomodoro #2 complete       S6        Sound plays
            Session recorded                     Counter: ● ● ○ ○ (2/4)
            Short Break suggested

  09:12     Pomodoro #3 starts         S6        Timer: 24:59

  09:37     Pomodoro #3 complete       S6        Counter: ● ● ● ○ (3/4)

  09:43     Pomodoro #4 starts         S6        Timer: 24:59

  10:08     Pomodoro #4 complete       S6        Counter: ● ● ● ● (4/4)
            LONG BREAK suggested                 Mode highlight: Long Break
            (15 min)                             Counter resets after break
```

### 7.3 End-of-Day Review

```
+==============================================================================+
|              USER JOURNEY: Evening Review (10 min)                            |
+==============================================================================+

  TIME      ACTION                     SCREEN    UI ELEMENTS USED
  ====      ======                     ======    ================

  18:00     Click navbar "Timer"       S6        Today's Progress section
            Then "View Dashboard"      S7        KPI cards, charts

  18:01     Review Focus Dashboard     S7        Total Time: 200 min
                                                 Sessions: 8
                                                 Success Rate: 87%
                                                 Daily Target: 200/120 min

  18:03     Click navbar "Tasks"       S4        Filter: [Done]
            Filter to "Done" tab                 See 5 completed tasks
            Satisfaction check                   Green ✓ badges

  18:05     Click navbar "Projects"    S1        Updated stats on cards
            Review project cards                 "Web Dev": 3 tasks, 75%
                                                 "Web Dev": 3.3h spent

  18:07     Click "Web Dev" card       S3        Progress bar: 75%
            Review remaining task                Time breakdown: 200 min
            Plan for tomorrow                    1 task remaining (todo)

  18:08     Done for the day.
```

---

## 8. Implementation Order & Dependencies

### 8.1 Build Sequence (aligned with PLAN-v1)

```
+==============================================================================+
|              IMPLEMENTATION ORDER: UI Components                              |
+==============================================================================+

  PLAN-v1                     UI-WORKFLOW COMPONENT              DEPENDS ON
  Phase / Day                 =====================              ==========

  Phase 0 / Day 0
  - Docker + DB + API         (no UI)                            -
  - Next.js + shadcn          Layout shell component             -

  Phase 1 / Day 1
  1.1 Layout shell            AppShell (navbar + main area)      Next.js
  1.2 Navigation              Navbar component (4 links)         AppShell
  1.3 Project list            S1: ProjectListPage                Navbar
  1.4 Project card            ProjectCard component              S1
  1.5 Empty state             EmptyStateCard component           S1
  1.6 API: Projects           (backend)                          DB schema
  1.7 Create dialog           S2: CreateProjectDialog            S1 + API
  1.8 Color picker            ColorPicker component              S2
  1.9 Edit dialog             S2: EditProjectDialog              S1 + API
  1.10 Archive                ConfirmDialog + API call           S1 + API
  1.11 Connect FE-API         fetch wrapper + state              API

  Phase 1 / Day 2
  2.1 Project detail          S3: ProjectDetailPage              S1 + API
  2.2 Task list               TaskList component                 S3
  2.3 Create task dialog      CreateTaskDialog                   S3 + API
  2.4 API: Tasks              (backend)                          DB schema
  2.5 Status badge            StatusBadge component              TaskList
  2.6 Status toggle           onClick handler + PUT              StatusBadge
  2.7 Priority badge          PriorityBadge component            TaskList
  2.8 Filter tabs             S4: FilterTabs component           S4
  2.9 Search                  SearchInput component              S4
  2.10 Today's Work           S4: TodaysWorkPage                 TaskList

  Phase 1 / Day 3
  3.1 Timer page              S6: TimerPage                      Navbar
  3.2 Circular countdown      TimerDisplay (SVG)                 S6
  3.3 Mode tabs               ModeSelector component             S6
  3.4 Start/Pause/Reset       TimerControls component            S6
  3.5 Timer logic             useTimer hook                      S6
  3.6 Task selector           TaskSelector dropdown              S6 + API
  3.7 Auto-record             POST /api/sessions on complete     useTimer
  3.8 Sound notification      useSound hook (Audio API)          useTimer
  3.9 Keyboard shortcuts      useKeyboard hook                   S6
  3.10 Pomodoro counter       PomodoroCounter component          useTimer
  3.11 API: Sessions          (backend)                          DB schema

  Phase 1 / Day 4
  4.1 Project stats           Update ProjectCard with stats      API
  4.2 Stats API               GET /api/projects/:id/stats        (backend)
  4.3 Progress bar            ProgressBar on S3                  S3 + API
  4.4 Time breakdown          TimeBreakdown component            S3 + API
  4.5 Dark mode               ThemeProvider + toggle             Layout

  Phase 1 / Day 5
  5.1 Task detail             S5: TaskDetailPage                 S4 + API
  5.2 Session history         SessionHistoryTable                S5 + API
  5.3 Time summary            TimeSummaryCard                    S5 + API
  5.4 Focus dashboard         S7: FocusDashboardPage             S6 + API
  5.5 Responsive              All screens (breakpoints)          All
  5.6 Loading states          SkeletonCard, SkeletonRow          All
  5.7 Error handling          Toast + ErrorBoundary              All
```

### 8.2 Component Dependency Graph

```
+==============================================================================+
|              COMPONENT DEPENDENCY GRAPH                                       |
+==============================================================================+

  AppShell (Layout)
    |
    +--- Navbar
    |
    +--- S1: ProjectListPage
    |      +--- ProjectCard
    |      +--- EmptyStateCard
    |      +--- SearchInput
    |      +--- SortDropdown
    |      +--- S2: CreateProjectDialog
    |      |      +--- ColorPicker
    |      +--- S2: EditProjectDialog
    |             +--- ColorPicker
    |
    +--- S3: ProjectDetailPage
    |      +--- ProgressBar
    |      +--- TaskList
    |      |      +--- TaskRow
    |      |             +--- StatusBadge
    |      |             +--- PriorityBadge
    |      +--- TimeBreakdown
    |      +--- CreateTaskDialog
    |
    +--- S4: TodaysWorkPage
    |      +--- FilterTabs
    |      +--- SearchInput
    |      +--- TaskList (reused from S3)
    |      +--- SummaryFooter
    |      +--- CreateTaskDialog
    |
    +--- S5: TaskDetailPage
    |      +--- StatusBadge
    |      +--- PriorityBadge
    |      +--- SessionHistoryTable
    |      +--- TimeSummaryCard
    |
    +--- S6: TimerPage
    |      +--- TimerDisplay (SVG ring)
    |      +--- TimerControls
    |      +--- ModeSelector
    |      +--- TaskSelector
    |      +--- PomodoroCounter
    |
    +--- S7: FocusDashboardPage
           +--- KPICard (x3)
           +--- TimeBreakdown
           +--- TargetProgress
           +--- PerformanceTable
```

---

## 9. Document Lineage

| Version | Document | Focus | Status |
|---------|----------|-------|--------|
| v1 | COMPARE-v1-make10000hours-tech-stack.md | Production-scale tech comparison | Completed |
| v1 | TECHSTACK-v1-make10000hours-vibe-coding-mvp.md | MVP stack selection | Completed |
| v1 | UI-v1-make10000hours-mvp-screens.md | 7 MVP screen designs | Completed |
| v1 | PLAN-v1-make10000hours-implementation.md | 8-phase implementation plan | Completed |
| v1 | UI-WORKFLOW-v1-make10000hours-mvp-features.md | UI workflow & process flows (this doc) | Current |

### Related Documents

| Document | Relationship | Usage |
|----------|-------------|-------|
| BRD/BRD-make10000hours.md | Input | Task state machine (S7), session types (S8), cross-feature swimlane (S10) |
| PLAN-v1-make10000hours-implementation.md | Input | Phase 1 day-by-day task list, build order |
| UI-v1-make10000hours-mvp-screens.md | Input | 7 screen wireframes, component mapping, design system |
| task-mvp-implementation-status.md | Related | Task tracker for monitoring progress |

---

*End of UI Workflow Document*
