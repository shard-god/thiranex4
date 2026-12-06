# Wireframe Structure & Planning – Student Assignment Manager

---

## Introduction
This document records the **low‑fidelity wireframe planning** for the seven core screens of the Student Assignment Manager mobile app.  It builds on the project foundation, research findings, personas, and user‑flow diagrams created in earlier prompts.  The purpose is to define layout, reusable components, and a simple grayscale design system that can later be turned into quick sketch‑style wireframes.

---

## Reviewed Project Requirements
- **PROJECT_FOUNDATION.md** – project goals, objectives, seven core screens, functional & non‑functional requirements.
- **USER_RESEARCH.md** – research objectives, problem analysis, user needs, and design recommendations.
- **USER_PERSONAS.md** – two representative personas (organized but busy, and deadline‑struggling).
- **USER_FLOWS.md** – eight step‑by‑step user flows and navigation diagram.

All subsequent plans respect the decisions made in those documents (mobile‑first, grayscale, simple navigation, no extra features).

---

## 1. Screen Specifications
For each screen we list purpose, primary layout sections, header/navigation, key UI elements, typical user actions, and screen connections.

### 1.1 Login / Registration
- **Purpose:** Authenticate the student and create a new account.
- **Layout Sections:**
  1. **Header** – App name/logo (centered, optional). 
  2. **Form Area** – Email field, Password field, Login button.
  3. **Toggle Area** – Link text "Don’t have an account? Register".
- **Header & Navigation:** No bottom‑tab bar; a simple back arrow is hidden because this is the entry point.
- **Buttons / Inputs:**
  - `Email` (text input)
  - `Password` (password input)
  - `Login` (primary button, dark gray)
  - `Register` (secondary text link)
- **User Actions:** Enter credentials → Tap *Login* (or *Register* → fill registration fields → *Create Account*).
- **Connections:** Successful authentication → **Dashboard**. Registration flow also ends at **Dashboard**.

### 1.2 Dashboard
- **Purpose:** Give a quick overview of workload and upcoming deadlines.
- **Layout Sections:**
  1. **Header** – Greeting (e.g., "Hi, Riya!") and a hamburger/menu icon (optional).
  2. **Metrics Row** – Three equally spaced cards: Total, Pending, Completed (numeric count).
  3. **Upcoming List** – Short list (3‑5 items) of nearest assignments with title and due date.
  4. **Bottom Tab Bar** – Home, List, Add, Calendar, Profile.
- **Buttons / Inputs:**
  - Tap on any metric card (optional deeper view – not required now).
  - Tap an upcoming item → **Assignment Details**.
- **User Actions:** Scan counts, tap an item for details, switch tabs.
- **Connections:** Bottom tab leads to other top‑level screens. Upcoming item → **Assignment Details**.

### 1.3 Assignment List
- **Purpose:** Browse, filter, and select assignments.
- **Layout Sections:**
  1. **Header** – Title "Assignments" and a filter icon.
  2. **Filter Bar** (optional collapsed) – Subject dropdown, Status toggle (All / Pending / Completed).
  3. **Assignment Cards** – Scrollable vertical list; each card shows Title, Subject, Due Date, Status badge.
  4. **Floating Action Button (FAB)** – “+” at bottom‑right to add a new assignment.
  5. **Bottom Tab Bar** – Persistent.
- **Buttons / Inputs:**
  - Card tap → **Assignment Details**.
  - FAB tap → **Add Assignment**.
  - Filter controls → list refresh.
- **User Actions:** Scroll, filter, select assignment, add new one.
- **Connections:** From FAB → **Add Assignment**; from card → **Assignment Details**.

### 1.4 Assignment Details
- **Purpose:** View full information and edit or mark the assignment.
- **Layout Sections:**
  1. **Header** – Back arrow, Title of assignment.
  2. **Content Area** – Subject, Description (multiline), Due Date, Status badge.
  3. **Action Bar** – Buttons: *Edit*, *Mark Completed / Pending*.
  4. **Bottom Tab Bar** – Persistent for quick navigation away.
- **Buttons / Inputs:**
  - *Edit* → opens **Edit Assignment** (re‑uses Add screen with pre‑filled values).
  - *Mark Completed* → toggles status, updates Dashboard counters.
- **User Actions:** Read details, change status, edit, navigate back.
- **Connections:** Back arrow → **Assignment List**; edit → **Add Assignment** (in edit mode); status change → refresh Dashboard.

### 1.5 Add Assignment (and Edit mode)
- **Purpose:** Capture a new assignment or modify an existing one.
- **Layout Sections:**
  1. **Header** – Back arrow, title "Add Assignment" (or "Edit Assignment").
  2. **Form Fields** – Title (required), Subject (dropdown), Due Date (date picker), Description (optional multiline).
  3. **Save Button** – Primary action at bottom of screen.
