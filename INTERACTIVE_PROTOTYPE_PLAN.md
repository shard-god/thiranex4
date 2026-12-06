# Interactive Prototype Plan – Student Assignment Manager (Assignment 3)

**Project Location:** `C:\its meeeeee\THIRANEX 1\`  
**Active Application Files:** `index.html`, `src/app.js`, `src/styles.css`  
**Reference Documents:** `ASSIGNMENT_2_SUBMISSION/ASSIGNMENT_2_REPORT.md`, `MOODBOARD.md`, `STYLE_GUIDE.md`

---

## 1. Existing Screens

All seven screens are rendered dynamically into `#root` via `navigate(screen)` in `src/app.js`:

1. **Login (`renderLogin`)** — Entry screen with `SAM` badge, heading, subtitle, labeled Email and Password inputs, **Login** submit button, and demo-access note.
2. **Dashboard (`renderDashboard`)** — Welcome header with `Hi, Riya!` pill, 3 dynamic metric cards (**Total**, **Pending**, **Completed** Assignments), **Upcoming Deadlines** (top 3 sorted by due date), and persistent navigation bar.
3. **Assignment List (`renderList`, `renderListFiltered`, `renderAssignmentCards`)** — Page heading, live search input (`#assignment-search`), responsive grid of assignment cards (or `.empty-state`), `+` Floating Action Button (`.fab`), and persistent navigation bar.
4. **Assignment Details (`renderDetails`)** — Prominent assignment title, status badge, 3-column metadata grid (Subject, Due Date, Status), Description panel, **Mark Completed / Mark Pending** button, **Back** button, and persistent navigation bar.
5. **Add Assignment (`renderAdd`)** — Labeled form card with Assignment Title (`*`), Subject (`*`), Due Date (`*`), Status (`Pending` / `Completed`), Description, inline `.error-message` banner, **Save Assignment** button, **Cancel** button, and persistent navigation bar.
6. **Calendar (`renderCalendar`)** — Chronological date-group cards with task-count pills, clickable assignment items showing title, subject, and status badge (or `.empty-state`), and persistent navigation bar.
7. **Profile (`renderProfile`)** — `RP` avatar header, structured student info rows (*Riya Patel*, *r.patel@example.com*, *B.Sc. Computer Science*), **Logout** button, and persistent navigation bar.

---

## 2. Existing Interactions

- **Form Submission:**
  - Login form (`onSubmit`) prevents default reload and calls `navigate("dashboard")`.
  - Add Assignment form (`onSubmit`) validates required fields (`title`, `subject`, `due`), displays `.error-message` + `.input-error` if missing, clears error styling on `input`, or appends a new assignment object to `assignments` and navigates to `list`.
- **Live Filtering:**
  - `#assignment-search` (`onInput`) filters `assignments` case-insensitively by `title` and `subject` and replaces `#listDiv` in place (`replaceWith`).
- **Card & Item Selection:**
  - Clicking `.upcoming-card` (Dashboard), `.assignment-card` (List), or `.calendar-item` (Calendar) sets `selectedAssignment = a` and calls `navigate("details")`.
- **In-Memory Status Mutation:**
  - Clicking **Mark Completed / Mark Pending** in Details toggles `a.status` (`Pending` ↔ `Completed`) and re-renders `details`.
- **Scroll Reset:**
  - `navigate(screen)` clears `#root` and calls `window.scrollTo(0, 0)`.

---

## 3. Buttons & Expected Actions

| Screen | Button / Control | Expected Action |
| :--- | :--- | :--- |
| **Login** | `Login` (submit) | Navigates to `dashboard`. |
| **Dashboard** | Upcoming Assignment Card | Sets `selectedAssignment` and navigates to `details`. |
| **Assignment List** | Assignment Card | Sets `selectedAssignment` and navigates to `details`. |
| **Assignment List** | `+` (`.fab`) | Navigates to `add`. |
| **Assignment Details** | `Mark Completed` / `Mark Pending` | Toggles `selectedAssignment.status` and re-renders `details`. |
| **Assignment Details** | `Back` | Navigates to `list`. |
| **Add Assignment** | `Save Assignment` (submit) | Validates required fields; if valid, pushes new assignment to `assignments` and navigates to `list`. |
| **Add Assignment** | `Cancel` | Discards form input and navigates to `list`. |
| **Calendar** | Assignment Item (`.calendar-item`) | Sets `selectedAssignment` and navigates to `details`. |
| **Profile** | `Logout` | Navigates to `login`. |
| **All Authenticated Screens** | Bottom / Top Nav (`Home`, `List`, `Add`, `Calendar`, `Profile`) | Navigates to `dashboard`, `list`, `add`, `calendar`, or `profile` and marks the active button with `.active` and `aria-current="page"`. |

---

## 4. Navigation Flow Between Screens

