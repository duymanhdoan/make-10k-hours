# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What This Repository Is

This is the **Business Requirement Document (BRD) repository** for **Make10000 Hours** — a productivity platform that helps users achieve mastery through deliberate practice tracking, focused work sessions, task management, and AI-powered productivity insights. The live product is at https://app.make10000hours.com.

This repository contains **documentation only** (no source code). All files are Markdown.

## Repository Structure

```
make10000hours/
  BRD/
    BRD-make10000hours.md        # Master BRD (overview of all sections)
    2-user-persona-and-use-case.md
    3.1-project-management.md     # Feature: Project Management
    3.2-task-management.md        # Feature: Task Management
    3.2-time-tracking-system.md   # Feature: Time Tracking
    3.3-focus-deep-work-system.md # Feature: Focus & Deep Work
    3.4-analysis-insights-system.md
    3.5-site-usage-and-productivity-tracking.md
    3.6-knowledge-management-system.md
    3.7-ai-assistant-system.md    # Feature: Wind Agent (AI)
    4.technical-requirement.md
    5.non-functional-requirements.md
    6-integration-requirements.md
    7.success-metrics.md
    8.future-roadmap.md
    9.constraints-Assumptions.md
```

## Document Hierarchy

- **BRD-make10000hours.md** is the master document — a condensed overview of all 9 sections
- **Section 3.x files** are deep dives into each feature with data models, API specs, UI mockups, user stories, and test cases
- **Sections 4-9** cover technical requirements, NFRs, integrations, metrics, roadmap, and constraints

## Formatting Conventions

When editing or creating documents in this repo:

- Use proper Markdown heading hierarchy (`#`, `##`, `###`, `####`)
- Use Markdown tables (not tab-separated or HTML tables)
- Use fenced code blocks for diagrams, data models, JSON examples, and API specs
- Use ASCII art (with `+--`, `|`, `v`) inside code blocks for diagrams — not unicode box-drawing characters
- Add document header: `> **Version:** X.X | **Date:** YYYY-MM-DD | **Author:** Wind Agent | **Status:** Draft`
- Separate major sections with `---` horizontal rules
- No emojis in headings or table cells (keep them clean)

## Platform Context (for understanding the documents)

- **Tech Stack:** Firebase (Firestore, Auth, Realtime Database), Web App (PWA), Browser Extension
- **AI Assistant:** "Wind Agent" — LLM-powered productivity coach with memory system
- **3 User Personas:** Skill Builder (mastery tracking), Knowledge Worker (deep work optimization), Productivity Enthusiast (habit building)
- **Core Entities:** User -> Project -> Task -> Session (work/pomodoro/break)
- **Timezone:** Default user timezone is `Asia/Saigon (UTC+7)`
- **Notion Integration:** Read-only

---

## Task Track

**Purpose**: Auto-update task status files when called by keyword.

**Activation**: When user mentions the tracker keyword.

**Timestamp Rule**:
- Use CURRENT time only (past to now), NEVER future timestamps
- Format: `YYYY-MM-DD HH:MM (UTC+7)`
- Validate: timestamp <= current time

---

#### MVP Implementation Tracker
| Field | Value |
|-------|-------|
| **Keyword** | `updated task status mvp tracker` |
| Status file | `technical-docs/task-mvp-implementation-status.md` |
| Trigger | Changes to project code, API routes, frontend components, configs |
| Actions | Update date, mark modified files, update checklist |

##### Focus Sections
| Section | Update Rule |
|---------|-------------|
| **Quick Status Overview** | Update task counts, phase progress %, status icons |
| **Timeline** | Add entry with CURRENT timestamp (UTC+7, past to now only) |

##### Keep Sections
- Troubleshoot & Verify (issues/problems only)
- Document References

---

#### Adding New Tracker (Template)

When implementing new component, add tracker section:

```markdown
#### [Component] Tracker
| Field | Value |
|-------|-------|
| **Keyword** | `updated task status [component] tracker` |
| Status file | `[path]/docs/task-[component]-status.md` |

##### Focus Sections
| Section | Update Rule |
|---------|-------------|
| **Quick Status Overview** | Update task counts, phase progress, status icons |
| **Timeline** | Add entry with CURRENT timestamp (UTC+7, past to now only) |

##### Keep Sections
- Troubleshoot & Verify
- Document References
```

##### Timeline Format
```
| YYYY-MM-DD | HH:MM | Activity description | Result summary | Status |
```

