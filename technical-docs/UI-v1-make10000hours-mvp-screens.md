# UI-v1-make10000hours-mvp-screens

> **Version:** 1.0 | **Date:** 2026-03-04 | **Author:** Wind Agent | **Status:** Draft

---

## Key Findings

| # | Finding | Detail | Evidence | Confidence |
|---|---------|--------|----------|------------|
| 1 | **7 screens total** | 3 features map to 7 distinct screens | BRD 3.1, 3.2, 3.3 | HIGH |
| 2 | **Project Mgmt = 3 screens** | List + Modal + Detail (foundation) | BRD 3.1 Section 8 | HIGH |
| 3 | **Task Mgmt = 2 screens** | Today's Work + Task Detail | BRD 3.2 Section 5-7 | HIGH |
| 4 | **Pomodoro = 2 screens** | Timer + Focus Dashboard | BRD 3.3 Section 3.3.1-3 | HIGH |
| 5 | **shadcn/ui covers all** | Card, Dialog, Table, Progress, Badge | TECHSTACK-v1 | HIGH |
| 6 | **Color palette defined** | 6 project colors from BRD | BRD 3.1 Section 8.2 | HIGH |
| 7 | **Responsive required** | Desktop 3-4 cols, Tablet 2, Mobile 1 | BRD 3.1 Section 8.5 | HIGH |

---

## Table of Contents

