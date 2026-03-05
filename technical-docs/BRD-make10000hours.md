# Business Requirement Document: Make10000 Hours

> **Version:** 2.0 | **Date:** 2026-03-04 | **Author:** Wind Agent | **Status:** Complete

---

## 1. Product Overview

### 1.1 Product Vision

Make10000 Hours is a productivity platform that helps users achieve mastery through deliberate practice by tracking focused work sessions, managing tasks, and providing personalized productivity insights.

### 1.2 Mission Statement

To empower individuals to achieve their full potential through intentional focus, structured practice, and data-driven self-improvement.

### 1.3 Core Value Proposition

| Pillar | Description |
|--------|-------------|
| Purposeful Tracking | Not just time logged, but focused time that matters |
| Habit Building | 10,000-hour principle applied to skill mastery |
| AI-Powered | Personalized guidance through an intelligent companion |
| Evidence-Based | Analytics that reveal patterns and optimize productivity |

---

## 2. System Context Diagram

```
+==============================================================================+
|                        MAKE10000 HOURS - SYSTEM CONTEXT                       |
+==============================================================================+

                        +---------------------------+
                        |       EXTERNAL USERS       |
                        |                           |
                        |  Skill     Knowledge      |
                        |  Builder   Worker         |
                        |       Productivity        |
                        |       Enthusiast          |
                        +-------------+-------------+
                                      |
                          Sign up / Login / Use
                                      |
                                      v
+----------------------+    +---------------------------+    +------------------+
|   BROWSER EXTENSION  |--->|    MAKE10000 HOURS APP    |<---|  NOTION API      |
|                      |    |       (Web PWA)           |    |  (Read-Only)     |
|  - Site tracking     |    |                           |    |                  |
|  - Usage scoring     |    |  +---------------------+  |    |  - Page listing  |
|  - Category tagging  |    |  | Firebase Platform   |  |    |  - Content read  |
|                      |    |  | - Auth              |  |    |  - Metadata      |
+----------------------+    |  | - Firestore         |  |    +------------------+
                            |  | - Realtime DB       |  |
                            |  | - Hosting           |  |
                            |  +---------------------+  |
                            +---------------------------+
                                      |
                            +---------+---------+
                            |                   |
                            v                   v
                  +----------------+   +------------------+
                  |  ANALYTICS     |   |  WIND AGENT      |
                  |  ENGINE        |   |  (AI Assistant)   |
                  |                |   |                   |
                  | - Aggregation  |   | - LLM-powered    |
                  | - Patterns     |   | - Memory system  |
                  | - Scoring      |   | - Task orchestr. |
                  +----------------+   +------------------+
```

---

## 3. User Personas

### 3.1 Persona Overview

```
+==============================================================================+
|                          USER PERSONA MAP                                     |
+==============================================================================+
|                                                                               |
|  +---------------------------+  +--------------------------+                  |
|  |  A: SKILL BUILDER        |  |  B: KNOWLEDGE WORKER     |                  |
|  |                           |  |                          |                  |
|  |  Goal: Achieve mastery    |  |  Goal: Optimize output   |                  |
|  |  Focus: Practice hours    |  |  Focus: Deep work        |                  |
|  |  Metric: 10,000 hours     |  |  Metric: Focus ratio     |                  |
|  |  Example: Learning to     |  |  Example: Developer,     |                  |
|  |  code, music, writing     |  |  designer, researcher    |                  |
|  +---------------------------+  +--------------------------+                  |
|                                                                               |
|                    +---------------------------+                              |
|                    |  C: PRODUCTIVITY          |                              |
|                    |     ENTHUSIAST             |                              |
|                    |                           |                              |
|                    |  Goal: Build habits       |                              |
|                    |  Focus: Consistency       |                              |
|                    |  Metric: Streaks          |                              |
|                    |  Example: Personal        |                              |
|                    |  development, GTD         |                              |
|                    +---------------------------+                              |
|                                                                               |
+===============================================================================+
```

### 3.2 Persona x Feature Priority Matrix