Status icons: Completed / In Progress / Warning

##### Self-Validation Rule
Before adding timeline entries:
1. Get current timestamp: `TZ='Asia/Ho_Chi_Minh' date '+%Y-%m-%d %H:%M'`
2. Validate: All new timestamps MUST be <= current time
3. **Verify file modification times** for scripts/files modified:
   ```bash
   stat --format='%y %n' /path/to/modified/file1 /path/to/file2
   ```
4. Map timeline entries to actual file modification timestamps (not estimated times)
5. Never use future timestamps (e.g., 22:30 when current is 14:23)

**Example workflow:**
```bash
# Step 1: Get current time
TZ='Asia/Ho_Chi_Minh' date '+%Y-%m-%d %H:%M'
# Output: 2026-03-05 14:30

# Step 2: Check file modification times
stat --format='%y %n' technical-docs/*.md
# Output:
# 2026-03-05 14:20:39 PLAN-v1-make10000hours-implementation.md

# Step 3: Use actual file timestamps in timeline entries
# | 2026-03-05 | 14:20 | Implementation plan created | 8 phases, 24 days | Completed |
```

---

## Doc Naming Convention

**Purpose**: Standardize document naming for easy tracking, versioning, and understanding document relationships.

### Naming Format

```
[TYPE]-v[VERSION]-[SCOPE]-[KEYWORD].md
```

| Component | Description | Example |
|-----------|-------------|---------|
| TYPE | Document category (3-8 chars) | RESEARCH, COMPARE, TECHSTACK, PLAN, SPEC |
| VERSION | Major.Minor format | v1, v2.1, v10.3 |
| SCOPE | Target system/component | make10000hours, timer, task-mgmt |
| KEYWORD | Purpose/focus (2-4 words) | tech-stack, vibe-coding-mvp, feature-compare |

### Document Types

| Type | Full Name | Purpose | Example |
|------|-----------|---------|---------|
| `RESEARCH` | Research Report | Technology/concept investigation | RESEARCH-v1-make10000hours-auth-patterns.md |
| `COMPARE` | Comparison Report | Options evaluation & comparison | COMPARE-v1-make10000hours-tech-stack.md |
| `TECHSTACK` | Tech Stack Decision | Technology selection & setup | TECHSTACK-v1-make10000hours-vibe-coding-mvp.md |
| `PLAN` | Implementation Plan | Strategy & steps | PLAN-v1-make10000hours-mvp-roadmap.md |
| `SPEC` | Specification | Technical requirements | SPEC-v1-make10000hours-api-design.md |
| `GUIDE` | Guide/Tutorial | How-to documentation | GUIDE-v1-make10000hours-setup.md |
| `DESIGN` | Architecture Design | System design & architecture | DESIGN-v1-make10000hours-data-model.md |
| `EXPLAIN` | Explanation | Concept explanation | EXPLAIN-v1-make10000hours-pomodoro-flow.md |
| `TEACH` | Teaching Material | Onboarding/learning material | TEACH-v1-make10000hours-drizzle-orm.md |

### Version Evolution Rules

```
v[MAJOR].[MINOR]

MAJOR: New investigation direction or significant scope change
MINOR: Refinement, validation, or sub-topic of same investigation
```

| Version | When to Use | Example |
|---------|-------------|---------|
| v1 → v2 | New direction or major scope change | Firebase stack → Supabase stack |
| v2 → v3 | Different hypothesis or approach | Monolith → Microservices |
| v1 → v1.1 | Sub-analysis of same finding | MVP stack → MVP stack + auth details |
| v1.1 → v1.2 | Validation of v1.1 solution | Post-deployment verification |

### Naming Examples (Good vs Bad)

```
GOOD (Clear purpose + version context):
   COMPARE-v1-make10000hours-tech-stack.md          # Initial comparison
   TECHSTACK-v1-make10000hours-vibe-coding-mvp.md   # MVP tech selection
   RESEARCH-v1-make10000hours-auth-patterns.md      # Auth research
   PLAN-v1-make10000hours-mvp-roadmap.md            # Implementation plan

BAD (Unclear or inconsistent):
   COMPARE-v1.md                                    # No scope/keyword
   make10000hours-tech-comparison.md                # No type/version
   tech-stack-notes.md                              # Missing structure
   research.md                                      # Too generic
```

### Document Relationship Tracking

For related documents, use a reference table in each doc:

