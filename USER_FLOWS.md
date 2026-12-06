# User Flows & Navigation – Student Assignment Manager

---

## Introduction
This document describes the **navigation structure** and **step‑by‑step user flows** for the core tasks of the Student Assignment Manager mobile application.  It is based on the project foundation, preliminary research, and the two fictional personas created earlier.  All flows are intentionally simple to match a beginner‑level wireframing assignment.

---

## 1. Main Navigation Structure
The app contains **seven screens** (see *PROJECT_FOUNDATION.md*).  Navigation is handled via a **bottom tab bar** that is visible on every screen except the full‑screen *Login / Registration* screen.

| Tab Icon (placeholder) | Screen | Primary purpose |
|------------------------|--------|-----------------|
| 🏠 | **Dashboard** | Overview of assignment counts and upcoming deadlines |
| 📋 | **Assignment List** | Browse, filter, and select assignments |
| ➕ | **Add Assignment** | Create a new assignment (also reachable from the List screen via a floating button) |
| 📆 | **Calendar** | Visual month view with deadline markers |
| 👤 | **Profile** | View and edit student profile, logout |

**Back navigation**:
- On Android, the hardware/back gesture returns to the previous screen (e.g., from *Assignment Details* back to *Assignment List*).
- The bottom tab bar allows instant jump to any top‑level screen.
- The *Login / Registration* screen has no back button; exiting the app returns to the device home screen.

---

## 2. User Flows
Below are the eight core flows required for the assignment.  Each flow lists the starting point, actions, screens visited, decision points, and final outcome.

### Flow 1 – Student Registration & Login
```mermaid
flowchart TD
    A[Start: App Launch] --> B{User has account?}
    B -- Yes --> C[Login Screen]
    B -- No --> D[Registration Screen]
    C --> E[Enter Email & Password]
    E --> F[Tap Login]
    F --> G[Authentication Success]
    G --> H[Dashboard]
    D --> I[Enter Registration Details]
    I --> J[Tap Register]
    J --> K[Account Created]
    K --> H[Dashboard]
```
- **Starting point:** App launched.
- **Decision:** Does the user already have an account?
- **Outcome:** User lands on the *Dashboard* after successful login or registration.

### Flow 2 – Viewing the Dashboard
```mermaid
flowchart TD
    A[Dashboard] --> B[See total, pending, completed counts]
    B --> C[Upcoming deadlines list]
    C --> D{Tap an upcoming item?}
    D -- Yes --> E[Assignment Details]
    D -- No --> F[Stay on Dashboard]
```
- **Starting point:** User is on the *Dashboard* (after login or via bottom tab).
- **Actions:** Review metrics; optionally tap an upcoming assignment to view details.
- **Outcome:** Either remains on dashboard or moves to *Assignment Details*.

### Flow 3 – Viewing the Assignment List
```mermaid
flowchart TD
    A[Assignment List] --> B[Filter by Subject / Status (optional)]
    B --> C[Scroll through assignment cards]
    C --> D{Tap a card?}
    D -- Yes --> E[Assignment Details]
    D -- No --> F[Stay on List]
    E --> G[Back button returns to List]
```
- **Starting point:** User selects the *Assignment List* tab.
- **Decision:** Tap a specific assignment to open details.
- **Outcome:** Either stays on list or navigates to *Assignment Details*.

### Flow 4 – Adding a New Assignment
```mermaid
flowchart TD
    A[Add Assignment] --> B[Enter Title]
    B --> C[Select Subject]
    C --> D[Pick Due Date]
    D --> E[Optional Description]
    E --> F[Tap Save]
    F --> G[Assignment saved & confirmation]
    G --> H[Dashboard (or back to List)]
```
- **Starting point:** User taps the **Add** tab or the floating “+” button on the *Assignment List*.
- **Actions:** Fill required fields, optionally add description, save.
- **Outcome:** New assignment appears in the list; user is taken to *Dashboard* (or returns to *Assignment List*).