```
+==============================================================================+
|                    PERSONA x FEATURE PRIORITY MATRIX                          |
+==============================================================================+
|                                                                               |
|  Feature                  Skill      Knowledge   Productivity                |
|                           Builder    Worker      Enthusiast                   |
|  -------------------------------------------------------------------         |
|  Project Management       ****       ***         **                           |
|  Task Management          ***        ****        ****                         |
|  Time Tracking            *****      ****        ***                          |
|  Pomodoro Timer           ***        *****       ****                         |
|  Deep Focus Sessions      **         *****       ***                          |
|  Activity Analytics       ****       ***         *****                        |
|  Site Usage Tracking      **         ****        ***                          |
|  Internal Notes           ***        ****        **                           |
|  Notion Integration       **         ****        **                           |
|  Wind Agent (AI)          ***        ***         ****                         |
|                                                                               |
|  Legend: * = Low   ** = Medium   *** = High                                  |
|          **** = Very High   ***** = Critical                                 |
+===============================================================================+
```

---

## 4. Feature Architecture Map

```
+==============================================================================+
|                    MAKE10000 HOURS - FEATURE ARCHITECTURE                     |
|                         (4-Layer MECE Structure)                              |
+==============================================================================+
|                                                                               |
|  LAYER 1: ORGANIZATION (Structure & Planning)                                |
|  +---------------------------+    +---------------------------+              |
|  | 3.1 Project Management    |    | 3.2 Task Management       |              |
|  |                           |    |                           |              |
|  | - Project CRUD            |--->| - Task CRUD               |              |
|  | - Color + Icon coding     |    | - Status workflow         |              |
|  | - Archive / Unarchive     |    | - Priority levels         |              |
|  | - Project analytics       |    | - Scheduling + time block |              |
|  +---------------------------+    +-------------+-------------+              |
|                                                 |                            |
|  - - - - - - - - - - - - - - - - - - - - - - - | - - - - - - - - - - - -    |
|                                                 v                            |
|  LAYER 2: EXECUTION (Active Work)                                            |
|  +---------------------------+    +---------------------------+              |
|  | 3.3 Time Tracking         |    | 3.4 Focus & Deep Work     |              |
|  |                           |    |                           |              |
|  | - Session management      |<-->| - Pomodoro timer (25min)  |              |
|  | - Manual time entry       |    | - Deep focus (60-90min)   |              |
|  | - Duration tracking       |    | - Break management        |              |
|  | - Session history         |    | - Distraction blocking    |              |
|  +-------------+-------------+    +-------------+-------------+              |
|                |                                |                            |
|  - - - - - - -|- - - - - - - - - - - - - - - - | - - - - - - - - - - - -    |
|                v                                v                            |
|  LAYER 3: INTELLIGENCE (Data & Analysis)                                     |
|  +---------------------------+    +---------------------------+              |
|  | 3.5 Analytics & Insights  |    | 3.6 Site Usage Tracking   |              |
|  |                           |    |                           |              |
|  | - Activity analytics      |<-->| - Browser monitoring      |              |
|  | - Work metrics            |    | - Productivity scoring    |              |
|  | - Productivity patterns   |    | - Category breakdown      |              |
|  | - Focus analytics         |    | - Usage trends            |              |
|  | - Project distribution    |    |                           |              |
|  | - Unified dashboard       |    | (Browser Extension req.)  |              |
|  +-------------+-------------+    +---------------------------+              |
|                |                                                             |
|  - - - - - - -|- - - - - - - - - - - - - - - - - - - - - - - - - - - - -    |
|                v                                                             |
|  LAYER 4: GUIDANCE (AI & Knowledge)                                          |
|  +---------------------------+    +---------------------------+              |
|  | 3.7 Wind Agent (AI)       |    | 3.8 Knowledge Management  |              |
|  |                           |    |                           |              |
|  | - Personalization         |    | - Internal notes          |              |
|  | - Memory system           |<-->| - Folder structure        |              |
|  | - Task orchestration      |    | - Rich text editing       |              |
|  | - Pattern recognition     |    | - Notion integration      |              |
|  | - Productivity coaching   |    |   (read-only)             |              |
|  | - Multi-language          |    | - Search & filter         |              |
|  +---------------------------+    +---------------------------+              |
|                                                                               |
+===============================================================================+
```