```markdown
## Document Lineage

| Version | Document | Focus | Status |
|---------|----------|-------|--------|
| v1 | COMPARE-v1-make10000hours-tech-stack.md | Production-scale comparison | Completed |
| v1 | TECHSTACK-v1-make10000hours-vibe-coding-mvp.md | MVP vibe coding stack | Current |
```

---

## ASCII Diagram

**Purpose**: Create comprehensive, professional ASCII diagrams for technical documentation with 20+ diagram types organized by category.

---

### Character Set Modes

##### Basic ASCII (Maximum Compatibility)
```
Box:     + - |
Corners: + + + +
Arrows:  -> <- --> <-- => <= ==> <==
Lines:   - | / \
```
**Use for**: Emails, old systems, maximum portability

##### Extended Unicode (Better Appearance)
```
Box:     ┌ ┐ └ ┘ ─ │ ├ ┤ ┬ ┴ ┼
Double:  ╔ ╗ ╚ ╝ ═ ║ ╠ ╣ ╦ ╩ ╬
Arrows:  → ← ↑ ↓ ⇒ ⇐ ⇑ ⇓ ↔ ⇔
```
**Use for**: Code editors, terminals, Markdown, GitHub READMEs

---

### Diagram Type Catalog (20+ Types)

##### Category 0: OVERVIEW ARCHITECTURE DIAGRAMS
*High-level system overview for documentation headers*

| Type | Use Case | Audience | Complexity |
|------|----------|----------|------------|
| **Stack Overview Diagram** | System components, data flow, specs summary | All | Low-Medium |

**Stack Overview Diagram** - Use for `## 1. Overview Architecture` / `### 1.1 [System] Stack Overview`

Structure:
```
+══════════════════════════════════════════════════════════════════════════════+
║                      [SYSTEM] STACK ARCHITECTURE                             ║
+══════════════════════════════════════════════════════════════════════════════+
║                                                                              ║
║  [LAYER 1 NAME]  (e.g., FRONTEND, UI LAYER)                                ║
║  ──────────────                                                              ║
║  ┌─────────────────────┐     ┌─────────────────────┐                        ║
║  │  Component 1        │     │  Component 2        │                        ║
║  │  • item 1           │     │  • item 1           │                        ║
║  │  • item 2           │     │  • item 2           │                        ║
║  └──────────┬──────────┘     └──────────┬──────────┘                        ║
║             └─────────────┬─────────────┘                                    ║
║                           ▼                                                  ║
║  [LAYER 2 NAME]  (e.g., API LAYER, BACKEND)                                ║
║  ──────────────                                                              ║
║  ┌─────────────────────────────────────────────────────────────────────┐    ║
║  │                      COMPONENT NAME                                  │    ║
║  │                 [Runtime: Bun / Node.js]                             │    ║
║  │   • Key spec 1                                                      │    ║
║  │   • Key spec 2                                                      │    ║
║  └──────────────────────────────┬──────────────────────────────────────┘    ║
║                                 │ [protocol/action]                          ║
║                                 ▼                                            ║
║  [LAYER 3 NAME]  (e.g., DATA LAYER, STORAGE)                               ║
║  ... (repeat pattern)                                                        ║
║                                                                              ║
+══════════════════════════════════════════════════════════════════════════════+

DATA FLOW SUMMARY:
  ┌──────────┐      ┌──────────┐      ┌──────────┐      ┌──────────┐
  │ Frontend │─────▶│   API    │─────▶│   DB     │─────▶│ Response │
  └──────────┘      └──────────┘      └──────────┘      └──────────┘
```

---

##### Category 1: STRUCTURAL DIAGRAMS
*Show static structure of systems*

| Type | Use Case | Audience | Complexity |
|------|----------|----------|------------|
| **Architecture Diagram** | System components, layers, zones | All | Medium |
| **Container Diagram** | Applications, databases, services | Dev/Ops | Medium |
| **Component Diagram** | Internal modules, classes | Developers | High |
| **Network Topology** | Nodes, connections, subnets | Network/Ops | Medium |
| **Deployment Diagram** | Servers, clusters, zones | DevOps | Medium |
| **Memory Layout** | Stack, heap, segments | Low-level devs | High |
| **Directory Tree** | File/folder hierarchy | All | Low |
| **ER Diagram** | Database entities, relationships | DB devs | Medium |

##### Category 2: BEHAVIORAL DIAGRAMS
*Show dynamic behavior and interactions*