1. [Screen Map Overview](#1-screen-map-overview)
2. [Feature 1: Project Management](#2-feature-1-project-management)
3. [Feature 2: Task Management](#3-feature-2-task-management)
4. [Feature 3: Pomodoro Timer](#4-feature-3-pomodoro-timer)
5. [Shared Design System](#5-shared-design-system)
6. [shadcn/ui Component Mapping](#6-shadcnui-component-mapping)
7. [Responsive Breakpoints](#7-responsive-breakpoints)

---

## 1. Screen Map Overview

```
+==============================================================================+
|                    SCREEN MAP: Make10000 Hours MVP                            |
+==============================================================================+
|                                                                              |
|  LAYOUT SHELL                                                                |
|  ┌──────────────────────────────────────────────────────────────────────┐    |
|  │  [Logo] Make10000 Hours    [Projects] [Tasks] [Timer]    [Profile]  │    |
|  ├──────────────────────────────────────────────────────────────────────┤    |
|  │                                                                      │    |
|  │  FEATURE 1: PROJECT MANAGEMENT (3 screens)                          │    |
|  │  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐        │    |
|  │  │ S1: Project    │  │ S2: Create/    │  │ S3: Project    │        │    |
|  │  │     List       │─>│     Edit Modal │  │     Detail     │        │    |
|  │  │  (cards grid)  │  │  (dialog form) │  │ (tasks+stats)  │        │    |
|  │  └────────────────┘  └────────────────┘  └───────┬────────┘        │    |
|  │                                                   │                  │    |
|  │  FEATURE 2: TASK MANAGEMENT (2 screens)           │                  │    |
|  │  ┌────────────────┐  ┌────────────────┐           │                  │    |
|  │  │ S4: Today's    │  │ S5: Task       │<──────────┘                  │    |
|  │  │     Work       │─>│     Detail     │                              │    |
|  │  │  (task list)   │  │ (sessions+log) │                              │    |
|  │  └────────────────┘  └───────┬────────┘                              │    |
|  │                               │                                       │    |
|  │  FEATURE 3: POMODORO TIMER (2 screens)                               │    |
|  │  ┌────────────────┐  ┌──────┴─────────┐                              │    |
|  │  │ S6: Timer      │<─│ S7: Focus      │                              │    |
|  │  │  (countdown)   │  │     Dashboard  │                              │    |
|  │  │  (start/stop)  │  │  (stats+chart) │                              │    |
|  │  └────────────────┘  └────────────────┘                              │    |
|  │                                                                      │    |
|  └──────────────────────────────────────────────────────────────────────┘    |
|                                                                              |
+==============================================================================+

NAVIGATION FLOW:
  Projects List ──> Project Detail ──> Task Detail ──> Start Timer
       │                                    │
       └── Create Modal                     └── Session History
```

---

## 2. Feature 1: Project Management

### S1: Project List (Main Page)

**Route**: `/projects`
**Persona**: Skill Builder

```
+----------------------------------------------------------------------+
|  [Logo] Make10000 Hours    [Projects] [Tasks] [Timer]     [@user]    |
+----------------------------------------------------------------------+
|                                                                      |
|  My Projects                                     [+ New Project]     |
|                                                                      |
|  [Search projects...]           [Show Archived] [Sort: Newest v]     |
|                                                                      |
|  ┌─────────────────────┐  ┌─────────────────────┐  ┌──────────────┐ |
|  │ ● Learn to explore  │  │ ● Try 10000Hours    │  │ ● Web Dev    │ |
|  │   of product        │  │                     │  │   Mastery    │ |
|  │                     │  │                     │  │              │ |
|  │   6 tasks           │  │   2 tasks           │  │   0 tasks    │ |
|  │   0% complete       │  │   0% complete       │  │   0%         │ |
|  │   0h spent          │  │   1.3h spent        │  │   0h spent   │ |
|  │                     │  │                     │  │              │ |
|  │   Updated 5h ago    │  │   Updated 6h ago    │  │   Just now   │ |
|  └─────────────────────┘  └─────────────────────┘  └──────────────┘ |
|                                                                      |
|  ┌─────────────────────┐                                             |
|  │ + Create New        │  (empty state card when < 4 projects)       |
|  │   Project           │                                             |
|  └─────────────────────┘                                             |
|                                                                      |
+----------------------------------------------------------------------+
```

**Card anatomy**:
```
┌──────────────────────────────┐
│ ● [color dot] Project Name   │  ← color from palette
│                              │
│   {taskCount} tasks          │  ← computed from tasks
│   {percent}% complete        │  ← done/total tasks
│   {hours}h spent             │  ← sum of session durations
│                              │
│   Updated {timeAgo}          │  ← relative timestamp
└──────────────────────────────┘
```

---

### S2: Create/Edit Project Modal

**Trigger**: Click [+ New Project] or edit icon on card
**Component**: shadcn/ui `Dialog`

```
+----------------------------------------------+
|  New Project                           [x]   |
|----------------------------------------------|
|                                              |
|  Project Name *                              |
|  ┌──────────────────────────────────────┐    |
|  │                                      │    |
|  └──────────────────────────────────────┘    |
|                                              |
|  Description                                 |
|  ┌──────────────────────────────────────┐    |
|  │                                      │    |
|  │                                      │    |
|  └──────────────────────────────────────┘    |
|                                              |
|  Color                                       |
|  [●] [●] [●] [●] [●] [●]                   |
|  Red Ylw Grn Blu Pur Gry                    |
|                                              |
|                    [Cancel]  [Create]         |
+----------------------------------------------+
```

---

### S3: Project Detail

**Route**: `/projects/{id}`
**Shows**: Task list + project stats

```
+----------------------------------------------------------------------+
|  <- Back to Projects    Learn to explore of product      [Edit] [..] |
+----------------------------------------------------------------------+
|                                                                      |
|  ┌────────────────────────────────────────────────────────────────┐  |
|  │  Progress   ████░░░░░░░░░░░░░░░░░░░░░░  0/6 tasks (0%)       │  |
|  │  Time       0h 0m tracked                                     │  |
|  └────────────────────────────────────────────────────────────────┘  |
|                                                                      |
|  Tasks (6)                                       [+ Add Task]        |
|  ─────────────────────────────────────────────────────────────────── |
|                                                                      |
|  [ ] Understand the purpose and overview of requirement       [>]   |
|  [ ] See the overview business requirement document           [>]   |
|  [*] Try to start with overview and write detail BRD          [>]   |
|  [ ] Start to detail with 1 features (focus/deep work)        [>]   |
|  [ ] Make multiple agent design your detail BRD               [>]   |
|  [ ] Make the launch website and landing page                 [>]   |
|                                                                      |
|  ─────────────────────────────────────────────────────────────────── |
|  Time Breakdown                                                      |
|  ┌──────────────────────────────────────────────────────────────┐   |
|  │  Pomodoro Sessions:  0                                       │   |
|  │  Total Focus Time:   0h 0m                                   │   |
|  │  Avg Session Length:  --                                      │   |
|  └──────────────────────────────────────────────────────────────┘   |
|                                                                      |
+----------------------------------------------------------------------+
```

---

## 3. Feature 2: Task Management

### S4: Today's Work

**Route**: `/tasks` (default: today filter)
**Persona**: Knowledge Worker

```
+----------------------------------------------------------------------+
|  [Logo] Make10000 Hours    [Projects] [Tasks] [Timer]     [@user]    |
+----------------------------------------------------------------------+
|                                                                      |
|  Today's Work                              Tue, Mar 4, 2026          |
|                                                                      |
|  [All] [Todo] [In Progress] [Pomodoro] [Done]     [+ Add Task]      |
|                                                                      |
|  ┌────────────────────────────────────────────────────────────────┐  |
|  │  ● Complete your first focus session                          │  |
|  │    Try 10000Hours          [Pomodoro]  [Medium]    67 min     │  |
|  ├────────────────────────────────────────────────────────────────┤  |
|  │  ● Tim hieu ve product Make10000 Hours                        │  |
|  │    Try 10000Hours          [Pomodoro]  [Medium]     0 min     │  |
|  ├────────────────────────────────────────────────────────────────┤  |
|  │  ● Understand the purpose and overview of requirement         │  |
|  │    Learn to explore...     [Pomodoro]  [High]       0 min     │  |
|  ├────────────────────────────────────────────────────────────────┤  |
|  │  ○ See the overview business requirement document             │  |
|  │    Learn to explore...     [Todo]      [Medium]     0 min     │  |
|  ├────────────────────────────────────────────────────────────────┤  |
|  │  ○ Start to detail with 1 features                            │  |
|  │    Learn to explore...     [Todo]      [Low]        0 min     │  |
|  └────────────────────────────────────────────────────────────────┘  |
|                                                                      |
|  Summary: 3 pomodoro | 2 todo | 0 done       Total: 67 min          |
|                                                                      |
+----------------------------------------------------------------------+

LEGEND:
  ●  Active (pomodoro/in-progress)
  ○  Pending (todo)
  ✓  Completed (done)
  [Pomodoro] [Todo] [Done]  = Status badge
  [High] [Medium] [Low]    = Priority badge
```

---

### S5: Task Detail + Session History

**Route**: `/tasks/{id}`
**Shows**: Task info + session log + time stats

```
+----------------------------------------------------------------------+
|  <- Back to Tasks     Complete your first focus session    [Edit] [>] |
+----------------------------------------------------------------------+
|                                                                      |
|  Project: Try 10000Hours                                             |
|  Status:  [Pomodoro]     Priority: [Medium]     Due: --              |
|                                                                      |
|  ─────────────────────────────────────────────────────────────────── |
|                                                                      |
|  Session History                                      [Start Timer]  |
|                                                                      |
|  ┌─────┬──────────┬──────────────────────────────┬───────────────┐  |
|  │  #  │ Duration │ Time                         │ Status        │  |
|  ├─────┼──────────┼──────────────────────────────┼───────────────┤  |
|  │  1  │  21 min  │ Feb 28, 11:42 AM - 12:48 PM │ ✓ Completed   │  |
|  │  2  │   0 min  │ Feb 28, 01:48 PM             │ ⏸ Paused      │  |
|  │  3  │  46 min  │ Feb 28, 01:48 PM - 02:14 PM │ ✓ Completed   │  |
|  └─────┴──────────┴──────────────────────────────┴───────────────┘  |
|                                                                      |
|  ─────────────────────────────────────────────────────────────────── |
|                                                                      |
|  Time Summary                                                        |
|  ┌──────────────────────────────────────────────────────────────┐   |
|  │  Total Time:       67 min                                    │   |
|  │  Sessions:         3 (2 completed, 1 paused)                 │   |
|  │  Success Rate:     67%                                       │   |
|  │  Avg Session:      33.5 min                                  │   |
|  └──────────────────────────────────────────────────────────────┘   |
|                                                                      |
|  Time Distribution                                                   |
|  This task:  ████████████████████████████████████████  67 min (100%) |
|  Others:     ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░   0 min  (0%) |
|                                                                      |
+----------------------------------------------------------------------+
```

---

## 4. Feature 3: Pomodoro Timer

### S6: Timer (Main)

**Route**: `/timer` or triggered from task detail [Start Timer]
**Persona**: Productivity Enthusiast

```
+----------------------------------------------------------------------+
|  [Logo] Make10000 Hours    [Projects] [Tasks] [Timer]     [@user]    |
+----------------------------------------------------------------------+
|                                                                      |
|                                                                      |
|                         FOCUS SESSION                                |
|                                                                      |
|                    ┌─────────────────┐                               |
|                    │                 │                                |
|                    │     24:59       │  ← large countdown            |
|                    │                 │                                |
|                    └─────────────────┘                               |
|                                                                      |
|                    ┌─────────────────┐                               |
|                    │    ▶  START     │  ← primary action             |
|                    └─────────────────┘                               |
|                                                                      |
|            [Pomodoro]  [Short Break]  [Long Break]                   |
|              25 min       5 min         15 min                       |
|                                                                      |
|  ─────────────────────────────────────────────────────────────────── |
|                                                                      |
|  Current Task                                                        |
|  ┌──────────────────────────────────────────────────────────────┐   |
|  │  ● Complete your first focus session                         │   |
|  │    Try 10000Hours                            [Change Task]   │   |
|  └──────────────────────────────────────────────────────────────┘   |
|                                                                      |
|  Today's Progress                                                    |
|  Sessions: ● ● ○ ○        2/4 pomodoros                             |
|  Time:     67 min          Target: 120 min                           |
|                                                                      |
+----------------------------------------------------------------------+

TIMER STATES:
  ┌──────────┐     ┌──────────┐     ┌──────────┐     ┌──────────┐
  │  IDLE    │────>│ RUNNING  │────>│ PAUSED   │────>│ COMPLETE │
  │ [START]  │     │ [PAUSE]  │     │ [RESUME] │     │ [DONE]   │
  └──────────┘     │ [STOP]   │     │ [STOP]   │     └──────────┘
                   └──────────┘     └──────────┘
```

---

### S7: Focus Dashboard

**Route**: `/timer/dashboard` or tab within timer page
**Shows**: Session stats + trends

```
+----------------------------------------------------------------------+
|  Focus Dashboard                                    Last 30 days     |
+----------------------------------------------------------------------+
|                                                                      |
|  ┌──────────────────┐  ┌──────────────────┐  ┌──────────────────┐   |
|  │  Total Time      │  │  Sessions        │  │  Success Rate    │   |
|  │                  │  │                  │  │                  │   |
|  │   119 min        │  │   9 sessions     │  │   80%            │   |
|  │   (2.0 hours)    │  │   (5 pomo + 4df) │  │   (4/5 done)    │   |
|  └──────────────────┘  └──────────────────┘  └──────────────────┘   |
|                                                                      |
|  ─────────────────────────────────────────────────────────────────── |
|                                                                      |
|  Time Breakdown                                                      |
|  ┌──────────────────────────────────────────────────────────────┐   |
|  │  Task Work:    ████████████████████████████████████  115 min │   |
|  │  Deep Focus:   █░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░    4 min │   |
|  └──────────────────────────────────────────────────────────────┘   |
|                                                                      |
|  Daily Target Progress                                               |
|  ┌──────────────────────────────────────────────────────────────┐   |
|  │  Current:  ████████████████░░░░░░░░░░░░░░░░░░░░   60 min    │   |
|  │  Target:   ████████████████████████████████████████  120 min │   |
|  │            └──────────────────────────────────────────────── │   |
|  │            0        30        60        90       120 min     │   |
|  └──────────────────────────────────────────────────────────────┘   |
|                                                                      |
|  Session Performance                                                 |
|  ┌──────────────────────────────────────────────────────────────┐   |
|  │  Metric             │ Value           │ Target              │   |
|  │─────────────────────┼─────────────────┼─────────────────────│   |
|  │  Avg Pomodoro       │ 23 min          │ 25 min              │   |
|  │  Sessions/Day       │ 4.5 (active)    │ 5-6                 │   |
|  │  Active Days        │ 2/30            │ 28/30               │   |
|  │  Most Active Day    │ Saturday        │ --                   │   |
|  │  Work:Break Ratio   │ ∞ (no breaks)   │ 5:1                 │   |
|  └──────────────────────────────────────────────────────────────┘   |
|                                                                      |
+----------------------------------------------------------------------+
```

---

## 5. Shared Design System

### Color Palette

```
PROJECT COLORS (from BRD):
  ┌──────────┬───────────┬────────────────────────┐
  │  Color   │  Hex      │  Usage                 │
  ├──────────┼───────────┼────────────────────────┤
  │  Red     │  #D50000  │  High priority / main  │
  │  Yellow  │  #F8BC3C  │  Learning / onboarding │
  │  Green   │  #4CAF50  │  Completed projects    │
  │  Blue    │  #2196F3  │  Work projects         │
  │  Purple  │  #9C27B0  │  Personal projects     │
  │  Gray    │  #9E9E9E  │  Archived projects     │
  └──────────┴───────────┴────────────────────────┘

STATUS COLORS:
  Todo        →  slate/gray
  In Progress →  blue
  Pomodoro    →  orange/amber
  Done        →  green

PRIORITY COLORS:
  Low         →  slate
  Medium      →  yellow
  High        →  red
```

### Typography

```
HIERARCHY:
  Page Title    →  text-2xl font-bold     (My Projects, Today's Work)
  Card Title    →  text-lg font-semibold  (Project name, Task title)
  Section Head  →  text-base font-medium  (Tasks (6), Session History)
  Body Text     →  text-sm               (descriptions, metadata)
  Caption       →  text-xs text-muted    (Updated 5h ago, timestamps)
```

### Layout Shell

```
+----------------------------------------------------------------------+
|  NAVBAR (sticky top)                                                 |
|  ┌──────────────────────────────────────────────────────────────┐    |
|  │  [Logo]  Make10000 Hours                                     │    |
|  │                          [Projects] [Tasks] [Timer] [Profile]│    |
|  └──────────────────────────────────────────────────────────────┘    |
|                                                                      |
|  MAIN CONTENT (max-w-6xl mx-auto px-4)                              |
|  ┌──────────────────────────────────────────────────────────────┐    |
|  │                                                              │    |
|  │  Page Header (title + actions)                               │    |
|  │  ─────────────────────────────                               │    |
|  │                                                              │    |
|  │  Content Area                                                │    |
|  │  (cards / list / timer)                                      │    |
|  │                                                              │    |
|  └──────────────────────────────────────────────────────────────┘    |
+----------------------------------------------------------------------+
```

---

## 6. shadcn/ui Component Mapping

| Screen Element | shadcn/ui Component | Notes |
|---------------|--------------------|----|
| Project cards | `Card` + `CardHeader` + `CardContent` | Grid layout |
| Create modal | `Dialog` + `DialogContent` | Form inside |
| Form inputs | `Input` + `Textarea` + `Label` | Controlled |
| Color picker | Custom with `Button` variants | 6 color circles |
| Task list | `Card` rows or `Table` | Clickable rows |
| Status badges | `Badge` with color variants | todo/doing/done |
| Priority badges | `Badge` with color variants | low/med/high |
| Filter tabs | `Tabs` + `TabsList` | All/Todo/Done |
| Timer display | Custom `div` + `text-6xl` | Monospace font |
| Timer controls | `Button` primary/secondary | Start/Pause/Stop |
| Session type tabs | `ToggleGroup` | Pomodoro/Short/Long |
| Progress bar | `Progress` | Task completion |
| Stats cards | `Card` with `text-3xl` value | Dashboard KPIs |
| Data table | `Table` + `TableRow` | Session history |
| Navigation | Custom navbar with `Button` links | 4 nav items |
| Search | `Input` with search icon | Project list |
| Sort dropdown | `Select` | Newest/Oldest |
| Back button | `Button` variant="ghost" | Arrow left |
| Empty state | Custom `Card` with dashed border | No projects yet |
| Confirmation | `AlertDialog` | Delete project/task |

---

## 7. Responsive Breakpoints

```
+==============================================================================+
|                    RESPONSIVE LAYOUT GUIDE                                    |
+==============================================================================+

DESKTOP (>1024px):
  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐
  │ Card │ │ Card │ │ Card │ │ Card │   ← 3-4 column grid
  └──────┘ └──────┘ └──────┘ └──────┘

TABLET (768-1024px):
  ┌──────────┐ ┌──────────┐
  │   Card   │ │   Card   │              ← 2 column grid
  └──────────┘ └──────────┘

MOBILE (<768px):
  ┌────────────────────┐
  │       Card         │                  ← single column
  └────────────────────┘
  ┌────────────────────┐
  │       Card         │
  └────────────────────┘

TOUCH TARGETS: Minimum 44x44px for all interactive elements

TIMER SPECIAL:
  Desktop: Timer centered, task info below, dashboard side panel
  Mobile:  Timer full-width, task info stacked, dashboard separate page
```

---

## Build Order

```
+==============================================================================+
|                    BUILD ORDER: 7 Screens in 5 Days                          |
+==============================================================================+

Day   Screen              Feature          Complexity   Depends On
─────────────────────────────────────────────────────────────────────
 1    Layout Shell         Shared           Low          --
 1    S2: Create Modal     Project Mgmt     Low          Layout
 2    S1: Project List     Project Mgmt     Medium       S2, API
 2    S3: Project Detail   Project Mgmt     Medium       S1, API
 3    S4: Today's Work     Task Mgmt        Low          API
 4    S5: Task Detail      Task Mgmt        Medium       S4, API
 5    S6: Timer            Pomodoro         Medium       S5
 5    S7: Dashboard        Pomodoro         Low          S6, API

DEPENDENCY CHAIN:
  Layout ──> S2 Modal ──> S1 List ──> S3 Detail
                                         │
                          S4 Tasks <──────┘
                             │
                          S5 Task Detail
                             │
                          S6 Timer ──> S7 Dashboard
```

---

## Document Lineage

| Version | Document | Focus | Status |
|---------|----------|-------|--------|
| v1 | COMPARE-v1-make10000hours-tech-stack.md | Production-scale comparison | Completed |
| v1 | TECHSTACK-v1-make10000hours-vibe-coding-mvp.md | MVP vibe coding stack | Current |
| v1 | UI-v1-make10000hours-mvp-screens.md | MVP UI design & screens | Current |