```text
[Login] ──(Login)──▶ [Dashboard] ◀──(Nav: Home)──┐
                         │                       │
                 (Card Click)                    │
                         ▼                       │
[Assignment List] ◀──(Back)── [Assignment Details] ◀──(Item Click)── [Calendar]
   │        ▲                                            ▲
   │        └──(Save / Cancel)── [Add Assignment]        │
   └──(+ FAB)──────────────────────────┘                 │
                                                         │
[Profile] ──(Logout)──▶ [Login]                          │
   ▲                                                     │
   └──────────────(Persistent Nav: Home / List / Add / Calendar / Profile)──────────┘
```

---

## 5. Existing Animations & Transitions

Currently in `src/styles.css`, only basic micro-transitions exist:
- **Inputs (`.input`, line 219):** `transition: border-color 0.15s ease, box-shadow 0.15s ease;`
- **Buttons (`button`, `.btn`, `.button`, lines 280, 292):** `transition: background-color 0.15s ease, border-color 0.15s ease, transform 0.1s ease;` + `transform: translateY(1px)` on `:active`.
- **Cards (`.card`, lines 360, 368):** `transition: box-shadow 0.15s ease, border-color 0.15s ease, transform 0.15s ease;` + `transform: translateY(-1px)` on hover for clickable cards.
- **Calendar Items (`.calendar-item`, line 772):** `transition: border-color 0.15s ease, background-color 0.15s ease;`
- **No screen-entry animations, no toast/feedback animations, no status-badge transition, and no reduced-motion (`prefers-reduced-motion`) media query currently exist.**

---

## 6. Interactions That Need Improvement

1. **Lack of Feedback on Save & Status Toggle:** Saving a new assignment (`renderAdd`) or toggling `Pending` ↔ `Completed` (`renderDetails`) jumps/re-renders silently without a brief confirmation toast/banner.
2. **Abrupt Screen Transitions:** `clearRoot()` immediately swaps DOM content with zero visual continuity, making screen changes feel static rather than prototype-grade.
3. **Interactive Dashboard Metrics:** Dashboard metric cards (**Total**, **Pending**, **Completed**) are currently static; making them clickable (e.g., navigating to `list` or filtering by status) would improve task flow efficiency.
4. **Assignment List Quick Filters & Clear Search:** Adding status filter pills (`All`, `Pending`, `Completed`) and a quick clear-search button (`×`) would make list browsing faster without changing the core data structure.
5. **Contextual Back Navigation:** `Cancel` in Add Assignment and `Back` in Details always go to `list`, even when opened from Dashboard or Calendar.
6. **Accessible Reduced Motion & Focus-Visible Polish:** Keyboard `:focus-visible` outlines and `@media (prefers-reduced-motion: reduce)` support are not yet defined.

---

## 7. Proposed Animations and Transitions

All proposed motion will stay lightweight, CSS-driven, subtle (`150ms`–`250ms`), and respect `prefers-reduced-motion`:

1. **Screen Entry Fade-Slide (`@keyframes screenFadeIn`):** Subtle `opacity: 0 → 1` and `translateY(6px) → translateY(0)` (`200ms ease-out`) on screen containers when `navigate()` renders a view.
2. **Toast Feedback Notification (`.toast`):** Non-blocking slide-up/fade-in confirmation pill (`220ms`) when an assignment is saved or its status is toggled, auto-dismissing after ~2.5s.
3. **Status Badge Micro-Pulse / Transition:** Smooth background/color transition (`200ms ease`) when toggling `Pending` ↔ `Completed`.
4. **Card & FAB Micro-Interactions:** Subtle scale/elevation hover on `.fab` (`scale(1.05)`) and active tap feedback (`scale(0.97)`), plus smooth hover transitions on interactive metric cards and filter chips.
5. **Inline Error Reveal:** Gentle fade-in (`150ms ease`) when `.error-message` appears on form validation failure.
6. **Accessibility Guard:** `@media (prefers-reduced-motion: reduce)` disables non-essential keyframe animations and transitions.

---

## 8. Prototype Testing Plan

After implementing the interactive prototype enhancements in the next phase, verify:
1. **Syntax & CSS Integrity:** `node --check src/app.js` and CSS brace-balance validation pass with exit code `0`.
2. **All 7 Screen Transitions & Active Nav:** Verify `Login → Dashboard → List → Details → Add → Calendar → Profile → Logout` and confirm `.active` + `aria-current="page"` update properly.
3. **Interactive Flows:**
   - Dashboard metric cards and upcoming cards navigate as expected.
   - Assignment List live search, status filter chips (if added), clear button, and empty states work accurately.
   - Add Assignment inline validation triggers on missing required fields and valid submission appends to `assignments`, shows confirmation feedback, and updates Dashboard/List/Calendar.
   - Details status toggle updates `selectedAssignment.status` and reflects across Dashboard, List, and Calendar.
4. **Motion & Accessibility Checks:** Verify `prefers-reduced-motion` support and keyboard focus visibility.
5. **Browser & Responsive Check:** Verify in Chrome/Edge at `375×812`, `390×844`, `768×1024`, `1366×768`, and `1920×1080` (with manual browser testing if DevTools remote debugging remains unavailable in the agent environment).