| Type | Use Case | Audience | Complexity |
|------|----------|----------|------------|
| **Sequence Diagram** | Request/response flows, API calls | Developers | Medium |
| **State Machine** | Object states, transitions | Developers | Medium |
| **Activity Diagram** | Workflows, business logic | Business/Dev | Medium |
| **Communication Diagram** | Object interactions | Developers | High |

##### Category 3: PROCESS & FLOW DIAGRAMS
*Show processes, decisions, workflows*

| Type | Use Case | Audience | Complexity |
|------|----------|----------|------------|
| **Flowchart** | Algorithms, logic flows | All | Low |
| **Swimlane Diagram** | Cross-team workflows, responsibilities | Business/Dev | Medium |
| **Decision Tree** | Troubleshooting, if-then logic | Support/Dev | Medium |
| **Causal Chain** | Root cause analysis, trigger→effect | SRE/Dev | Medium |

##### Category 4: DATA & METRICS DIAGRAMS
*Show data, comparisons, progress*

| Type | Use Case | Audience | Complexity |
|------|----------|----------|------------|
| **Comparison Table** | Before/After, options evaluation | All | Low |
| **Progress Bar** | Metrics, percentages, scores | All | Low |
| **Timeline** | Events, milestones, latency journey | All | Low |
| **Heat Map** | Bottlenecks, hot spots | SRE/Dev | Medium |
| **Gantt Chart** | Project schedules, task dependencies | PM/Dev | Medium |

---

### Diagram Selection Guide

```
+==============================================================================+
|                    DIAGRAM SELECTION GUIDE                                    |
+==============================================================================+
|                                                                              |
| QUESTION                              → DIAGRAM TYPE                         |
| ──────────────────────────────────────────────────────────────────────────── |
| "What components exist in the system?" → Architecture / Container Diagram    |
| "How do services communicate?"         → Sequence Diagram                    |
| "What happens when X occurs?"          → State Machine / Activity Diagram    |
| "Why did this fail?"                   → Causal Chain / Decision Tree        |
| "Who is responsible for what?"         → Swimlane Diagram                    |
| "What's the data structure?"           → ER Diagram / Memory Layout          |
| "What files/folders exist?"            → Directory Tree                      |
| "How does the process flow?"           → Flowchart / Activity Diagram        |
| "What's the timeline of events?"       → Timeline / Gantt Chart              |
| "Which option is better?"              → Comparison Table                    |
| "Where are the bottlenecks?"           → Heat Map / Bottleneck Diagram       |
| "What's the progress/status?"          → Progress Bar / Status Table         |
|                                                                              |
+==============================================================================+
```

---

### Detailed Templates & Examples

##### Template 1: Architecture Diagram (C4 Style - Context Level)

```
+==============================================================================+
|                           SYSTEM CONTEXT DIAGRAM                              |
+==============================================================================+
|                                                                              |
|     [External User]                              [External System]           |
|          |                                             |                     |
|          | HTTPS                                  API  |                     |
|          v                                             v                     |
|    +─────────────────────────────────────────────────────────+               |
|    │                                                         │               |
|    │                 <<System Boundary>>                     │               |
|    │                   YOUR SYSTEM                           │               |
|    │                                                         │               |
|    │  +─────────────+    +─────────────+    +─────────────+  │               |
|    │  │  Frontend   │───>│   Backend   │───>│  Database   │  │               |
|    │  │  (Next.js)  │    │  (Hono.js)  │    │ (PostgreSQL)│  │               |
|    │  +─────────────+    +─────────────+    +─────────────+  │               |
|    │                                                         │               |
|    +─────────────────────────────────────────────────────────+               |
|                                                                              |
+==============================================================================+

LEGEND:
  [External]  = External actor/system (outside boundary)
  <<...>>     = Stereotype/boundary type
  ─────>      = Data flow direction
```

##### Template 2: Sequence Diagram

```
+==============================================================================+
|                          SEQUENCE DIAGRAM: API Call                           |
+==============================================================================+

  Client          API Gateway        Auth Service       Database
    │                  │                  │                 │
    │  1. POST /login  │                  │                 │
    │ ────────────────>│                  │                 │
    │                  │  2. Validate     │                 │
    │                  │ ────────────────>│                 │
    │                  │                  │  3. Query User  │
    │                  │                  │ ───────────────>│
    │                  │                  │                 │
    │                  │                  │  4. User Data   │
    │                  │                  │ <───────────────│
    │                  │  5. JWT Token    │                 │
    │                  │ <────────────────│                 │
    │  6. 200 OK       │                  │                 │
    │ <────────────────│                  │                 │
    │                  │                  │                 │
    ▼                  ▼                  ▼                 ▼

TIMING:
  Step 1-2: ~5ms
  Step 3-4: ~50ms [HOT]
  Step 5-6: ~2ms
  Total: ~57ms
```

