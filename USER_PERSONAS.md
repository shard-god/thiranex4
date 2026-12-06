# User Personas – Student Assignment Manager

---

## Introduction
This document presents two **fictional** user personas that capture the range of needs and challenges identified in the preliminary research (see *USER_RESEARCH.md*).  The personas are **design representations only**; they are not based on actual interviews or survey data.  They will guide the design of the seven application screens and inform feature prioritisation.

---

## Persona 1 – *Organized but Busy Student*

| Attribute | Details |
|-----------|---------|
| **Name** | **Riya Patel** |
| **Age** | 20 |
| **Educational Background** | 2nd‑year Computer Science undergraduate, full‑time enrolment. |
| **Student Profile** | Lives on‑campus in a shared dorm. Takes five courses this semester (Data Structures, Algorithms, Linear Algebra, Psychology, and a Humanities elective). Involved in a coding club and part‑time tutoring.
| **Goals** | - Keep track of assignments for all subjects without missing any deadlines.<br>- Quickly add new tasks between classes.<br>- Get an at‑a‑glance view of upcoming work to plan study sessions.
| **Needs** | • Centralised list of assignments, filterable by subject.<br>• Visual calendar that highlights due dates.<br>• Easy status toggle (Pending → Completed).<br>• Minimal‑click workflow for adding tasks.
| **Frustrations** | • Switching between a notebook, Google Calendar, and a to‑do app wastes time.<br>• Forgetting to mark assignments as done after submission.<br>• Over‑booking study time because she cannot see all deadlines together.
| **Technology Usage** | • Android smartphone (primary), Laptop (secondary).<br>• Regularly uses Google Calendar, Discord, and the university LMS.<br>• Comfortable with mobile apps; prefers dark‑mode UI but can work in grayscale for wireframes.
| **Assignment Management Habits** | - Records assignments in a paper planner **and** adds them to Google Calendar manually.<br>- Uses color‑coded sticky notes for high‑priority tasks.<br>- Checks email reminders nightly.
| **Expected Benefits from the App** | • Consolidates all assignments in one place, reducing tool‑switching.<br>• Auto‑populates calendar events when a new assignment is added.
> *Assumption:* Riya’s hectic schedule makes a quick‑add screen valuable.

---

## Persona 2 – *Student Who Struggles with Deadlines*

| Attribute | Details |
|-----------|---------|
| **Name** | **Javier Lopez** |
| **Age** | 22 |
| **Educational Background** | 4th‑year Business Administration student, part‑time job as a barista.
| **Student Profile** | Commutes from a shared apartment off‑campus. Takes four courses (Marketing, Accounting, Statistics, and Elective Art). Works 20 hrs/week and often studies late evenings.
| **Goals** | - Never miss a submission deadline.
- Reduce anxiety around upcoming assignments.
- Have a simple, low‑effort way to capture tasks on the go.
| **Needs** | • Automatic reminders/notifications for upcoming due dates.<br>• Simple list view without complex filters.
> • Visual cue (e.g., red highlight) for overdue items.
| **Frustrations** | • Forgets deadlines despite setting phone alarms.
• Finds spreadsheets cumbersome and often loses the file.
• Overwhelmed by multiple apps; wants a single place for academic tasks.
| **Technology Usage** | • Android phone (primary), occasional use of a public library computer.
• Relies on the phone’s default Calendar and a basic notes app.
• Prefers straightforward, low‑learning‑curve interfaces.
| **Assignment Management Habits** | - Writes assignments on a small notepad kept in his backpack.
- Occasionally enters them into a generic to‑do list app (e.g., Microsoft To‑Do) but rarely updates it.
- Checks email for professor announcements only when prompted.
| **Expected Benefits from the App** | • Consolidated view of all deadlines on a calendar with push notifications.
• Quick entry form that can be opened from the home screen.
> *Assumption:* Javier needs a “set‑and‑forget” system that nudges him before each deadline.

---

## Goals and Frustrations Summary
| Persona | Primary Goals | Main Frustrations |
|---------|--------------|-------------------|
| **Riya** | Keep a unified assignment list; plan study sessions; swiftly add tasks. | Tool‑fragmentation; forgetting to mark completed tasks; over‑booking. |
| **Javier** | Never miss deadlines; reduce anxiety; simple capture of tasks. | Missed deadlines despite reminders; cumbersome spreadsheets; app overload. |

---

## Needs and Expectations
- **Unified Dashboard** – Both personas need a concise overview of total, pending, and upcoming assignments.
- **Quick Add Flow** – Riya values speed; Javier values simplicity.
- **Calendar Integration** – Essential for Riya’s planning; crucial visual cue for Javier.
- **Status Tracking** – Riya wants to mark completed work; Javier wants overdue highlighting.
- **Minimal Navigation** – Consistent bottom‑tab navigation works for both.
- **Mobile‑First Access** – Both rely on Android phones as primary devices.