---

## 5. Cross-Feature Data Flow

```
+==============================================================================+
|                     CROSS-FEATURE DATA FLOW                                   |
+==============================================================================+

  USER ACTION          RAW DATA             ANALYTICS             AI LAYER
  (Input)              (Storage)            (Processing)          (Output)
  =========            ========             ==========            ========

  Create Project  ---> Project doc    ---+
                                         |
  Create Task     ---> Task doc      ---+---> Project Stats  ---+
                                         |    Task Metrics      |
  Start Pomodoro  ---> Session doc   ---+---> Focus Analytics --+--> Wind Agent
                                         |    Time Analysis     |    analyzes
  Track Site      ---> Usage doc     ---+---> Productivity   ---+    patterns
  (Extension)                            |    Score              |
                                         |                      |
  Write Note      ---> Note doc      ---+---> Search Index   ---+--> Coaching
                                         |                      |    recommendations
  Query Notion    ---> Cache         ---+                       |
                                                                |
                                                                v
                                                    +---------------------+
                                                    |   PERSONALIZED      |
                                                    |   INSIGHTS          |
                                                    |                     |
                                                    | - Optimal work time |
                                                    | - Focus suggestions |
                                                    | - Habit coaching    |
                                                    | - Task priorities   |
                                                    +---------------------+
```

---

## 6. Entity Relationship Diagram

```
+==============================================================================+
|                     CORE DATA MODEL (ER DIAGRAM)                              |
+==============================================================================+

  +------------------+         +-------------------+        +------------------+
  |      USER        |         |     PROJECT       |        |      TASK        |
  |------------------|         |-------------------|        |------------------|
  | userId (PK)      |--1:N-->| projectId (PK)    |--1:N->| taskId (PK)      |
  | email            |        | userId (FK)       |        | projectId (FK)   |
  | displayName      |        | name              |        | userId (FK)      |
  | timezone         |        | color             |        | title            |
  | preferences      |        | icon              |        | description      |
  | createdAt        |        | description       |        | status           |
  +------------------+        | isArchived        |        | priority         |
         |                    | createdAt         |        | scheduledDate    |
         |                    +-------------------+        | estimatedMinutes |
         |                                                 | hidePomodoro     |
         |                                                 | createdAt        |
         |                                                 +--------+---------+
         |                                                          |
         |                                                         1:N
         |                                                          |
         |    +------------------+                         +--------v---------+
         |    |     FOLDER       |                         |     SESSION      |
         |    |------------------|                         |------------------|
         +--->| folderId (PK)    |                         | sessionId (PK)   |
         |    | userId (FK)      |                         | taskId (FK)      |
         |    | name             |                         | userId (FK)      |
         |    | parentId (FK)    |                         | type             |
         |    | createdAt        |                         | startTime        |
         |    +--------+---------+                         | endTime          |
         |             |                                   | duration         |
         |            1:N                                  | status           |
         |             |                                   +------------------+
         |    +--------v---------+
         |    |      NOTE        |
         |    |------------------|
         |    | noteId (PK)      |
         |    | folderId (FK)    |
         |    | userId (FK)      |
         |    | title            |
         |    | content          |
         |    | taskId (FK)      |   (optional association)
         |    | createdAt        |
         |    +------------------+
         |
         |    +------------------+         +-------------------+
         |    |     MEMORY       |         |   SITE USAGE      |
         |    |------------------|         |-------------------|
         +--->| memoryId (PK)    |    +--->| usageId (PK)      |
         |    | userId (FK)      |    |    | userId (FK)       |
         |    | key              |    |    | domain            |
         |    | value            |    |    | category          |
         |    | context          |    |    | duration          |
         |    | createdAt        |    |    | productivityScore |
         |    +------------------+    |    | date              |
         |                            |    +-------------------+
         +----------------------------+
```