##### Template 3: State Machine Diagram

```
+==============================================================================+
|                     STATE MACHINE: Task Processing                            |
+==============================================================================+

                          ┌──────────────┐
                          │     TODO     │ ◄── Initial State
                          └──────┬───────┘
                                 │ start()
                                 ▼
                          ┌──────────────┐
              ┌───────────│    DOING     │───────────┐
              │           └──────┬───────┘           │
              │ pause()          │ complete()         │ cancel()
              ▼                  ▼                   ▼
       ┌──────────────┐   ┌──────────────┐   ┌──────────────┐
       │    PAUSED    │   │     DONE     │   │  CANCELLED   │
       └──────────────┘   └──────────────┘   └──────────────┘
                                 ■                   ■
                            [Terminal]          [Terminal]

TRANSITIONS:
  ─────────>  Normal transition
  ■           Terminal state (no outgoing)
  ◄──         Entry point
```

##### Template 4: Swimlane Diagram (Cross-functional)

```
+==============================================================================+
|              SWIMLANE: Feature Development Process                           |
+==============================================================================+

 Developer        │  Tech Lead        │  DevOps           │  QA Team
──────────────────┼───────────────────┼───────────────────┼───────────────────
                  │                   │                   │
  ┌─────────┐     │                   │                   │
  │ Create  │     │                   │                   │
  │   PR    │─────┼──►┌─────────┐     │                   │
  └─────────┘     │   │ Review  │     │                   │
                  │   │  Code   │     │                   │
                  │   └────┬────┘     │                   │
                  │        │          │                   │
                  │   ◇ Approved?     │                   │
                  │   │Yes    │No     │                   │
                  │   │       └───────┼───────────────────┼──► [Return]
                  │   │               │                   │
                  │   └───────────────┼──►┌─────────┐     │
                  │                   │   │ Build & │     │
                  │                   │   │ Deploy  │─────┼──►┌─────────┐
                  │                   │   └─────────┘     │   │  Test   │
                  │                   │                   │   │ Verify  │
                  │                   │                   │   └────┬────┘
                  │                   │                   │        │
                  │                   │                   │   ◇ Pass?
                  │                   │   ┌─────────┐     │   │Yes
                  │                   │   │ Release │◄────┼───┘
                  │                   │   │  Prod   │     │
                  │                   │   └─────────┘     │
──────────────────┴───────────────────┴───────────────────┴───────────────────

LEGEND:
  ┌─────┐  Activity/Task
  └─────┘
  ◇        Decision point
  ────►    Flow direction
```

##### Template 5: Directory Tree

```
+==============================================================================+
|                    PROJECT STRUCTURE                                          |
+==============================================================================+

make10000hours/
├── api/                        # Backend (Hono.js + Drizzle)
│   ├── src/
│   │   ├── db/
│   │   │   └── schema.ts       # Drizzle schema
│   │   ├── routes/
│   │   │   ├── projects.ts     # Project CRUD
│   │   │   ├── tasks.ts        # Task CRUD
│   │   │   └── sessions.ts     # Session CRUD
│   │   └── index.ts            # Hono entry point
│   ├── drizzle.config.ts       # Drizzle config
│   └── package.json
├── frontend/                   # Frontend (Next.js + shadcn/ui)
│   ├── src/
│   │   ├── app/                # Next.js app router
│   │   ├── components/         # shadcn/ui components
│   │   └── lib/                # Utilities
│   └── package.json
├── docker-compose.yml          # PostgreSQL + API
├── BRD/                        # Business Requirements
└── docs/                       # Research & documentation
```

##### Template 6: ER Diagram (Entity Relationship)