- **Buttons / Inputs:**
  - Text inputs, dropdown, calendar picker, *Save*.
- **User Actions:** Fill fields → *Save* → returns to **Assignment List** (or **Dashboard**).
- **Connections:** After save, list refreshed; back arrow cancels and returns to previous screen.

### 1.6 Calendar & Deadline Tracking
- **Purpose:** Visualize all assignment due dates and quickly access day‑specific tasks.
- **Layout Sections:**
  1. **Header** – Month selector (← / → arrows) and month/year label.
  2. **Month Grid** – 7‑column calendar with day cells; days containing assignments display a gray dot (or red dot for overdue).
  3. **Day Detail Panel** – Below the grid, a list of assignments due on the selected date.
  4. **Bottom Tab Bar** – Persistent.
- **Buttons / Inputs:**
  - Tap day cell → refresh Day Detail Panel.
  - Tap assignment in panel → **Assignment Details**.
- **User Actions:** Swipe months, select a day, view assignments.
- **Connections:** From day panel → **Assignment Details**; bottom tabs to other screens.

### 1.7 Student Profile
- **Purpose:** Display and edit personal information, and allow logout.
- **Layout Sections:**
  1. **Header** – Title "Profile".
  2. **Profile Card** – Avatar placeholder, Name, Email, Course/Program.
  3. **Settings List** – Items: *Edit Profile*, *Notification Preferences*, *Logout*.
  4. **Bottom Tab Bar** – Persistent.
- **Buttons / Inputs:**
  - *Edit Profile* → **Edit Profile** screen (reuse Add‑style fields).
  - *Logout* → returns to **Login** screen.
- **User Actions:** Review info, edit, log out.
- **Connections:** Edit → same form as Add Assignment (but only personal fields); logout → **Login**.

---

## 2. Consistent Design System (Low‑Fidelity)
| Element | Specification (grayscale only) |
|---------|--------------------------------|
| **Colors** | Black `#000000`, White `#FFFFFF`, Light Gray `#F2F2F2`, Medium Gray `#CCCCCC`, Dark Gray `#666666`. All UI elements use these tones; primary actions use Dark Gray, disabled use Light Gray.
| **Typography** | - *Header*: Bold, 16‑18 pt. <br> - *Sub‑header / Card titles*: Medium, 14 pt. <br> - *Body / Labels*: Regular, 12 pt. <br> - *Button text*: Bold, 14 pt.
| **Spacing** | 8 px baseline grid. Margins/paddings are multiples of 8 (8, 16, 24, 32 px). Consistent vertical rhythm across screens.
| **Buttons** | Rectangular with 4 px radius, Dark Gray background, White text. Disabled state = Medium Gray background, Dark Gray text.
| **Inputs** | Single‑line text fields: 1 px Dark Gray border, 8 px internal padding, placeholder text Medium Gray.
| **Cards** | Light Gray background, 1 px border Dark Gray, 8 px radius, vertical padding 12 px.
| **Navigation Bar** | Bottom bar height 56 px, Dark Gray background, icons/text in White. Active tab highlighted with a lighter gray indicator.
| **Icons** | Simple line icons (placeholder shapes) rendered in White on the navigation bar, Black on content areas.

---

## 3. Reusable Components
| Component | Description | Screens Used |
|-----------|-------------|--------------|
| **Header Bar** | Title + optional back arrow or hamburger. Fixed height, left‑aligned back, centered title. | All screens except Login (where only app name appears). |
| **Bottom Tab Bar** | Five equally spaced tabs with icons and labels. Persistent. | Dashboard, Assignment List, Add, Calendar, Profile. |
| **Input Field** | Text, password, or multiline area with label. | Login, Registration, Add/Edit Assignment, Edit Profile. |
| **Primary Button** | Dark‑gray filled button, rounded corners. | Login, Register, Save (Add/Edit), Mark Completed. |
| **Secondary Text Link** | Small underlined text for navigation (e.g., "Register"). | Login, Registration. |
| **Card** | Light‑gray container showing assignment summary (title, subject, date, status badge). | Assignment List, Upcoming list on Dashboard. |
| **Status Badge** | Small pill showing "Pending" (gray) or "Completed" (dark gray). | Assignment List, Assignment Details, Dashboard metrics. |
| **FAB (+ button)** | Circular accent button anchored bottom‑right, Dark Gray with white "+". | Assignment List (to open Add Assignment). |
| **Calendar Day Dot** | Small circle inside a day cell; gray for normal, red for overdue. | Calendar screen. |
| **Profile Card** | Avatar placeholder + key personal info in a card layout. | Profile screen. |
| **Modal / Dialog** (optional) | Simple confirmation overlay for delete actions (not required in wireframes). | Future screens (not included now). |

