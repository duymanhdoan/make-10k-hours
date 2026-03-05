# TEACH-v1-make10000hours-itba-process-design

> **Version:** 1.0 | **Date:** 2026-03-04 | **Author:** Wind Agent | **Status:** Completed

**Created**: 2026-03-04
**Research Target**: ITBA Skills — Process Design, Epic/Use Case Mapping from BRD
**Mode**: Learning
**Level**: L3 — Analyze
**Type**: TEACH
**Language**: Vietnamese (vi) — body Vietnamese, structure/terms English
**Context**: BRD repository (Make10000 Hours), existing wireframe tools research
**Status**: Completed
**Researcher**: Claude Agent (deep-research skill)

---

## Key Findings

| # | Finding | Chi tiet | Bang chung | Do tin cay |
|---|---------|----------|------------|------------|
| 1 | **6-step ITBA workflow** | Quy trinh chuan tu BRD → Epic → User Story → Use Case → Process Map → Wireframe | IIBA, Bridging the Gap, BABOK | CAO |
| 2 | **4 phuong phap ve process** | Flowchart (don gian), Swimlane (cross-team), BPMN (chuan quoc te), Activity Diagram (UML) | Lucidchart, Camunda, Visual Paradigm | CAO |
| 3 | **INVEST criteria cho User Story** | Independent, Negotiable, Valuable, Estimable, Small, Testable — tieu chuan vang | Jeff Patton, IIBA, Scrum Guide | CAO |
| 4 | **RTM la xuong song** | Requirements Traceability Matrix dam bao khong mat requirement tu BRD den test | TestRail, BA Toolkit | CAO |
| 5 | **Draw.io + PlantUML la best free tools** | Mien phi, tich hop VS Code, ho tro BPMN/UML, export nhieu dinh dang | Tool comparison research | CAO |
| 6 | **Use Case co 7 thanh phan bat buoc** | Actors, Preconditions, Trigger, Main Flow, Alternate Flows, Exception Flows, Postconditions | Visual Paradigm, LogRocket | CAO |

---

## Table of Contents