---

## 7. Task Status State Machine

```
+==============================================================================+
|                     TASK STATUS STATE MACHINE                                 |
+==============================================================================+

                            +===========+
                            |   todo    |
                            | (default) |
                            +===========+
                                  |
                    User starts working on task
                                  |
                                  v
                          +--------------+
                          | in_progress  |
                          +--------------+
                            |          |
               User moves   |          |  User completes
               to Pomodoro   |          |  task directly
                            |          |
                            v          v
                     +----------+  +===========+
                     | pomodoro |  | completed |
                     | (today)  |  +===========+
                     +----------+       ^
                            |           |
                   Pomodoro session      |
                   completes task        |
                            |           |
                            +-----------+

  +-----------------------------------------------------------------+
  | Status       | Description                                      |
  |--------------|--------------------------------------------------|
  | todo         | Task queued, not yet started                     |
  | in_progress  | Actively being worked on                         |
  | pomodoro     | Scheduled for today's focused work               |
  | completed    | Task finished                                    |
  +-----------------------------------------------------------------+

  Notes:
  - Any status can revert to "todo" (user resets)
  - "pomodoro" status is auto-assigned for today's work queue
  - Completed tasks are soft-deleted (archived, not removed)
```

---

## 8. Session Types & Flow

```
+==============================================================================+
|                     SESSION TYPE CLASSIFICATION                               |
+==============================================================================+

  +----------+    +------------+    +-----------+    +----------+    +----------+
  | manual   |    | pomodoro   |    | shortBreak|    | longBreak|    | deepFocus|
  |          |    |            |    |           |    |          |    |          |
  | User-set |    | 25 min     |    | 5 min     |    | 15-30 min|    | 60-90min |
  | duration |    | fixed      |    | after each|    | after 4  |    | extended |
  |          |    | work block |    | pomodoro  |    | pomodoros|    | deep work|
  +----------+    +------+-----+    +-----------+    +----------+    +----------+
                         |
                         v
          +-------------------------------+
          |    POMODORO CYCLE FLOW        |
          +-------------------------------+
          |                               |
          |  [Work 25m] -> [Break 5m] -+  |
          |  [Work 25m] -> [Break 5m]  |  |
          |  [Work 25m] -> [Break 5m]  |  |
          |  [Work 25m] -> [Long 15m]--+  |
          |       ^                    |  |
          |       +--------------------+  |
          |         (repeat cycle)        |
          +-------------------------------+


  SESSION LIFECYCLE:
  ==================

  User clicks    Timer        Timer         Session
  "Start"        running      completes     recorded
     |              |            |             |
     v              v            v             v
  +--------+   +--------+   +--------+   +--------+
  | IDLE   |-->| ACTIVE |-->| DONE   |-->| SAVED  |
  +--------+   +--------+   +--------+   +--------+
                   |                         ^
                   |  (network disconnect)   |
                   v                         |
               +--------+                   |
               | PAUSED |----(reconnect)-----+
               | (local)|
               +--------+
```

---

## 9. Productivity Scoring Model

```
+==============================================================================+
|                     PRODUCTIVITY SCORING MODEL                                |
|                     (Browser Extension Feature)                               |
+==============================================================================+

  SITE CATEGORIES:
  ================

  +--------------------+    +--------------------+    +--------------------+
  | PRODUCTIVE (+)     |    | NEUTRAL (0)        |    | DISTRACTING (-)    |
  |--------------------|    |--------------------|    |--------------------|
  | github.com         |    | google.com         |    | facebook.com       |
  | stackoverflow.com  |    | gmail.com          |    | youtube.com        |
  | docs.google.com    |    | weather.com        |    | reddit.com         |
  | notion.so          |    | maps.google.com    |    | twitter.com        |
  | figma.com          |    | news sites         |    | instagram.com      |
  +--------------------+    +--------------------+    +--------------------+

  SCORING FORMULA:
  ================

  Productivity Score = (Productive Time - Distracting Time) / Total Time x 100

  Range: -100% (all distracting) ... 0% (neutral) ... +100% (all productive)

  EXAMPLE CALCULATION:
  ====================

  Total browsing: 8 hours
  Productive:     5 hours (+)
  Neutral:        2 hours (0)
  Distracting:    1 hour  (-)

  Score = (5 - 1) / 8 x 100 = 50%

  SCORE VISUALIZATION:
  ====================

  -100%                    0%                    +100%
    |=====================|=====================|
    |     DISTRACTING     |      PRODUCTIVE     |
    |                     |          ^           |
    |                     |          |           |
    |                     |       50% (example)  |
```