---

## 4. Wireframe Layout Sketches (text‑based)
Below are simple ASCII‑style sketches for each screen.  These are **low‑fidelity** placeholders; actual wireframes will be drawn later using a tool such as Figma or Sketch.

### 4.1 Login / Registration
```
+---------------------------+
|      Student App (Logo)   |
+---------------------------+
| Email: __________________ |
| Password: _______________ |
+---------------------------+
| [ Login ]                |
+---------------------------+
| No account? Register ▶   |
+---------------------------+
```

### 4.2 Dashboard
```
+---------------------------+
| Hi, Riya!   (☰)          |
+---------------------------+
|  Total  | Pending | Done |
|   12   |   8    | 4   |
+---------------------------+
| Upcoming Deadlines       |
| 1. Data Structures – 05/10 |
| 2. Psychology – 05/12      |
| 3. Linear Algebra – 05/14 |
+---------------------------+
| [Bottom Tab Bar]          |
+---------------------------+
```

### 4.3 Assignment List
```
+---------------------------+
| ◀ Assignments            |
| [Filter ▼]               |
+---------------------------+
| ┌───────────────────────┐ |
| │ Title: Quiz 3          │ |
| │ Subject: CS            │ |
| │ Due: May 10            │ |
| │ [Pending]              │ |
| └───────────────────────┘ |
| ┌───────────────────────┐ |
| │ Title: Essay           │ |
| │ Subject: Psychology    │ |
| │ Due: May 12            │ |
| │ [Pending]              │ |
| └───────────────────────┘ |
+---------------------------+
|   + (FAB)                |
+---------------------------+
| [Bottom Tab Bar]          |
+---------------------------+
```

### 4.4 Assignment Details
```
+---------------------------+
| ◀ Back        Assignment │
+---------------------------+
| Title: Quiz 3            |
| Subject: CS              |
| Due: May 10, 2026        |
| Description: ...          |
+---------------------------+
| [Edit]   [Mark Completed]
+---------------------------+
| [Bottom Tab Bar]          |
+---------------------------+
```

### 4.5 Add / Edit Assignment
```
+---------------------------+
| ◀ Add Assignment         |
+---------------------------+
| Title: ___________       |
| Subject: [▼]             |
| Due Date: [ calendar ]   |
| Description: ___________ |
|            ___________   |
+---------------------------+
| [ Save ]                 |
+---------------------------+
| [Bottom Tab Bar]          |
+---------------------------+
```

### 4.6 Calendar & Deadline Tracking
```
+---------------------------+
| ◀ Calendar   May 2026    |
| ←   →                    |
+---------------------------+
| Su Mo Tu We Th Fr Sa      |
|  1  2  3  4  5  6  7      |
|  8  9 10*11 12*13 14      |
| 15 16 17 18 19 20 21      |
| 22 23 24 25 26 27 28      |
| 29 30 31                 |
+---------------------------+
| Assignments due on 10:   |
| - Quiz 3 (CS)            |
| - Lab Report (Math)      |
+---------------------------+
| [Bottom Tab Bar]          |
+---------------------------+
```
(`*` indicates a dot; red for overdue would be shown later.)

### 4.7 Student Profile
```
+---------------------------+
| ◀ Profile               |
+---------------------------+
| [Avatar]                 |
| Name: Riya Patel         |
| Email: r.patel@example.com |
| Course: B.Sc. Computer Science |
+---------------------------+
| • Edit Profile           |
| • Notification Settings  |
| • Logout                 |
+---------------------------+
| [Bottom Tab Bar]          |
+---------------------------+
```
---

## 5. Responsive Layout Plan
- **Mobile (≤ 420 dp width):** Single‑column layout as shown; bottom tab bar fixed at screen bottom.
- **Tablet (≥ 600 dp width):** Increase horizontal padding to 24 px; optionally display the **Navigation Drawer** on the left instead of bottom bar, while keeping core layout identical.
- **Desktop (≥ 1024 dp width):** Center the content in a max‑width container (360‑420 dp) to preserve mobile‑first feel; navigation can be a top bar with icons.
- All components (cards, inputs, buttons) scale proportionally using the 8 px grid.

---

## Conclusion
The wireframe plan defines a clear, grayscale, mobile‑first design system and reusable UI components for the Student Assignment Manager.  With the layout sketches and component list, the next step (Prompt 6) will be to create detailed low‑fidelity wireframes for the first three screens (Login, Dashboard, Assignment List).  The structure is deliberately simple, ensuring the wireframes can be produced quickly and remain consistent across all seven screens.

---
