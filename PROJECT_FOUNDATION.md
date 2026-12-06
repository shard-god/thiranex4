# Student Assignment Manager – Project Foundation

---

## 1. Project Overview
The **Student Assignment Manager** is a mobile‑first application concept designed to help college and university students organize their academic workload.  It provides a single place to add, view, and track assignments, monitor upcoming deadlines on a calendar, and manage a simple student profile.

---

## 2. Problem Statement
College students often juggle multiple courses, each with its own set of assignments, quizzes, and project deadlines.  Existing tools are either too generic (plain calendars) or too specialized (learning‑management‑system portals) and do not give a quick, consolidated view of pending work.  This leads to missed deadlines, duplicated effort, and unnecessary stress.

---

## 3. Project Objectives
- Enable students to **add** and **organise** assignments per subject.
- Provide a **dashboard** summarising total, pending, and completed tasks.
- Show **upcoming deadlines** in both list and calendar format.
- Offer a lightweight **student profile** for personal details.
- Deliver a **low‑fidelity, mobile‑first** wireframe prototype that can be turned into an interactive mock‑up.

---

## 4. Target Audience
- Undergraduate and graduate students.
- Students attending multiple courses/subjects.
- Users who prefer a mobile‑centric workflow for quick reference.
- Learners seeking a simple, distraction‑free way to track academic tasks.

---

## 5. Proposed Features (Seven Core Screens)
| # | Feature | Description |
|---|---------|-------------|
| 1 | **Login / Registration** | Email & password fields, login button, and a link to register a new account. |
| 2 | **Student Dashboard** | Welcome greeting, counters for total, pending, and completed assignments, and a preview of upcoming deadlines. |
| 3 | **Assignment List** | Scrollable list of assignment cards showing title, subject, due date, and status (pending/completed). |
| 4 | **Assignment Details** | Full view of a selected assignment with title, subject, description, due date, status, and an edit option. |
| 5 | **Add New Assignment** | Form to capture title, subject, description, and due‑date selector, plus a save button. |
| 6 | **Calendar & Deadline Tracking** | Monthly calendar view with visual markers for assignment due dates and a side list of upcoming assignments. |
| 7 | **Student Profile** | Displays student name, email, course information, profile settings, and a logout button. |

---

## 6. Functional Requirements
1. **Authentication** – Secure login and registration using email/password.
2. **CRUD for Assignments** – Create, read, update, and delete assignments.
3. **Dashboard Metrics** – Real‑time counts of total, pending, and completed assignments.
4. **Calendar Integration** – Visual representation of due dates on a month view.
5. **Profile Management** – View and edit basic student details.
6. **Navigation** – Consistent bottom‑tab or hamburger navigation between the seven screens.

---

## 7. Non‑Functional Requirements
- **Low‑fidelity Wireframes** – Black & white, grayscale mock‑ups; focus on layout, spacing, and hierarchy.
- **Mobile‑First** – Designs optimized for typical smartphone screen sizes (~360‑420 dp width).
- **Usability** – Clear visual hierarchy, intuitive button placement, and consistent components.
- **Performance** – No actual code yet; design assets must be lightweight for rapid prototyping.
- **Accessibility** – Sufficient contrast (even in grayscale) and legible typography.

---

## 8. Recommended Technology Stack (Evaluation)
| Approach | Pros | Cons | Recommendation |
|----------|------|------|----------------|
| **React + CSS (responsive web prototype)** | • Fast iteration with hot‑reload.<br>• Easy to capture screenshots on any device.<br>• No platform‑specific tooling required.<br>• Can be hosted instantly for interactive preview. | • Requires a browser to view; not a native app.<br>• Slightly more setup for mobile‑like gestures. | **Preferred** for this wireframing assignment – quick to mock up, preview, and export screens. |
| **Kotlin + Jetpack Compose (native Android)** | • Produces a true Android UI.<br>• Native components and animations.<br>• Direct access to Android tooling for screenshots. | • Longer setup (Android Studio, emulator).<br>• Higher learning curve for quick wireframes.<br>• Requires JVM dependencies. | Not chosen for the initial assignment; consider for later implementation. |

---

## 9. Ten‑Milestone Development Plan
| Milestone | Prompt Reference | Deliverable |
|-----------|-------------------|------------|
| 1 | **Prompt 1** – Project Foundation | This document (PROJECT_FOUNDATION.md) with overview, objectives, features, requirements, tech evaluation, and plan. |
| 2 | Prompt 2 – User Research & Analysis | Summary of secondary research, surveys, and pain‑points (planned, not yet executed). |
| 3 | Prompt 3 – User Persona Creation | Two‑three personas representing typical students. |
| 4 | Prompt 4 – User Flow & Navigation | Flow diagrams (low‑fidelity) for major tasks (login → dashboard → assignment CRUD). |
| 5 | Prompt 5 – Wireframe Structure & Planning | Site‑map of screens, component library, and layout grid. |
| 6 | Prompt 6 – Design First Three Screens | Low‑fidelity wireframes for Screens 1‑3 (Login, Dashboard, Assignment List). |
| 7 | Prompt 7 – Design Remaining Four Screens | Wireframes for Screens 4‑7 (Details, Add, Calendar, Profile). |
| 8 | Prompt 8 – Interactive Prototype | Clickable prototype (e.g., using Figma/Adobe XD or a simple HTML/JS mock). |
| 9 | Prompt 9 – Testing & Design Thinking Documentation | Usability test plan, findings, iteration notes, and design‑thinking reflections. |
|10 | Prompt 10 – Final Review & Assignment Submission | Consolidated PDF/Markdown with all sections listed in **Assignment Documentation**. |

---

## 10. Expected Final Deliverables
1. **Project Introduction** – Overview & motivation.
2. **Problem Statement** – Explicit articulation of the student pain‑point.
3. **Project Objectives** – Goal list.
4. **Basic User Research** – Findings (or plan) from surveys/interviews.
5. **User Personas** – 2‑3 detailed personas.
6. **User Flow Diagrams** – Visual flows for core tasks.
7. **Low‑Fidelity Wireframes** – Black‑and‑white sketches for all seven screens.
8. **Interactive Prototype** – Clickable mock‑up for demonstration.
9. **Design Thinking Process** – Research, ideation, prototyping, testing steps.
10. **Testing and Evaluation** – Summary of usability testing and refinements.
11. **Conclusion** – Reflection on outcomes and future work.

---

*All decisions made in this prompt are documented here for reference in subsequent prompts.  No code has been generated, and no dependencies have been installed.*