---

## Persona Comparison Table

| Aspect | **Riya – Organized but Busy** | **Javier – Struggles with Deadlines** |
|--------|-------------------------------|--------------------------------------|
| **Student Characteristics** | 2nd‑year CS, campus resident, extracurriculars. | 4th‑year Business, commuter, part‑time job. |
| **Assignment Management Habits** | Dual system (paper + Google Calendar), colour‑coded sticky notes. | Small paper notebook, occasional generic to‑do app, infrequent updates. |
| **Main Problems** | Tool fragmentation; time‑boxing conflicts; forgetting status changes. | Missed deadlines; lack of reminders; scattered notes. |
| **Goals** | Centralised view; fast entry; study planning. | Never miss deadlines; low‑effort capture; visual alerts. |
| **Required Features** | Filterable assignment list, calendar sync, status toggle, quick‑add. | Calendar with visual deadline markers, push notifications, simple list view, overdue highlighting. |
| **Application Expectations** | Seamless navigation, ability to filter by subject, concise dashboard metrics. | Straightforward UI, clear deadline visibility, automatic reminders, minimal setup. |

---

## User Stories (≥ 8)
1. **Login** – *As a student, I want to log in with my email and password so that my personal assignments are securely stored.*
2. **Dashboard** – *As a student, I want to see a dashboard showing total, pending, and completed assignments so that I can quickly gauge my workload.*
3. **View Assignments** – *As a student, I want to browse an assignment list grouped by subject so that I can find tasks for a specific course easily.*
4. **Add Assignment** – *As a student, I want to add a new assignment with title, subject, due date, and optional description so that I can capture tasks on the fly.*
5. **Check Deadlines** – *As a student, I want to see upcoming deadlines in a calendar view so that I can plan study time around due dates.*
6. **Update Assignment Status** – *As a student, I want to mark an assignment as completed so that my progress is reflected on the dashboard.*
7. **View Calendar** – *As a student, I want to tap a calendar date to see all assignments due that day so that I can focus on immediate tasks.*
8. **Manage Profile** – *As a student, I want to edit my profile information (name, email, course) so that the app reflects my current academic details.*
9. **Receive Reminders** – *As a student, I want push notifications a day before an assignment is due so that I don’t forget to submit it.*
10. **Filter Assignments** – *As a student, I want to filter the assignment list by subject or status so that I can view only pending tasks for a specific class.*

---

## Persona‑Based Design Recommendations
### 1. Login (Screen 1)
- **Riya** appreciates quick access after class; support biometric (fingerprint) login for speed.
- **Javier** may benefit from a simple “remember me” toggle to reduce login friction.
### 2. Dashboard (Screen 2)
- Show **total**, **pending**, and **completed** counts prominently – satisfies both personas.
- Include a *next‑deadline* preview; for Riya this helps planning, for Javier it acts as an immediate reminder.
### 3. Assignment List (Screen 3)
- Implement **subject filter tabs** (Riya) and a **simple list view** with clear overdue highlighting (Javier).
- Allow **swipe‑to‑complete** for fast status updates – helpful for Riya’s busy schedule.
### 4. Assignment Details (Screen 4)
- Provide an **editable status toggle** and a **clear due‑date banner**; Javier will see a red warning if overdue.
- Include a **subject badge** for Riya to quickly identify the course context.
### 5. Add Assignment (Screen 5)
- Offer a **“quick add”** mode with only mandatory fields (title, subject, due date) – crucial for Riya’s rapid entry.
- Include optional **description** field hidden by default – keeps the UI simple for Javier.
### 6. Calendar (Screen 6)
- Use **dot markers** on dates with assignments; Riya can tap a date to see all tasks, while Javier benefits from a **red dot** for overdue items.
- Provide a **list of upcoming deadlines** beneath the calendar for quick scanning (both personas).
### 7. Profile (Screen 7)
- Enable editing of **course information** and **notification preferences**; Javier can set aggressive reminders, Riya can customise which subjects trigger alerts.
- Show a **logout button** (consistent across personas).

---

## Conclusion
The two personas – *Riya* (organized yet busy) and *Javier* (deadline‑struggling) – capture contrasting but complementary user needs.  Their goals and frustrations drive the core features and UI decisions for the seven screens.  By addressing both the need for efficiency (Riya) and the need for simplicity with strong reminders (Javier), the Student Assignment Manager will serve a broad segment of college students.

---