```
+==============================================================================+
|                    ER DIAGRAM: Make10000 Hours                                |
+==============================================================================+

┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│     USER        │         │    PROJECT      │         │      TASK       │
├─────────────────┤         ├─────────────────┤         ├─────────────────┤
│ *user_id    PK  │         │ *project_id PK  │         │ *task_id    PK  │
│  email          │         │  user_id    FK  │         │  project_id FK  │
│  display_name   │         │  name           │         │  title          │
│  created_at     │         │  color          │         │  status         │
└────────┬────────┘         │  is_archived    │         │  priority       │
         │                  └────────┬────────┘         │  due_date       │
         │         1:N               │                  └────────┬────────┘
         └───────────────────────────┤                           │
                                     │         1:N               │
                                     └───────────────────────────┤
                                                                 │
                                                          ┌──────┴──────┐
                                                          │   SESSION   │
                                                          ├─────────────┤
                                                          │ *session_id │
                                                          │  task_id FK │
                                                          │  type       │
                                                          │  duration   │
                                                          │  started_at │
                                                          └─────────────┘

CARDINALITY:
  ──────   One (1)
  ────<    Many (N)
```

##### Template 7: Decision Tree

```
+==============================================================================+
|                    DECISION TREE: Which Feature to Build First?               |
+==============================================================================+

                        ┌───────────────────┐
                        │ User Persona?     │
                        └─────────┬─────────┘
                                  │
        ┌─────────────────────────┼─────────────────────────┐
        │                         │                         │
        ▼                         ▼                         ▼
┌───────────────┐       ┌───────────────┐       ┌───────────────┐
│ Skill Builder │       │ Knowledge     │       │ Productivity  │
│               │       │ Worker        │       │ Enthusiast    │
└───────┬───────┘       └───────┬───────┘       └───────┬───────┘
        │                       │                       │
        ▼                       ▼                       ▼
┌───────────────┐       ┌───────────────┐       ┌───────────────┐
│ Project Mgmt  │       │ Task Mgmt     │       │ Pomodoro      │
│ - Create proj │       │ - CRUD tasks  │       │ Timer         │
│ - Track hours │       │ - Kanban view │       │ - Focus mode  │
│ - Set goals   │       │ - Priorities  │       │ - Break timer │
└───────────────┘       └───────────────┘       └───────────────┘
```

##### Template 8: Causal Chain

```
+==============================================================================+
|                    CAUSAL CHAIN: Productivity Drop                            |
+==============================================================================+

  TRIGGER              AMPLIFIER              SYMPTOM
  (Root Cause)         (Made it worse)        (What user sees)
┌──────────────┐      ┌──────────────┐      ┌──────────────┐
│ No task      │      │ Context      │      │ Low daily    │
│ prioritization│══════│ switching    │══════│ output       │
└──────┬───────┘      └──────┬───────┘      └──────┬───────┘
       │                     │                     │
       ▼                     ▼                     ▼
┌──────────────┐      ┌────────────────┐    ┌──────────────┐
│ All tasks    │      │ Every task     │    │ User feels   │
│ appear equal │      │ feels urgent   │    │ unproductive │
│ in priority  │      │ (no system)    │    │ despite work │
└──────────────┘      └────────────────┘    └──────────────┘
```

##### Template 9: Timeline Diagram

```
+==============================================================================+
|                    TIMELINE: MVP Development                                  |
+==============================================================================+

Day
  │
  1 ─┬─ [SETUP] Docker + PostgreSQL + Hono.js
     │   └─ Schema: projects, tasks, sessions
     │
  2 ─┼─ [BACKEND] API endpoints (CRUD)
     │   └─ Projects, Tasks, Sessions routes
     │
  3 ─┼─ [FRONTEND] Next.js + shadcn/ui setup
     │   └─ Layout, navigation, project list
     │
  4 ─┼─ [FRONTEND] Task management + Kanban
     │   └─ Task CRUD, drag-and-drop
     │
  5 ─┼─ [FRONTEND] Pomodoro timer + polish
     │   └─ Timer UI, session tracking, responsive
     │
  ▼

PROGRESS: ████████████████████████████████████████ 5 days
          Day 1    Day 2    Day 3    Day 4    Day 5
```

##### Template 10: Heat Map (Bottleneck Visualization)