---

## 10. Cross-Feature Swimlane Diagram

```
+==============================================================================+
|                 CROSS-FEATURE SWIMLANE: USER DAILY WORKFLOW                   |
+==============================================================================+

  Time ---->  Morning         Mid-Morning       Afternoon        Evening
              8:00             10:00              14:00           18:00
              |                |                  |               |

  PROJECT     |  Review        |                  |               |
  MGMT        |  projects      |                  |               |
              |  [Dashboard]   |                  |               |
              |       |        |                  |               |
              v       v        |                  |               |

  TASK        |  Pick tasks    |  Review          |  Close        |
  MGMT        |  for today     |  progress        |  completed    |
              |  [Pomodoro     |  [Status         |  tasks        |
              |   Queue]       |   update]        |               |
              |       |        |       |          |       |       |
              v       v        v       v          v       v       v

  FOCUS &     |  Pomodoro #1   |  Pomodoro #3     |  Deep focus   |
  DEEP WORK   |  Pomodoro #2   |  Pomodoro #4     |  session      |
              |  [25min x 2]   |  [25min x 2]     |  [60-90min]   |
              |       |        |       |          |       |       |
              v       v        v       v          v       v       v

  TIME        |  Sessions      |  Sessions        |  Session      |
  TRACKING    |  recorded      |  recorded        |  recorded     |
              |  [auto-log]    |  [auto-log]      |  [auto-log]   |
              |       |        |       |          |       |       |
              v       v        v       v          v       v       v

  SITE        |  ............  |  ..............  |  ...........  |
  TRACKING    |  Browser extension tracking continuously         |
              |  [productive / neutral / distracting scoring]    |
              |       |        |       |          |       |       |
              v       v        v       v          v       v       v

  ANALYTICS   |                |  Check mid-day   |  Review       |
              |                |  dashboard       |  daily        |
              |                |  [Patterns]      |  summary      |
              |                |       |          |       |       |
              v                v       v          v       v       v

  WIND        |  Morning       |  Suggest         |  Evening      |
  AGENT       |  briefing      |  break /         |  review +     |
              |  [AI coach]    |  next task       |  coaching     |
              |                |  [AI assist]     |  [AI summary] |

  NOTES       |  Capture idea  |  Meeting notes   |  Reflection   |
              |  [Quick note]  |  [Rich text]     |  [Journal]    |
```

---

## 11. Technical Architecture