1. [Tong quan — ITBA la gi va lam gi?](#1-tong-quan--itba-la-gi-va-lam-gi)
2. [Quy trinh ITBA: Tu BRD den Delivery](#2-quy-trinh-itba-tu-brd-den-delivery)
3. [Skill 1: Ve Process — 4 Phuong phap](#3-skill-1-ve-process--4-phuong-phap)
4. [Skill 2: Xac dinh Epic tu BRD](#4-skill-2-xac-dinh-epic-tu-brd)
5. [Skill 3: Viet User Story chuan INVEST](#5-skill-3-viet-user-story-chuan-invest)
6. [Skill 4: Viet Use Case Specification](#6-skill-4-viet-use-case-specification)
7. [Skill 5: Requirements Traceability Matrix (RTM)](#7-skill-5-requirements-traceability-matrix-rtm)
8. [Tools & Frameworks cho ITBA](#8-tools--frameworks-cho-itba)
9. [Thuc hanh: Ap dung vao Make10000 Hours](#9-thuc-hanh-ap-dung-vao-make10000-hours)
10. [Checklist & Templates](#10-checklist--templates)

---

## 1. Tong quan — ITBA la gi va lam gi?

### 1.1 Dinh nghia ITBA

**IT Business Analyst (ITBA)** la nguoi cau noi giua business (nghiep vu) va development team (ky thuat). ITBA chuyen doi nhu cau kinh doanh thanh yeu cau ky thuat co the thuc thi duoc.

```
+==============================================================================+
|                         ITBA — BRIDGE ROLE                                    |
+==============================================================================+
|                                                                              |
|    BUSINESS SIDE                    ITBA                    TECH SIDE        |
|    ────────────                  ──────────                ───────────       |
|                                                                              |
|    ┌──────────────┐         ┌──────────────────┐       ┌──────────────┐     |
|    │ Stakeholder  │         │  IT Business     │       │ Dev Team     │     |
|    │ "Toi can     │────────>│  Analyst         │──────>│ "OK, toi     │     |
|    │  quan ly     │         │                  │       │  se build    │     |
|    │  task..."    │         │  Dich:           │       │  Task CRUD   │     |
|    └──────────────┘         │  BRD → Epic      │       │  + Kanban    │     |
|                             │  Epic → Story    │       │  + API..."   │     |
|    ┌──────────────┐         │  Story → UseCase │       └──────────────┘     |
|    │ End User     │         │  UseCase → Spec  │                            |
|    │ "Toi muon    │────────>│  Spec → Wireframe│       ┌──────────────┐     |
|    │  timer de    │         │                  │──────>│ QA Team      │     |
|    │  tap trung"  │         │  + Process Map   │       │ "Test theo   │     |
|    └──────────────┘         │  + Data Flow     │       │  Use Case"   │     |
|                             └──────────────────┘       └──────────────┘     |
|                                                                              |
+==============================================================================+
```

### 1.2 ITBA Deliverables Map

```
+==============================================================================+
|                    ITBA DELIVERABLES — FULL LIST                              |
+==============================================================================+
|                                                                              |
|  INPUT                    ITBA PRODUCES                    OUTPUT TO         |
|  ─────                    ─────────────                    ─────────         |
|                                                                              |
|  BRD ────────────────> 1. Process Map          ────────> Stakeholders       |
|  Stakeholder           2. Epic Breakdown       ────────> Product Owner      |
|  Interviews            3. User Story Backlog   ────────> Scrum Team         |
|  User Research         4. Use Case Spec        ────────> Dev Team           |
|  Existing System       5. Wireframe/Mockup     ────────> UI/UX + Dev       |
|  Market Analysis       6. Data Flow Diagram    ────────> DB/Backend Dev    |
|                        7. RTM (Traceability)   ────────> QA + PM           |
|                        8. FRS (Functional Spec)────────> Dev + QA          |
|                        9. Non-Functional Req   ────────> DevOps + Arch     |
|                                                                              |
+==============================================================================+
```

---

## 2. Quy trinh ITBA: Tu BRD den Delivery

### 2.1 The 6-Step ITBA Workflow

```
+==============================================================================+
|                    ITBA WORKFLOW: BRD → DELIVERY                              |
+==============================================================================+

  STEP 1               STEP 2               STEP 3
  ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
  │ 1. ANALYZE   │     │ 2. DECOMPOSE │     │ 3. DETAIL    │
  │    BRD       │────>│    EPICS     │────>│    STORIES   │
  │              │     │              │     │              │
  │ Doc lai:     │     │ Chia nho:    │     │ Viet chi tiet│
  │ - As-Is flow │     │ - Feature    │     │ - User Story │
  │ - Pain points│     │   groups     │     │ - Accept.    │
  │ - Goals      │     │ - Epic cards │     │   Criteria   │
  │ - Scope      │     │ - Priority   │     │ - INVEST     │
  └──────────────┘     └──────────────┘     └──────────────┘
        │                    │                    │
        ▼                    ▼                    ▼
  STEP 4               STEP 5               STEP 6
  ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
  │ 4. SPECIFY   │     │ 5. VISUALIZE │     │ 6. TRACE     │
  │    USE CASES │────>│    PROCESS   │────>│    & VERIFY  │
  │              │     │              │     │              │
  │ Mo ta:       │     │ Ve diagram:  │     │ Dam bao:     │
  │ - Actors     │     │ - Flowchart  │     │ - RTM        │
  │ - Main flow  │     │ - Swimlane   │     │ - Review     │
  │ - Alt flows  │     │ - BPMN       │     │ - Sign-off   │
  │ - Wireframe  │     │ - Wireframe  │     │ - Handoff    │
  └──────────────┘     └──────────────┘     └──────────────┘

  TIMELINE (typical):
  ──────────────────────────────────────────────────────────
  Day 1-2        Day 3-4        Day 5-7        Day 8-10
  Analyze BRD    Epic+Story     UseCase+Process RTM+Review
```

### 2.2 Chi tiet tung buoc

#### Step 1: Analyze BRD — Doc va phan tich BRD

**Muc tieu**: Hieu toan bo buc tranh business truoc khi bat dau lam gi.

| Hoat dong | Mo ta | Output |
|-----------|-------|--------|
| Doc BRD tong the | Doc master BRD de nam scope | Ghi chu tom tat |
| Xac dinh Stakeholders | Ai quan tam, ai quyet dinh | Stakeholder Map |
| Map As-Is Process | He thong hien tai hoat dong nhu nao | As-Is Process Map |
| Xac dinh Pain Points | Van de gi can giai quyet | Pain Point List |
| Xac dinh Goals & KPIs | Thanh cong do bang gi | Goals Document |
| Xac dinh Scope | Lam gi, KHONG lam gi | In/Out Scope Table |

**Ky thuat ap dung:**
- **5W1H**: Who, What, When, Where, Why, How
- **SWOT**: Strengths, Weaknesses, Opportunities, Threats
- **Stakeholder Mapping**: Power/Interest matrix

#### Step 2: Decompose Epics — Chia BRD thanh Epics

**Muc tieu**: Nhom cac yeu cau thanh cac khoi lon (Epic) co the quan ly duoc.

> Chi tiet o [Section 4](#4-skill-2-xac-dinh-epic-tu-brd)

#### Step 3: Detail Stories — Viet User Stories

**Muc tieu**: Chuyen moi Epic thanh cac User Story nho, cu the, co the estimate.

> Chi tiet o [Section 5](#5-skill-3-viet-user-story-chuan-invest)

#### Step 4: Specify Use Cases — Mo ta chi tiet tuong tac

**Muc tieu**: Viet Use Case cho cac flow phuc tap, can dev hieu chinh xac.

> Chi tiet o [Section 6](#6-skill-4-viet-use-case-specification)

#### Step 5: Visualize Process — Ve process diagrams

**Muc tieu**: Giup tat ca moi nguoi "nhin thay" quy trinh.

> Chi tiet o [Section 3](#3-skill-1-ve-process--4-phuong-phap)

#### Step 6: Trace & Verify — Kiem tra va ban giao

**Muc tieu**: Dam bao khong mat requirement nao va dev hieu dung.

> Chi tiet o [Section 7](#7-skill-5-requirements-traceability-matrix-rtm)

---

## 3. Skill 1: Ve Process — 4 Phuong phap

### 3.1 Khi nao dung phuong phap nao?

```
+==============================================================================+
|                    PROCESS DIAGRAM SELECTION GUIDE                            |
+==============================================================================+
|                                                                              |
|  CAN HOI                                  → DUNG LOAI NAO                   |
|  ──────────────────────────────────────────────────────────────────────────  |
|  "Quy trinh don gian, it nguoi"           → FLOWCHART                       |
|  "Nhieu phong ban, ai lam gi?"            → SWIMLANE DIAGRAM                |
|  "Chuan quoc te, formal doc"              → BPMN 2.0                        |
|  "UML, mo ta he thong OOP"               → ACTIVITY DIAGRAM                |
|  "User journey, trai nghiem nguoi dung"   → USER FLOW DIAGRAM              |
|                                                                              |
+==============================================================================+
```

### 3.2 Flowchart — Co ban nhat

**Khi nao dung**: Quy trinh don gian, 1 nguoi thuc hien, it quyet dinh (< 10 buoc).

**Ky hieu:**

```
  ┌──────────┐       Rounded Rectangle = Start / End
  │  Start   │
  └──────────┘

  ┌──────────────┐   Rectangle = Activity / Task
  │ Do something │
  └──────────────┘

       ◇            Diamond = Decision (Yes/No)
      / \
    Yes   No

  ────────────>      Arrow = Flow direction
```

**Vi du: Task Creation Flow (Make10000 Hours)**

```
                    ┌──────────┐
                    │  START   │
                    └────┬─────┘
                         │
                         ▼
                ┌────────────────┐
                │ User clicks    │
                │ "New Task"     │
                └────────┬───────┘
                         │
                         ▼
                ┌────────────────┐
                │ Enter task     │
                │ title + details│
                └────────┬───────┘
                         │
                         ▼
                    ◇ Has project?
                   / \
                 Yes   No
                 /       \
                ▼         ▼
        ┌───────────┐  ┌───────────┐
        │ Assign to │  │ Create in │
        │ project   │  │ Inbox     │
        └─────┬─────┘  └─────┬─────┘
              │               │
              └───────┬───────┘
                      │
                      ▼
              ┌───────────────┐
              │ Set priority  │
              │ + due date    │
              └───────┬───────┘
                      │
                      ▼
              ┌───────────────┐
              │ Task saved    │
              │ (status: TODO)│
              └───────┬───────┘
                      │
                      ▼
                 ┌─────────┐
                 │   END   │
                 └─────────┘
```

### 3.3 Swimlane Diagram — Phan chia trach nhiem

**Khi nao dung**: Nhieu nguoi/phong ban tham gia, can thay ro AI LAM GI.

**Vi du: Pomodoro Session Flow (Make10000 Hours)**

```
+==============================================================================+
|              SWIMLANE: Pomodoro Session Flow                                  |
+==============================================================================+

  User               │  Frontend App       │  Backend/Firebase    │  Timer Engine
─────────────────────┼─────────────────────┼──────────────────────┼──────────────
                     │                     │                      │
  ┌───────────┐      │                     │                      │
  │ Select    │      │                     │                      │
  │ task      │──────┼──►┌───────────┐     │                      │
  └───────────┘      │   │ Show task │     │                      │
                     │   │ detail    │     │                      │
                     │   └─────┬─────┘     │                      │
                     │         │           │                      │
  ┌───────────┐      │         ▼           │                      │
  │ Click     │──────┼──►┌───────────┐     │                      │
  │ "Start    │      │   │ Create    │─────┼──►┌──────────────┐   │
  │  Focus"   │      │   │ session   │     │   │ Save session │   │
  └───────────┘      │   │ request   │     │   │ (status:     │   │
                     │   └───────────┘     │   │  active)     │──►│──►┌─────────┐
                     │                     │   └──────────────┘   │   │ Start   │
                     │                     │                      │   │ 25-min  │
                     │                     │                      │   │ timer   │
                     │   ┌───────────┐     │                      │   └────┬────┘
                     │   │ Show      │◄────┼──────────────────────┼───────┘
                     │   │ countdown │     │                      │
                     │   └─────┬─────┘     │                      │
                     │         │           │                      │
                     │    ◇ Timer done?    │                      │
                     │    │Yes             │                      │
                     │    ▼                │                      │
                     │   ┌───────────┐     │   ┌──────────────┐   │
                     │   │ Play      │─────┼──►│ Update       │   │
                     │   │ alarm +   │     │   │ session      │   │
                     │   │ notify    │     │   │ (completed)  │   │
                     │   └───────────┘     │   └──────────────┘   │
                     │                     │                      │
  ┌───────────┐      │                     │                      │
  │ Choose:   │      │                     │                      │
  │ Break or  │      │                     │                      │
  │ Continue  │      │                     │                      │
  └───────────┘      │                     │                      │
─────────────────────┴─────────────────────┴──────────────────────┴──────────────
```

### 3.4 BPMN 2.0 — Chuan quoc te

**Khi nao dung**: Document chinh thuc, hieu chuan ISO, compliance, enterprise.

**Ky hieu BPMN co ban:**

```
  EVENTS (hinh tron):
  ○    Start Event       (bat dau)
  ◎    Intermediate Event (giua quy trinh)
  ◉    End Event          (ket thuc)
  ⊕    Timer Event        (theo thoi gian)

  ACTIVITIES (hinh chu nhat):
  ┌──────────┐   Task         (1 cong viec)
  └──────────┘
  ┌─┬────────┐   Sub-Process  (quy trinh con)
  │+│        │
  └─┴────────┘

  GATEWAYS (hinh thoi):
  ◇    Exclusive (XOR)  — chi chon 1 nhanh
  ◆    Parallel (AND)   — chay dong thoi tat ca
  ○◇   Inclusive (OR)   — chon 1 hoac nhieu

  SWIMLANES:
  ┌─────────────────┐
  │ Pool (to chuc)  │
  │ ┌─────────────┐ │
  │ │ Lane (role)  │ │
  │ └─────────────┘ │
  └─────────────────┘
```

**Vi du: Task State Transition — BPMN (Make10000 Hours)**

```
+==============================================================================+
|              BPMN: Task Lifecycle                                             |
+==============================================================================+

  ┌─── User ──────────────────────────────────────────────────────────────────┐
  │                                                                           │
  │  ○──────►┌──────────┐────►◇────────────►┌──────────────┐────►◇           │
  │  Start   │ Create   │    │ Assign       │ Work on      │    │ Complete?  │
  │          │ Task     │    │ project?     │ Task         │    │            │
  │          └──────────┘    │              └──────────────┘    │            │
  │                       Yes│No                            Yes│No          │
  │                          │                                 │            │
  │                          ▼                                 ▼            │
  │                    ┌──────────┐                      ┌──────────┐       │
  │                    │ Assign   │                      │ Pause /  │       │
  │                    │ to Inbox │                      │ Defer    │       │
  │                    └──────────┘                      └──────────┘       │
  │                                                            │            │
  │                                                    Yes─────┘            │
  │                                                    ▼                    │
  │                                              ┌──────────┐              │
  │                                              │ Mark     │──────►◉     │
  │                                              │ Complete │      End    │
  │                                              └──────────┘              │
  │                                                                         │
  └─────────────────────────────────────────────────────────────────────────┘
```

### 3.5 Activity Diagram (UML) — Cho dev team

**Khi nao dung**: Khi can mo ta logic he thong chi tiet, cho dev hieu tu dong hoa.

**Khac Flowchart o dau**: Ho tro fork/join (xu ly song song), partition (swimlane), object flow.

```
  Activity Diagram chi dung trong UML context:
  ●     Initial node       (bat dau)
  ◉     Activity final     (ket thuc)
  ═══   Fork/Join bar      (xu ly song song)
  [condition]  Guard       (dieu kien tren transition)
```

### 3.6 So sanh 4 phuong phap

```
+==============================================================================+
|                    SO SANH 4 PHUONG PHAP VE PROCESS                          |
+==============================================================================+

┌──────────────────┬───────────┬───────────┬────────────┬───────────────────┐
│ Tieu chi         │ Flowchart │ Swimlane  │ BPMN 2.0   │ Activity Diagram  │
├──────────────────┼───────────┼───────────┼────────────┼───────────────────┤
│ Do phuc tap      │ Thap      │ Trung binh│ Cao        │ Cao               │
│ Hoc trong        │ 30 phut   │ 1 gio     │ 1-2 ngay   │ 1 ngay            │
│ Doc gia          │ Tat ca    │ Tat ca    │ BA/Dev     │ Dev               │
│ Chuan quoc te    │ Khong     │ Khong     │ ISO 19510  │ UML 2.5           │
│ Xu ly song song  │ Khong     │ Co        │ Co (AND GW)│ Co (Fork/Join)    │
│ Phan chia role   │ Khong     │ Co        │ Co (Pool)  │ Co (Partition)    │
│ Tool pho bien    │ Draw.io   │ Lucidchart│ Camunda    │ PlantUML          │
│ Khi nao dung     │ Quick flow│ Cross-team│ Enterprise │ Tech spec         │
│ Make10000 BRD    │ ★★★★★     │ ★★★★☆    │ ★★☆☆☆     │ ★★★☆☆            │
└──────────────────┴───────────┴───────────┴────────────┴───────────────────┘

RECOMMENDATION cho Make10000 Hours:
  Flowchart ★★★★★ — De doc, de ve, phu hop BRD markdown
  Swimlane  ★★★★☆ — Khi can mo ta User-Frontend-Backend
  BPMN      ★★☆☆☆ — Chua can (chua enterprise scale)
  Activity  ★★★☆☆ — Khi dev can hieu logic chi tiet
```

---

## 4. Skill 2: Xac dinh Epic tu BRD

### 4.1 Epic la gi?

**Epic** = 1 khoi chuc nang LON trong san pham, can nhieu sprint de hoan thanh.

```
  HIERARCHY:
  ┌─────────────────────────────────────────────────┐
  │ THEME (chien luoc)                              │
  │   "Giup user dat 10,000 gio luyen tap"          │
  │                                                  │
  │   ┌──────────────────────────────────────┐      │
  │   │ EPIC (tinh nang lon)                  │      │
  │   │   "Task Management System"            │      │
  │   │                                        │      │
  │   │   ┌──────────────────────────────┐    │      │
  │   │   │ FEATURE (tinh nang nho)       │    │      │
  │   │   │   "Task CRUD"                 │    │      │
  │   │   │                                │    │      │
  │   │   │   ┌────────────────────────┐  │    │      │
  │   │   │   │ USER STORY (hanh dong) │  │    │      │
  │   │   │   │ "As user, I can create │  │    │      │
  │   │   │   │  a new task..."        │  │    │      │
  │   │   │   │                        │  │    │      │
  │   │   │   │  ┌──────────────────┐  │  │    │      │
  │   │   │   │  │ TASK (ky thuat)  │  │  │    │      │
  │   │   │   │  │ "API endpoint   │  │  │    │      │
  │   │   │   │  │  POST /tasks"   │  │  │    │      │
  │   │   │   │  └──────────────────┘  │  │    │      │
  │   │   │   └────────────────────────┘  │    │      │
  │   │   └──────────────────────────────┘    │      │
  │   └──────────────────────────────────────┘      │
  └─────────────────────────────────────────────────┘
```

### 4.2 Quy trinh BRD → Epic

```
  BRD Section                  Map to Epic
  ───────────                  ───────────
  3.1 Project Management ────> EPIC-01: Project Management
  3.2 Task Management    ────> EPIC-02: Task Management
  3.2 Time Tracking      ────> EPIC-03: Time Tracking
  3.3 Focus & Deep Work  ────> EPIC-04: Focus & Deep Work
  3.4 Analysis Insights  ────> EPIC-05: Analytics Dashboard
  3.5 Site Usage Track   ────> EPIC-06: Browser Extension
  3.6 Knowledge Mgmt     ────> EPIC-07: Knowledge Management
  3.7 AI Assistant       ────> EPIC-08: Wind Agent (AI)
```

**Nguyen tac chia Epic:**
1. **Mot Epic = Mot domain nghiep vu** (khong tron lan)
2. **Mot Epic co the deliver gia tri doc lap** (user dung duoc ma khong can Epic khac)
3. **Mot Epic mat 2-6 sprint** (neu > 6 sprint → tach nho)
4. **Mot Epic co 5-15 User Stories** (neu > 15 → chia lai)

### 4.3 Epic Card Template

```
┌──────────────────────────────────────────────────────────────┐
│ EPIC-02: Task Management                                      │
├──────────────────────────────────────────────────────────────┤
│                                                                │
│ Summary:   Cho phep user tao, quan ly, sap xep cong viec     │
│                                                                │
│ Business   Giup user to chuc cong viec → tang nang suat      │
│ Value:     → tracking progress → dat muc tieu 10,000 gio     │
│                                                                │
│ Persona:   Skill Builder, Knowledge Worker, Productivity      │
│            Enthusiast                                          │
│                                                                │
│ BRD Ref:   Section 3.2 — Task Management & Work Sessions     │
│                                                                │
│ Features:  F2.1 Task CRUD                                     │
│            F2.2 Task Scheduling & Timezone                    │
│            F2.3 Task Priority System                          │
│            F2.4 Task Status Workflow                          │
│            F2.5 Pomodoro Integration                          │
│                                                                │
│ KPIs:      - User tao >= 5 task/tuan                         │
│            - Task completion rate >= 70%                       │
│            - Avg tasks per project >= 3                       │
│                                                                │
│ Priority:  P0 (MVP)    │  Effort: 3 sprints (6 weeks)       │
│                                                                │
│ Dependencies: EPIC-01 (Project phải tồn tại trước)           │
│                                                                │
└──────────────────────────────────────────────────────────────┘
```

### 4.4 Epic Prioritization — MoSCoW

```
+==============================================================================+
|                    EPIC PRIORITY MATRIX — MoSCoW                             |
+==============================================================================+

┌─────┬──────────────────────────┬──────────┬─────────────────────────────────┐
│ ID  │ Epic                     │ Priority │ Ly do                           │
├─────┼──────────────────────────┼──────────┼─────────────────────────────────┤
│ E01 │ Project Management       │ MUST     │ Container cho Task + Session    │
│ E02 │ Task Management          │ MUST     │ Core feature, user can nhat     │
│ E03 │ Time Tracking            │ MUST     │ USP: 10,000 hour tracking       │
│ E04 │ Focus & Deep Work        │ MUST     │ Pomodoro timer = key feature    │
│ E05 │ Analytics Dashboard      │ SHOULD   │ Gia tri cao nhung khong MVP     │
│ E06 │ Browser Extension        │ COULD    │ Nice-to-have, tang data         │
│ E07 │ Knowledge Management     │ COULD    │ Phase 2 feature                 │
│ E08 │ Wind Agent (AI)          │ WON'T    │ Phase 3, can data truoc         │
└─────┴──────────────────────────┴──────────┴─────────────────────────────────┘

  MVP = MUST items = E01 + E02 + E03 + E04
  Phase 2 = SHOULD + COULD = E05 + E06 + E07
  Phase 3 = WON'T (for now) = E08
```

---

## 5. Skill 3: Viet User Story chuan INVEST

### 5.1 User Story Format

```
  As a [PERSONA],
  I want to [ACTION],
  so that [BENEFIT/VALUE].
```

### 5.2 INVEST Criteria — Tieu chuan vang

```
+==============================================================================+
|                    INVEST CRITERIA                                            |
+==============================================================================+
|                                                                              |
|  I — Independent    Khong phu thuoc story khac de dev                       |
|  N — Negotiable     Co the thay doi scope khi discuss                       |
|  V — Valuable       Mang gia tri cho user (khong phai tech task)            |
|  E — Estimable      Team co the estimate (1-8 story points)                |
|  S — Small          Hoan thanh trong 1 sprint (< 3 ngay)                   |
|  T — Testable       Co acceptance criteria ro rang                          |
|                                                                              |
|  BAD: "Xay dung he thong task management"  (qua lon, khong testable)       |
|  GOOD: "As a user, I can create a new task with title and priority"        |
|                                                                              |
+==============================================================================+
```

### 5.3 Acceptance Criteria — Given-When-Then

```
  FORMAT:
  Given [PRECONDITION / CONTEXT]
  When  [ACTION / TRIGGER]
  Then  [EXPECTED RESULT]
```

### 5.4 Vi du: Epic-02 → User Stories (Make10000 Hours)

```
┌──────────────────────────────────────────────────────────────────────────┐
│ EPIC-02: Task Management                                                  │
│ Feature: F2.1 Task CRUD                                                   │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                            │
│ US-2.1.1: Create Task                                                     │
│ ─────────────────────                                                     │
│ As a Skill Builder,                                                       │
│ I want to create a new task with title, priority, and due date,           │
│ so that I can plan my practice sessions.                                  │
│                                                                            │
│ Acceptance Criteria:                                                       │
│ AC1: Given I am on the task list page,                                    │
│      When I click "New Task" and enter a title,                           │
│      Then a new task is created with status "TODO".                       │
│                                                                            │
│ AC2: Given I am creating a task,                                          │
│      When I set priority to "critical",                                   │
│      Then the task appears at the top of my task list.                    │
│                                                                            │
│ AC3: Given I create a task without selecting a project,                   │
│      When the task is saved,                                              │
│      Then it appears in my "Inbox" (unassigned tasks).                    │
│                                                                            │
│ Story Points: 3                                                            │
│ Priority: P0                                                               │
│ Sprint: 1                                                                  │
│                                                                            │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                            │
│ US-2.1.2: Edit Task                                                       │
│ ─────────────────                                                         │
│ As a Knowledge Worker,                                                    │
│ I want to edit task details (title, priority, due date, description),     │
│ so that I can update my plan as priorities change.                        │
│                                                                            │
│ Acceptance Criteria:                                                       │
│ AC1: Given I am viewing a task,                                           │
│      When I click "Edit" and change the title,                            │
│      Then the title updates immediately.                                  │
│                                                                            │
│ AC2: Given I edit a task's due date,                                      │
│      When I save, Then the calendar view updates accordingly.             │
│                                                                            │
│ Story Points: 2                                                            │
│ Priority: P0                                                               │
│ Sprint: 1                                                                  │
│                                                                            │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                            │
│ US-2.1.3: Delete Task                                                     │
│ ──────────────────                                                        │
│ As a user,                                                                │
│ I want to delete a task I no longer need,                                 │
│ so that my task list stays clean and focused.                             │
│                                                                            │
│ Acceptance Criteria:                                                       │
│ AC1: Given I am viewing a task,                                           │
│      When I click "Delete" and confirm,                                   │
│      Then the task is removed from my list.                               │
│                                                                            │
│ AC2: Given I delete a task with active sessions,                          │
│      When I confirm deletion,                                             │
│      Then the sessions are preserved but unlinked.                        │
│                                                                            │
│ Story Points: 2                                                            │
│ Priority: P1                                                               │
│ Sprint: 1                                                                  │
│                                                                            │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                            │
│ US-2.1.4: Move Task to Pomodoro                                           │
│ ─────────────────────────────                                             │
│ As a Productivity Enthusiast,                                             │
│ I want to move a task to today's Pomodoro list,                           │
│ so that I can focus on specific tasks during my work session.             │
│                                                                            │
│ Acceptance Criteria:                                                       │
│ AC1: Given I have a task in "TODO" status,                                │
│      When I drag it to the Pomodoro column,                               │
│      Then its status changes to "POMODORO".                               │
│                                                                            │
│ AC2: Given I have 3+ tasks in Pomodoro,                                   │
│      When I view my focus dashboard,                                      │
│      Then I see today's planned work with total estimated time.           │
│                                                                            │
│ Story Points: 3                                                            │
│ Priority: P0                                                               │
│ Sprint: 2                                                                  │
│                                                                            │
└──────────────────────────────────────────────────────────────────────────┘
```

### 5.5 Story Mapping — Visualization

```
+==============================================================================+
|                    USER STORY MAP — EPIC-02: Task Management                 |
+==============================================================================+

  USER JOURNEY (trai sang phai theo thoi gian su dung):
  ────────────────────────────────────────────────────────

  ACTIVITIES:  Create Task     │  Organize Task    │  Work on Task
  ─────────────────────────────┼────────────────────┼───────────────
  FEATURES:    F2.1 Task CRUD  │  F2.2 Scheduling  │  F2.4 Status
               F2.3 Priority   │  F2.5 Pomodoro    │  Workflow
  ─────────────────────────────┼────────────────────┼───────────────
               US-2.1.1 Create │  US-2.2.1 Set date│  US-2.4.1 Start
  Sprint 1     US-2.1.2 Edit   │  US-2.3.1 Set     │  US-2.4.2 Complete
  (MVP)        US-2.1.3 Delete │  priority          │
  ─────────────────────────────┼────────────────────┼───────────────
               US-2.1.5 Search │  US-2.2.2 Recur-  │  US-2.5.1 Link
  Sprint 2                     │  ring tasks        │  to Pomodoro
  (Enhance)    US-2.1.6 Filter │  US-2.2.3 Reminder│  US-2.5.2 Auto-
                               │                    │  start timer
  ─────────────────────────────┼────────────────────┼───────────────
               US-2.1.7 Bulk   │  US-2.2.4 Calendar│  US-2.4.3 Kanban
  Sprint 3     operations      │  view             │  drag-and-drop
  (Polish)     US-2.1.8 Import │                    │
  ─────────────────────────────┴────────────────────┴───────────────

  RELEASE LINE:
  ═══════════════════ MVP (Sprint 1-2) ═══════════════════
```

---

## 6. Skill 4: Viet Use Case Specification

### 6.1 Use Case co 7 thanh phan bat buoc

```
+==============================================================================+
|                    USE CASE SPECIFICATION TEMPLATE                            |
+==============================================================================+
|                                                                              |
|  1. Use Case ID & Name       UC-XXX: Ten Use Case                           |
|  2. Actor(s)                 Ai thuc hien? (Primary + Secondary)            |
|  3. Preconditions            Dieu kien TRUOC KHI bat dau                    |
|  4. Trigger                  Hanh dong nao KHOI DONG use case               |
|  5. Main Flow                Cac buoc BINH THUONG (happy path)              |
|  6. Alternate/Exception Flow Cac truong hop KHAC (edge cases)               |
|  7. Postconditions           Trang thai he thong SAU KHI hoan thanh         |
|                                                                              |
|  Optional:                                                                   |
|  8. Business Rules           Quy tac nghiep vu ap dung                      |
|  9. Data Requirements        Du lieu can thiet                              |
| 10. UI Reference             Wireframe/mockup lien quan                     |
| 11. Non-functional           Performance, security constraints              |
|                                                                              |
+==============================================================================+
```

### 6.2 Vi du: UC-001 Start Pomodoro Session

```
┌──────────────────────────────────────────────────────────────────────────┐
│ UC-001: Start Pomodoro Focus Session                                      │
├──────────────────────────────────────────────────────────────────────────┤
│                                                                            │
│ Actor(s):                                                                  │
│   Primary: User (Skill Builder / Knowledge Worker / Enthusiast)           │
│   Secondary: Timer Engine (system), Firebase (backend)                    │
│                                                                            │
│ Preconditions:                                                             │
│   PRE-1: User is logged in                                                │
│   PRE-2: User has at least 1 task in "POMODORO" status                   │
│   PRE-3: No other active session is running                              │
│                                                                            │
│ Trigger:                                                                   │
│   User clicks "Start Focus" button on a task in the Pomodoro list        │
│                                                                            │
│ Main Flow (Happy Path):                                                    │
│   1. System displays Pomodoro task list                                   │
│   2. User selects a task from the list                                    │
│   3. User clicks "Start Focus" button                                     │
│   4. System creates a new session record:                                 │
│      - type: "pomodoro"                                                    │
│      - status: "active"                                                    │
│      - task_id: selected task                                             │
│      - started_at: current timestamp (UTC)                                │
│      - planned_duration: 25 minutes (default)                             │
│   5. System starts 25-minute countdown timer                              │
│   6. System displays timer UI with:                                       │
│      - Remaining time (MM:SS)                                             │
│      - Task title                                                          │
│      - Pause/Stop buttons                                                  │
│   7. Timer counts down to 00:00                                           │
│   8. System plays notification sound                                       │
│   9. System updates session:                                               │
│      - status: "completed"                                                 │
│      - actual_duration: 25 minutes                                        │
│      - ended_at: current timestamp                                        │
│  10. System prompts: "Take a 5-minute break?"                             │
│  11. User chooses "Start Break" or "Skip"                                 │
│  12. If "Start Break" → UC-002: Start Break Session                       │
│                                                                            │
│ Alternate Flows:                                                           │
│   AF-1: User pauses timer (at step 6)                                     │
│     AF-1.1: User clicks "Pause"                                          │
│     AF-1.2: Timer stops counting                                          │
│     AF-1.3: Session status → "paused"                                    │
│     AF-1.4: User clicks "Resume" → return to step 6                     │
│                                                                            │
│   AF-2: User stops early (at step 6)                                      │
│     AF-2.1: User clicks "Stop"                                           │
│     AF-2.2: System asks "Save partial session?"                           │
│     AF-2.3a: "Yes" → save with actual_duration < 25 min                  │
│     AF-2.3b: "No" → discard session                                      │
│                                                                            │
│   AF-3: User changes task duration (at step 3)                            │
│     AF-3.1: User adjusts timer to custom duration (15/30/45/60 min)      │
│     AF-3.2: Continue from step 4 with new duration                        │
│                                                                            │
│ Exception Flows:                                                           │
│   EF-1: Another session is active (violates PRE-3)                        │
│     EF-1.1: System shows warning: "You have an active session"           │
│     EF-1.2: Options: "Stop current" or "Cancel"                          │
│                                                                            │
│   EF-2: Network disconnected during session                               │
│     EF-2.1: Timer continues locally (PWA offline)                        │
│     EF-2.2: Session syncs when connection restored                       │
│                                                                            │
│ Postconditions:                                                            │
│   POST-1: Session record saved in Firestore                              │
│   POST-2: Task's total_time incremented by session duration              │
│   POST-3: Project's total_time incremented                               │
│   POST-4: Daily streak updated (if first session today)                  │
│                                                                            │
│ Business Rules:                                                            │
│   BR-1: Default Pomodoro = 25 minutes                                    │
│   BR-2: Short break = 5 minutes (after each Pomodoro)                    │
│   BR-3: Long break = 15 minutes (after 4 Pomodoros)                      │
│   BR-4: Only 1 active session at a time                                  │
│   BR-5: Minimum session to save = 1 minute                               │
│                                                                            │
│ UI Reference: UI-v1-make10000hours-mvp-screens.md — Screen 3             │
│                                                                            │
│ Related Stories: US-2.5.1, US-2.5.2, US-2.4.1                           │
│                                                                            │
└──────────────────────────────────────────────────────────────────────────┘
```

### 6.3 Use Case Diagram (UML)

```
+==============================================================================+
|                    USE CASE DIAGRAM — Make10000 Hours MVP                     |
+==============================================================================+

                        ┌──────────────────────────────────────────┐
                        │              MAKE10000 HOURS              │
                        │              (System Boundary)            │
                        │                                          │
   ┌───────────┐        │  ┌────────────────────────────────┐      │
   │           │        │  │ UC-001: Start Pomodoro Session │      │
   │   Skill   │───────────│                                │      │
   │  Builder  │        │  └────────────────────────────────┘      │
   │           │        │                                          │
   └───────────┘        │  ┌────────────────────────────────┐      │
        │               │  │ UC-002: Start Break Session    │      │
        │          ─────── │                                │      │
        │               │  └────────────────────────────────┘      │
        │               │                                          │
   ┌───────────┐        │  ┌────────────────────────────────┐      │
   │ Knowledge │───────────│ UC-003: Create/Edit Task       │      │
   │  Worker   │        │  │                                │      │
   │           │        │  └────────────────────────────────┘      │
   └───────────┘        │                                          │
        │               │  ┌────────────────────────────────┐      │
        │          ─────── │ UC-004: Create/Edit Project    │      │
        │               │  │                                │      │
   ┌───────────┐        │  └────────────────────────────────┘      │
   │Productivity│       │                                          │
   │Enthusiast │────────── ┌────────────────────────────────┐      │
   │           │        │  │ UC-005: View Analytics         │      │
   └───────────┘        │  │                                │      │
                        │  └────────────────────────────────┘      │
                        │                                          │
                        └──────────────────────────────────────────┘
                                          │
                                          │  <<system>>
                                          ▼
                                  ┌──────────────┐
                                  │   Firebase    │
                                  │   Backend     │
                                  └──────────────┘
```

---

## 7. Skill 5: Requirements Traceability Matrix (RTM)

### 7.1 RTM la gi?

**RTM (Requirements Traceability Matrix)** la bang theo doi tung requirement tu BRD → Epic → Story → Use Case → Test Case. Dam bao **khong mat requirement nao** va **khong co code/test thua**.

### 7.2 RTM Template

```
+==============================================================================+
|                    REQUIREMENTS TRACEABILITY MATRIX                           |
+==============================================================================+

┌──────┬───────────┬─────────┬──────────┬────────────┬───────────┬───────────┐
│ Req  │ BRD       │ Epic    │ Story    │ Use Case   │ Test Case │ Status    │
│ ID   │ Section   │         │          │            │           │           │
├──────┼───────────┼─────────┼──────────┼────────────┼───────────┼───────────┤
│ R001 │ 3.2 Task  │ E02     │ US-2.1.1 │ UC-003     │ TC-001    │ Dev       │
│      │ CRUD      │         │ Create   │ Create Task│ TC-002    │           │
├──────┼───────────┼─────────┼──────────┼────────────┼───────────┼───────────┤
│ R002 │ 3.2 Task  │ E02     │ US-2.1.2 │ UC-003     │ TC-003    │ Dev       │
│      │ Edit      │         │ Edit     │ Edit Task  │ TC-004    │           │
├──────┼───────────┼─────────┼──────────┼────────────┼───────────┼───────────┤
│ R003 │ 3.2 Task  │ E02     │ US-2.1.4 │ UC-001     │ TC-010    │ Planned   │
│      │ Pomodoro  │         │ Move to  │ Start      │ TC-011    │           │
│      │           │         │ Pomodoro │ Pomodoro   │ TC-012    │           │
├──────┼───────────┼─────────┼──────────┼────────────┼───────────┼───────────┤
│ R004 │ 3.3 Focus │ E04     │ US-4.1.1 │ UC-001     │ TC-020    │ Planned   │
│      │ Timer     │         │ Start    │ Start      │ TC-021    │           │
│      │           │         │ Pomodoro │ Pomodoro   │           │           │
├──────┼───────────┼─────────┼──────────┼────────────┼───────────┼───────────┤
│ R005 │ 3.1 Proj  │ E01     │ US-1.1.1 │ UC-004     │ TC-030    │ Dev       │
│      │ CRUD      │         │ Create   │ Create Proj│ TC-031    │           │
│      │           │         │ Project  │            │           │           │
└──────┴───────────┴─────────┴──────────┴────────────┴───────────┴───────────┘

COVERAGE REPORT:
  Total BRD Requirements:  45
  Mapped to Epic:          45 (100%)
  Mapped to Story:         38 (84%)
  Mapped to Use Case:      25 (56%)
  Mapped to Test Case:     20 (44%)
  GAP: 7 requirements chua co Story → can review
```

### 7.3 RTM Validation Checklist

```
  Forward Traceability (BRD → Code):
  [ ] Moi BRD requirement co it nhat 1 Epic
  [ ] Moi Epic co it nhat 3 User Stories
  [ ] Moi critical Story co Use Case
  [ ] Moi Use Case co >= 1 Test Case

  Backward Traceability (Code → BRD):
  [ ] Moi test case link ve 1 requirement
  [ ] Khong co code "orphan" (khong ai yeu cau)
  [ ] Moi User Story trace ve BRD section

  Gap Analysis:
  [ ] Requirements khong co Story? → Missing implementation
  [ ] Stories khong co Test? → Missing QA
  [ ] Use Cases khong co BRD ref? → Gold plating (lam thua)
```

---

## 8. Tools & Frameworks cho ITBA

### 8.1 Tool Comparison Matrix

```
+==============================================================================+
|                    ITBA TOOL COMPARISON                                       |
+==============================================================================+

┌───────────────┬──────────┬──────────────┬──────────┬────────────┬───────────┐
│ Tool          │ Cost     │ Best For     │ BPMN     │ Collab     │ Rating    │
├───────────────┼──────────┼──────────────┼──────────┼────────────┼───────────┤
│ Draw.io       │ Free     │ All diagrams │ Yes      │ Google/Git │ ★★★★★    │
│ PlantUML      │ Free     │ UML/sequence │ Limited  │ Git (text) │ ★★★★☆    │
│ Miro          │ Free+    │ Brainstorm   │ Shapes   │ Real-time  │ ★★★★☆    │
│ Lucidchart    │ $7.95/mo │ Process maps │ Yes      │ Real-time  │ ★★★★★    │
│ Figma/FigJam  │ Free+    │ Wireframes   │ Template │ Real-time  │ ★★★★☆    │
│ Notion        │ Free+    │ Documentation│ No       │ Real-time  │ ★★★☆☆    │
│ Jira          │ Free+    │ Story mgmt   │ No       │ Team       │ ★★★★☆    │
│ Camunda       │ Free+    │ BPMN execute │ Full     │ Team       │ ★★★☆☆    │
│ VS Code       │ Free     │ PlantUML/MD  │ Plugin   │ Git        │ ★★★★☆    │
│ Excel/Sheets  │ Free     │ RTM tracking │ No       │ Share      │ ★★★☆☆    │
└───────────────┴──────────┴──────────────┴──────────┴────────────┴───────────┘
```

### 8.2 Recommended Tool Stack cho ITBA

```
  RECOMMENDED ITBA TOOL STACK (Free/Low cost):

  ┌────────────────────────────────────────────────────────────┐
  │                                                            │
  │  DOCUMENTATION        DIAGRAMMING        MANAGEMENT        │
  │  ──────────────       ────────────       ──────────        │
  │                                                            │
  │  ┌──────────┐        ┌──────────┐       ┌──────────┐      │
  │  │ Notion / │        │ Draw.io  │       │ Jira /   │      │
  │  │ Markdown │        │ (free)   │       │ Linear   │      │
  │  │          │        │          │       │          │      │
  │  │ BRD, FRS │        │ Process  │       │ Epics,   │      │
  │  │ Use Case │        │ maps,    │       │ Stories, │      │
  │  │ RTM      │        │ BPMN,    │       │ Backlog  │      │
  │  └──────────┘        │ ER, etc  │       └──────────┘      │
  │       │              └──────────┘            │             │
  │       │                   │                  │             │
  │       └───────────────────┼──────────────────┘             │
  │                           │                                │
  │                    ┌──────────────┐                        │
  │                    │  VS Code     │                        │
  │                    │  + PlantUML  │                        │
  │                    │  + Draw.io   │                        │
  │                    │  + Markdown  │                        │
  │                    │  + WireMD    │                        │
  │                    └──────────────┘                        │
  │                    (IDE tich hop)                          │
  │                                                            │
  └────────────────────────────────────────────────────────────┘
```

### 8.3 PlantUML — Quick Reference cho ITBA

PlantUML cho phep viet diagram bang text, luu cung code, version control duoc.

**Use Case Diagram:**
```
@startuml
left to right direction
actor "Skill Builder" as SB
actor "Knowledge Worker" as KW

rectangle "Make10000 Hours" {
  usecase "UC-001: Start Pomodoro" as UC1
  usecase "UC-003: Create Task" as UC3
  usecase "UC-004: Create Project" as UC4
}

SB --> UC1
SB --> UC3
KW --> UC3
KW --> UC4
@enduml
```

**Sequence Diagram:**
```
@startuml
actor User
participant "Frontend" as FE
participant "Firebase Auth" as Auth
database "Firestore" as DB

User -> FE: Click "Start Focus"
FE -> Auth: Verify token
Auth -> FE: Valid
FE -> DB: Create session record
DB -> FE: Session ID
FE -> User: Show timer (25:00)
@enduml
```

**Activity Diagram:**
```
@startuml
start
:User selects task;
:User clicks "Start Focus";
if (Active session exists?) then (yes)
  :Show warning;
  if (Stop current?) then (yes)
    :Stop current session;
  else (no)
    stop
  endif
endif
:Create session record;
:Start 25-min timer;
while (Timer > 0?) is (yes)
  :Countdown;
endwhile (no)
:Play notification;
:Save session;
:Prompt break;
stop
@enduml
```

---

## 9. Thuc hanh: Ap dung vao Make10000 Hours

### 9.1 Bai tap 1: Ve Process cho Feature "Task Status Workflow"

**De bai**: Tu BRD Section 3.2, ve 3 loai diagram cho task status workflow:
1. Flowchart (don gian)
2. Swimlane (User vs System)
3. Use Case Spec cho "Change Task Status"

**Reference data tu BRD:**
```
Task Status: TODO → IN_PROGRESS → POMODORO → COMPLETED
```

### 9.2 Bai tap 2: Breakdown Epic cho "Time Tracking"

**De bai**: Tu BRD Section 3.2 (Time Tracking), thuc hien:
1. Tao Epic Card
2. Liet ke 5-8 User Stories voi INVEST criteria
3. Viet Acceptance Criteria cho 2 stories
4. Tao RTM mapping

### 9.3 Bai tap 3: Full ITBA Cycle cho 1 Feature moi

**De bai**: Chon 1 feature tu BRD 3.4 (Analysis & Insights):
1. Analyze BRD section → xac dinh scope
2. Tao Epic Card voi MoSCoW priority
3. Viet 5 User Stories
4. Viet 1 Use Case Specification day du
5. Ve Swimlane diagram
6. Tao RTM cho feature do

---

## 10. Checklist & Templates

### 10.1 ITBA Daily Checklist

```
+==============================================================================+
|                    ITBA DAILY CHECKLIST                                       |
+==============================================================================+
|                                                                              |
|  ANALYZE PHASE:                                                             |
|  [ ] Doc va hieu BRD section lien quan                                      |
|  [ ] Xac dinh stakeholders va dau moi                                       |
|  [ ] Ghi lai cau hoi can clarify                                            |
|  [ ] Map As-Is process (neu co he thong cu)                                 |
|                                                                              |
|  DECOMPOSE PHASE:                                                           |
|  [ ] BRD sections → Epic cards                                              |
|  [ ] MoSCoW priority cho tung Epic                                          |
|  [ ] Xac dinh dependencies giua Epics                                       |
|  [ ] Review voi Product Owner                                               |
|                                                                              |
|  DETAIL PHASE:                                                              |
|  [ ] Epic → User Stories (INVEST check)                                     |
|  [ ] Acceptance Criteria (Given-When-Then)                                  |
|  [ ] Story Points estimation voi team                                       |
|  [ ] Story Map visualization                                                |
|                                                                              |
|  SPECIFY PHASE:                                                             |
|  [ ] Use Case Spec cho complex flows                                        |
|  [ ] Wireframe/Mockup cho UI stories                                        |
|  [ ] Data model cho new entities                                            |
|  [ ] API spec cho integration stories                                       |
|                                                                              |
|  VISUALIZE PHASE:                                                           |
|  [ ] Process Map (flowchart/swimlane)                                       |
|  [ ] Data Flow Diagram                                                      |
|  [ ] State Machine (cho stateful entities)                                  |
|  [ ] Review voi dev team                                                    |
|                                                                              |
|  TRACE PHASE:                                                               |
|  [ ] RTM cap nhat (BRD → Story → Test)                                     |
|  [ ] Gap analysis: tim requirement bi mat                                   |
|  [ ] Sign-off tu stakeholders                                               |
|  [ ] Handoff document cho dev team                                          |
|                                                                              |
+==============================================================================+
```

### 10.2 Quick Reference Card

```
+==============================================================================+
|                    ITBA QUICK REFERENCE                                       |
+==============================================================================+
|                                                                              |
|  BRD SECTION         → VE GI?                    → VIET GI?                 |
|  ───────────────────────────────────────────────────────────────────────     |
|  Feature overview     → Flowchart                 → Epic Card               |
|  User interaction     → Swimlane / Use Case Diag  → Use Case Spec          |
|  Data model           → ER Diagram                → Data Dictionary         |
|  API spec             → Sequence Diagram          → API Contract            |
|  Status/workflow      → State Machine             → Status Transition Table |
|  Cross-system         → Context Diagram           → Integration Spec        |
|  Business rules       → Decision Tree             → Business Rules Table    |
|  User flow            → User Flow Diagram         → User Story + Wireframe  |
|                                                                              |
|  USER STORY FORMAT:                                                         |
|  As a [PERSONA], I want to [ACTION], so that [BENEFIT].                    |
|                                                                              |
|  ACCEPTANCE CRITERIA FORMAT:                                                |
|  Given [CONTEXT], When [ACTION], Then [RESULT].                            |
|                                                                              |
|  USE CASE FORMAT:                                                           |
|  Actor → Trigger → Preconditions → Main Flow → Alt Flow → Postconditions  |
|                                                                              |
|  RTM FORMAT:                                                                |
|  BRD Req → Epic → Story → Use Case → Test Case → Status                   |
|                                                                              |
+==============================================================================+
```

---

## Sources & References

### Source 1: Local

| File | Relevance |
|------|-----------|
| BRD/BRD-make10000hours.md | Master BRD — system context, personas, feature map |
| BRD/3.2-task-management.md | Task management feature — used for examples |
| BRD/2-user-persona-and-use-case.md | User personas — used for actor mapping |
| technical-docs/RESEARCH-v1-make10000hours-wireframe-tools.md | Wireframe tool research — related |

### Source 3: External

| # | Source | URL | Relevance |
|---|--------|-----|-----------|
| 1 | Camunda BPMN Tutorial | https://camunda.com/bpmn/ | BPMN basics & best practices |
| 2 | Lucidchart Swimlane Guide | https://www.lucidchart.com/pages/tutorial/swimlane-diagram | Swimlane diagram methodology |
| 3 | Visual Paradigm BPMN Swimlanes | https://archimate.visual-paradigm.com/2025/01/27/comprehensive-guide-on-bpmn-swimlanes/ | BPMN swimlane details |
| 4 | Bridging the Gap — Epic Template | https://www.bridging-the-gap.com/epic-in-agile/ | Epic card best practices |
| 5 | Visual Paradigm — Theme/Epic/Story/Task | https://www.visual-paradigm.com/scrum/theme-epic-user-story-task/ | Hierarchy breakdown |
| 6 | IIBA — User Stories Tips | https://www.iiba.org/business-analysis-blogs/tips-for-writing-effective-user-stories-handling-requirements-and-user-story-details-part-3-of-4/ | INVEST criteria |
| 7 | LogRocket — Use Case Template | https://blog.logrocket.com/product-management/what-is-a-use-case-template-how-to-write/ | Use case specification |
| 8 | Visual Paradigm — Detailed Use Case Spec | https://guides.visual-paradigm.com/docs/streamlining-the-software-lifecycle-integrating-ai-use-case-modeling-with-visual-paradigms-all-in-one-platform/4-detailed-use-case-specification/ | Use case details |
| 9 | The IT BA — RTM | https://www.theitba.com/requirements-traceability-matrix-rtm/ | RTM best practices |
| 10 | Bridging the Gap — BA Process | https://www.bridging-the-gap.com/business-analysis-process/ | BA workflow framework |
| 11 | Qlerify — Process Modeling Tools | https://www.qlerify.com/post/comparing-process-modeling-tools-visio-lucidchart-miro-and-qlerify | Tool comparison |
| 12 | The BA Lab — Process Modelling Tools | https://www.thebalab.com/post/top-tools-for-process-modelling-a-comprehensive-comparison | Tool comparison |
| 13 | Miro BPMN Guide | https://miro.com/diagramming/what-is-bpmn/ | BPMN overview |
| 14 | TechTarget — Epics, Features, Stories | https://www.techtarget.com/searchsoftwarequality/tip/Epics-features-and-user-stories-explained | Agile hierarchy |

---

## Document Lineage

| Version | Document | Focus | Status |
|---------|----------|-------|--------|
| v1 | COMPARE-v1-make10000hours-tech-stack.md | Production-scale tech comparison | Completed |
| v1 | TECHSTACK-v1-make10000hours-vibe-coding-mvp.md | MVP vibe coding stack | Completed |
| v1 | UI-v1-make10000hours-mvp-screens.md | MVP UI design & screens | Completed |
| v1 | RESEARCH-v1-make10000hours-wireframe-tools.md | Wireframe tool research | Completed |
| v1 | **TEACH-v1-make10000hours-itba-process-design.md** | **ITBA skills guide** | **Current** |

---

## Related Documents

| Document | Relationship | Status |
|----------|-------------|--------|
| BRD-make10000hours.md | Input — master BRD | Completed |
| 3.2-task-management.md | Input — example feature | Draft |
| RESEARCH-v1-make10000hours-wireframe-tools.md | Related — wireframe tools | Completed |
| UI-v1-make10000hours-mvp-screens.md | Related — UI mockups | Completed |

### Suggested Next Documents

| Document | Purpose |
|----------|---------|
| SPEC-v1-make10000hours-epic-breakdown.md | Full Epic breakdown for all BRD sections |
| SPEC-v1-make10000hours-use-case-catalog.md | Complete Use Case catalog for MVP |
| GUIDE-v1-make10000hours-rtm-tracking.md | RTM template with all requirements mapped |
| DESIGN-v1-make10000hours-process-maps.md | All process diagrams (flowchart + swimlane) |

---

## Token Summary

```
Skill prompt:     ~8,000 tokens
Files scanned:    5 files | ~3,000 tokens
External queries: 0 MCP + 7 web searches
Output:           ~12,000 tokens
TOTAL:            ~23,000 tokens
Context usage:    ~12% of 200K window
Budget status:    OK
```