```
+==============================================================================+
|                    LATENCY HEAT MAP: Request Path                             |
+==============================================================================+

Component          Latency    Heat Level
──────────────────────────────────────────────────────────────
Ingress            2ms        ░░ [OK]
├─► API Gateway    5ms        ░░ [OK]
│   ├─► Auth       15ms       ▒▒ [WARM]
│   ├─► Rate Limit 3ms        ░░ [OK]
│   └─► Routing    2ms        ░░ [OK]
├─► Backend API
│   ├─► Validation 8ms        ░░ [OK]
│   ├─► Business   45ms       ▓▓ [WARM]
│   ├─► DB Query   150ms      ██ [HOT] ← BOTTLENECK
│   └─► Response   5ms        ░░ [OK]
└─► Total          235ms

HEAT SCALE:
  ░░  OK       (< 20ms)
  ▒▒  WARM     (20-50ms)
  ▓▓  HOT      (50-100ms)
  ██  CRITICAL (> 100ms)
```

##### Template 11: Progress Bar / Metrics

```
+==============================================================================+
|                    OPTIMIZATION PROGRESS                                      |
+==============================================================================+

Feature Completion:
  Project Mgmt:  ████████████████████████████████████████ 100%
  Task Mgmt:     ████████████████████████████░░░░░░░░░░░░  70%
  Pomodoro:      ████████████████░░░░░░░░░░░░░░░░░░░░░░░░  40%
                 └─────────────────────────────────────────
                 0%       25%       50%       75%      100%
```

##### Template 12: Comparison / Evaluation Matrix

```
+==============================================================================+
|                    SOLUTION EVALUATION MATRIX                                 |
+==============================================================================+

┌────────┬─────────────────────┬────────┬────────┬────────┬──────────┬────────┐
│ ID     │ Solution            │ Impact │ Effort │ Risk   │ Timeline │ Score  │
├────────┼─────────────────────┼────────┼────────┼────────┼──────────┼────────┤
│ S1     │ Add DB Index        │ HIGH   │ LOW    │ LOW    │ P0       │ ★★★★★  │
│ S2     │ Enable Caching      │ HIGH   │ MEDIUM │ LOW    │ P0       │ ★★★★☆  │
│ S3     │ Optimize Queries    │ MEDIUM │ HIGH   │ MEDIUM │ P1       │ ★★★☆☆  │
│ S4     │ Scale Horizontally  │ MEDIUM │ LOW    │ LOW    │ P1       │ ★★★★☆  │
│ S5     │ Rewrite Service     │ HIGH   │ HIGH   │ HIGH   │ P2       │ ★★☆☆☆  │
└────────┴─────────────────────┴────────┴────────┴────────┴──────────┴────────┘

IMPACT vs EFFORT MATRIX:

                         HIGH IMPACT
                              ▲
                              │
    HIGH    ┌─────────────────┼─────────────────┐    LOW
    EFFORT  │      S5         │      S1 ★       │    EFFORT
            │   (Rewrite)     │   (DB Index)    │
            │      S3         │      S2         │
            │   (Optimize)    │   (Caching)     │
            ├─────────────────┼─────────────────┤
            │                 │      S4         │
            │                 │    (Scale)      │
            └─────────────────┴─────────────────┘
                              │
                              ▼
                         LOW IMPACT

RECOMMENDATION: Start with S1 (Quick Win, High Impact)
```

---

### Quality Checklist

```
Before creating:
  □ Identified target audience (technical level)
  □ Chosen appropriate diagram type
  □ Gathered required data/metrics

During creation:
  □ Used consistent character set (Basic/Extended)
  □ Added clear title/header
  □ Included legend when using custom symbols
  □ Labeled all connections with meaning
  □ Added latency/metrics where applicable
  □ Marked assumptions clearly
  □ Used status annotations appropriately
  □ Kept width under 100 characters

After creation:
  □ Renders correctly in code block
  □ Readable without external context
  □ Answers the intended question
```

---

### Quick Reference Card

```
+==============================================================================+
|                    ASCII DIAGRAM QUICK REFERENCE                              |
+==============================================================================+

TASK                              → DIAGRAM TYPE
─────────────────────────────────────────────────────────────────────
Show system overview              → Architecture / Context Diagram
Show component interaction        → Sequence Diagram
Show object lifecycle             → State Machine
Show cross-team workflow          → Swimlane Diagram
Show decision logic               → Decision Tree / Flowchart
Show root cause                   → Causal Chain
Show database structure           → ER Diagram
Show file structure               → Directory Tree
Show memory/data structure        → Memory Layout
Show network infrastructure       → Network Topology
Show project schedule             → Gantt Chart
Show metrics/progress             → Progress Bar
Compare options                   → Evaluation Matrix
Show latency distribution         → Heat Map / Bottleneck Map
Show event sequence               → Timeline
```