```
+==============================================================================+
|                     TECHNICAL ARCHITECTURE STACK                              |
+==============================================================================+

  CLIENT LAYER
  +------------------------------------------------------------------+
  |                                                                    |
  |  +-------------------+  +-------------------+  +----------------+ |
  |  |   Web App (PWA)   |  | Browser Extension |  | Future: Mobile | |
  |  |                   |  |                   |  | (React Native) | |
  |  | - React / Vue     |  | - Chrome MV3      |  |                | |
  |  | - Service Worker  |  | - Firefox          |  |                | |
  |  | - IndexedDB       |  | - Edge             |  |                | |
  |  | - Responsive      |  | - Site tracking    |  |                | |
  |  +-------------------+  +-------------------+  +----------------+ |
  |                                                                    |
  +-------------------------------+------------------------------------+
                                  |
                           HTTPS / WSS
                                  |
  API & SERVICES LAYER            v
  +------------------------------------------------------------------+
  |                                                                    |
  |  +-------------------+  +-------------------+  +----------------+ |
  |  | Firebase Auth     |  | Cloud Functions   |  | Notion API     | |
  |  |                   |  |                   |  | (External)     | |
  |  | - Email/Password  |  | - Business logic  |  |                | |
  |  | - Google OAuth    |  | - Data validation |  | - Read-only    | |
  |  | - GitHub OAuth    |  | - AI orchestration|  | - Page access  | |
  |  | - JWT tokens      |  | - Notifications   |  | - Search       | |
  |  +-------------------+  +-------------------+  +----------------+ |
  |                                                                    |
  +-------------------------------+------------------------------------+
                                  |
  DATA LAYER                      v
  +------------------------------------------------------------------+
  |                                                                    |
  |  +-------------------+  +-------------------+  +----------------+ |
  |  | Firestore         |  | Realtime Database |  | Cloud Storage  | |
  |  |                   |  |                   |  |                | |
  |  | - Users           |  | - Timer state     |  | - Attachments  | |
  |  | - Projects        |  | - Active sessions |  | - Exports      | |
  |  | - Tasks           |  | - Presence        |  | - Backups      | |
  |  | - Sessions        |  | - Live sync       |  |                | |
  |  | - Notes           |  |                   |  |                | |
  |  | - Site Usage      |  |                   |  |                | |
  |  | - AI Memory       |  |                   |  |                | |
  |  +-------------------+  +-------------------+  +----------------+ |
  |                                                                    |
  +------------------------------------------------------------------+

  REAL-TIME SYNC FLOW:
  ====================

  Device A                    Firebase                    Device B
     |                           |                           |
     |-- Update task status ---->|                           |
     |   (optimistic UI)        |                           |
     |                          |-- WebSocket push -------->|
     |                          |   (< 2s latency)         |
     |<-- Confirm --------------|                           |
     |   (< 500ms)             |                           |
```

---

## 12. Non-Functional Requirements Summary

```
+==============================================================================+
|                     NFR DASHBOARD                                             |
+==============================================================================+

  PERFORMANCE                    RELIABILITY
  +--------------------------+   +--------------------------+
  | Pomodoro Sync  < 100ms   |   | Database      99.99%    |
  | Timer Action   < 200ms   |   | Timer Service 99.99%    |
  | Task CRUD      < 300ms   |   | API Services  99.95%    |
  | Search         < 500ms   |   | Web App       99.9%     |
  | Analytics      < 500ms   |   | Real-time     99.9%     |
  | Note Sync      < 1s      |   |                         |
  | Page Load      < 1.5s    |   | RPO: < 1hr (DB)        |
  |                          |   | RTO: < 2hr (DB)        |
  +--------------------------+   +--------------------------+

  SECURITY                       SCALABILITY
  +--------------------------+   +--------------------------+
  | TLS 1.3 everywhere       |   | Year 1:  10,000 users   |
  | Firebase Auth + OAuth    |   | Year 2:  50,000 users   |
  | AES-256 at rest           |   | Year 3: 200,000 users   |
  | CSRF + XSS protection    |   |                         |
  | Rate limit: 100 req/min  |   | Concurrent: 10,000+    |
  | 2FA (TOTP)               |   | API/day: 1M -> 100M    |
  | GDPR compliant           |   | Auto-scaling (K8s)     |
  +--------------------------+   +--------------------------+

  USABILITY                      MONITORING
  +--------------------------+   +--------------------------+
  | WCAG 2.1 Level AA        |   | Response Time alerting  |
  | Time to first value <5m  |   | Error rate tracking     |
  | Responsive (320-1440px)  |   | Uptime monitoring       |
  | Keyboard shortcuts       |   | Business metrics        |
  | Multi-language (VI, EN)  |   | Real-time dashboards    |
  +--------------------------+   +--------------------------+
```

---

## 13. Success Metrics