### Flow 5 – Opening Assignment Details
```mermaid
flowchart TD
    A[Assignment List] --> B[Tap assignment card]
    B --> C[Assignment Details screen]
    C --> D{Edit? Mark Completed?}
    D -- Edit --> E[Edit Assignment screen]
    D -- Mark Completed --> F[Status updated]
    E --> G[Save changes]
    G --> C
    F --> H[Dashboard updates counters]
    H --> C
```
- **Starting point:** User selects an assignment from the list or a dashboard shortcut.
- **Decision points:** Edit the assignment or toggle its status.
- **Outcome:** Updated details are reflected; user stays on the details screen.

### Flow 6 – Updating Assignment Status
```mermaid
flowchart TD
    A[Assignment Details] --> B[Tap "Mark Completed" button]
    B --> C[Status changes to Completed]
    C --> D[Dashboard counters refresh]
    D --> E[User can go back or stay]
```
- **Starting point:** On *Assignment Details*.
- **Action:** Press status toggle.
- **Outcome:** Assignment marked completed; dashboard reflects change.

### Flow 7 – Viewing Deadlines in the Calendar
```mermaid
flowchart TD
    A[Calendar] --> B[Month view with due‑date dots]
    B --> C{Tap a date with assignments?}
    C -- Yes --> D[List of assignments for that date]
    C -- No --> E[Stay on calendar]
    D --> F[Tap an assignment → Assignment Details]
```
- **Starting point:** User selects the *Calendar* tab.
- **Decision:** Does the selected day have assignments?
- **Outcome:** Shows daily list or remains on calendar; can navigate to details.

### Flow 8 – Viewing & Editing Student Profile
```mermaid
flowchart TD
    A[Profile] --> B[View name, email, course]
    B --> C{Tap "Edit"?}
    C -- Yes --> D[Edit Profile screen]
    D --> E[Modify fields]
    E --> F[Tap Save]
    F --> G[Profile updated]
    G --> H[Logout button optional]
```
- **Starting point:** User taps the *Profile* tab.
- **Decision:** Edit profile or logout.
- **Outcome:** Updated personal information is saved; user may log out.

---

## 3. Navigation Diagram (Overall App Flow)
```mermaid
flowchart LR
    Login[Login / Registration] -->|Success| Dashboard
    Dashboard -->|Bottom Tab| List[Assignment List]
    Dashboard -->|Bottom Tab| Add[Add Assignment]
    Dashboard -->|Bottom Tab| Calendar
    Dashboard -->|Bottom Tab| Profile
    List -->|Tap card| Details[Assignment Details]
    Details -->|Edit| Edit[Edit Assignment]
    Details -->|Mark Completed| Details
    Add -->|Save| List
    Calendar -->|Tap date| DayList[Assignments for Day]
    DayList --> Details
    Profile -->|Edit| EditProfile[Edit Profile]
    EditProfile --> Profile
```
The diagram shows how the bottom‑tab navigation links all top‑level screens and how secondary screens (details, edit, day list) are accessed from them.

---

## 4. Screen Connection Explanation
- **Login / Registration** is the entry point; after authentication the user is routed to the *Dashboard*.
- The **bottom tab bar** (Home, List, Add, Calendar, Profile) provides constant, direct access to the five primary screens.
- **Assignment List** leads to **Assignment Details**, which can open the **Edit Assignment** screen or toggle status.
- **Add Assignment** returns the user to the **Assignment List** (or Dashboard) after saving.
- **Calendar** allows drill‑down to a **Day‑specific list**, which in turn can open **Assignment Details**.
- **Profile** contains an **Edit Profile** sub‑screen and a **Logout** action that returns the user to the **Login** screen.
- **Back navigation** (Android back button or back arrow) always returns to the previous screen, preserving the bottom‑tab context.

---

## Conclusion
The navigation model is deliberately straightforward: a bottom‑tab bar for the five core screens and modal‑style sub‑screens for detailed actions (view/edit assignment, view day list, edit profile).  The eight user flows cover the essential tasks identified in the personas and user stories, ensuring that both busy, organized students and deadline‑struggling students can accomplish their goals with minimal steps.

---