```
+==============================================================================+
|                     SUCCESS METRICS FRAMEWORK                                 |
+==============================================================================+

  USER ENGAGEMENT               PRODUCTIVITY IMPACT
  +--------------------------+  +--------------------------+
  | DAU (Daily Active Users) |  | Avg focus time / user    |
  | WAU (Weekly Active)      |  | Task completion rate     |
  | Session completion rate  |  | User-reported gains      |
  | Retention (7d, 30d)      |  | Habit formation rate     |
  +--------------------------+  +--------------------------+

  PLATFORM METRICS
  +--------------------------+
  | Feature usage rates      |
  | Time logged per user     |
  | Projects created / user  |
  | AI interaction rate      |
  +--------------------------+

  MEASUREMENT FLOW:
  =================

  User Activity ---> Event Tracking ---> Aggregation ---> Dashboard
       |                                                      |
       |                                                      v
       +------- Feedback Loop <-------- Insights --------+
```

---

## 14. Roadmap Timeline

```
+==============================================================================+
|                     PRODUCT ROADMAP                                           |
+==============================================================================+

  PHASE 1 (Current)          PHASE 2               PHASE 3              PHASE 4
  MVP & Core                 Enhanced Focus         Social + Analytics   Ecosystem
  ========================   ==================     ==================   =========

  +--------------------+     +------------------+   +----------------+   +-------+
  | Project Management |     | Adv. distraction |   | Team collab    |   | iOS   |
  | Task Management    |     |   blocking       |   | Shared projects|   | app   |
  | Time Tracking      |     | Smart break      |   | Leaderboards   |   |       |
  | Pomodoro Timer     |     |   suggestions    |   | Challenges     |   | Andrd |
  | Deep Focus         |     | Focus music /    |   |                |   | app   |
  | Analytics          |     |   sound          |   | ML predictions |   |       |
  | Site Usage         |     |                  |   | Forecasting    |   | Deskt |
  | Notes              |     |                  |   | Benchmarking   |   | app   |
  | Notion Integration |     |                  |   |                |   |       |
  | Wind Agent (AI)    |     |                  |   |                |   | 3rd   |
  |                    |     |                  |   |                |   | party |
  +--------------------+     +------------------+   +----------------+   | API  |
                                                                         +-------+

  |----- Now ----------|------ Next ------------|------ Later --------|-- Future -|
```

---

## 15. Constraints & Assumptions

### 15.1 Constraints

| Constraint | Impact |
|------------|--------|
| Read-only Notion integration | Cannot write back to Notion |
| Browser extension required for site tracking | Limits mobile site tracking |
| Timezone dependency (user-configured) | Default: Asia/Saigon (UTC+7) |

### 15.2 Assumptions

| Assumption | Rationale |
|------------|-----------|
| Users have internet connectivity | Cloud-first architecture |
| Users commit to consistent usage | Habit formation requires daily use |
| Browser extension adoption | Full feature set depends on extension |

---

## 16. Document Index

```
+==============================================================================+
|                     BRD DOCUMENT INDEX                                        |
+==============================================================================+

  File                                    Section    Description
  -----------------------------------------------------------------------
  BRD-make10000hours.md                   All        Master overview (this file)
  2-user-persona-and-use-case.md          2          Personas, workflows, metrics
  3.1-project-management.md              3.1        Project CRUD, data model, API
  3.2-task-management.md                 3.2        Task workflow, scheduling, API
  3.2-time-tracking-system.md            3.3        Session types, time recording
  3.3-focus-deep-work-system.md          3.4        Pomodoro, deep focus, analytics
  3.4-analysis-insights-system.md        3.5        Activity, work, focus analytics
  3.5-site-usage-and-productivity-tracking.md  3.6  Browser tracking, scoring
  3.6-knowledge-management-system.md     3.7        Notes, Notion integration
  3.7-ai-assistant-system.md             3.8        Wind Agent AI system
  4.technical-requirement.md             4          Architecture, data, integration
  5.non-functional-requirements.md       5          Performance, security, scale
  6-integration-requirements.md          6          Notion, future integrations
  7.success-metrics.md                   7          KPIs and measurement
  8.future-roadmap.md                    8          Phase 2-4 planning
  9.constraints-Assumptions.md           9          Constraints and assumptions
```

---

*End of Business Requirement Document*
