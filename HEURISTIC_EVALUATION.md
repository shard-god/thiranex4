# Heuristic Evaluation – Student Assignment Manager

**Project:** Student Assignment Manager (Existing Vanilla HTML/CSS/JS Application)  
**Files Evaluated:** `index.html`, `src/styles.css`, `src/app.js`  
**Screens Covered:** Login, Dashboard, Assignment List, Assignment Details, Add Assignment, Calendar, Profile (plus shared Bottom Navigation)

---

## Evaluation by Nielsen's 10 Usability Heuristics

### 1. Visibility of System Status

| Screen | Existing Problem | Why It Affects Usability | Suggested Improvement | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **All Authenticated Screens (Bottom Navigation)** | `renderBottomNav()` sets `className: 'active'` on the current tab button, but `.bottom-nav button.active` has no CSS rule in `src/styles.css`. | Users receive no visual cue indicating which screen they are currently viewing, causing disorientation during navigation. | Style the active navigation state with distinct contrast, indicator bar/pill, and `aria-current="page"`. | **High** |
| **Add Assignment & Assignment Details** | Saving a new assignment (`renderAdd`) or toggling status (`renderDetails`) immediately re-renders without any confirmation message or toast. | Users may be unsure whether their action succeeded, especially when status changes or a new item is added to a longer list. | Display brief, non-blocking confirmation feedback (e.g., inline banner or toast) on save and status update. | **Medium** |
| **Assignment List** | Searching via `renderListFiltered()` shows no result count and no empty-state message when 0 items match. | When nothing appears, users cannot tell whether no assignments match their query or if the page failed to render. | Show a clear empty-state message (e.g., *"No assignments match your search"*) and optionally a match count. | **High** |
| **Login** | Clicking **Login** navigates straight to `dashboard` regardless of input, with no loading or authentication state indicator. | Users get no feedback if they leave fields blank or expect credential checking. | Add lightweight validation feedback (e.g., checking non-empty email/password or clearly labeling demo login). | **Medium** |

---

### 2. Match Between System and the Real World

| Screen | Existing Problem | Why It Affects Usability | Suggested Improvement | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **Calendar** | `renderCalendar()` renders a flat list of `YYYY-MM-DD` headings rather than a calendar grid or human-readable date format (e.g., *May 10, 2026*). | Students expect a calendar view to resemble a schedule or month/week layout with readable dates, not raw ISO strings. | Format dates into readable labels (e.g., weekday, month, day) and organize them in a clearer calendar/schedule layout. | **Medium** |
| **Dashboard & Assignment List** | Assignment status is shown as plain unstyled text (`Pending` / `Completed`) without visual color/badge distinction, and due dates appear as raw ISO strings (`2026-05-10`). | Raw ISO dates and unstyled status text slow down scanning and make urgency harder to judge at a glance. | Use styled status badges (`.status.pending`, `.status.completed`) and human-friendly date formatting with urgency cues. | **Medium** |
| **Login** | No Register option or student onboarding copy is present in `renderLogin()`, even though Assignment 2 expects Login/Register coverage. | New users looking to create an account or understand the login form have no clear path. | Add a clean Login / Register mode toggle or clear demo-access instructions. | **Low** |

---

### 3. User Control and Freedom

| Screen | Existing Problem | Why It Affects Usability | Suggested Improvement | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **Add Assignment** | Clicking **Cancel** always calls `navigate('list')`, even if the user opened Add from Dashboard or another tab via the bottom navigation. | Users lose their previous context and are forced back to the Assignment List instead of returning where they came from. | Track the previous screen or provide consistent back/cancel navigation behavior. | **Low** |
| **Assignment List** | Typing in the search box has no quick **Clear (×)** button, and `renderListFiltered()` appends `#listDiv` after `.bottom-nav` and `.fab` at the bottom of `#root`. | Clearing a search requires manual backspacing, and appending filtered results after `.bottom-nav` breaks page order and can hide/misplace controls. | Fix `renderListFiltered()` to replace `#listDiv` in place before `.fab`/`.bottom-nav`, and add a clear-search button when text is entered. | **High** |
| **Assignment Details** | Users can toggle status (`Pending` ↔ `Completed`) and go `Back`, but cannot edit or delete an assignment if they made a mistake when adding it. | Mistakes in title, subject, or due date cannot be corrected without reloading the app. | Consider keeping existing toggle/back flows intact while optionally adding non-destructive edit/confirmation controls if within scope. | **Low** |

---

### 4. Consistency and Standards

| Screen | Existing Problem | Why It Affects Usability | Suggested Improvement | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **All Screens** | Major CSS-to-JS class mismatch: `src/app.js` uses `.login-screen`, `.input`, `.primary`, `.fab`, and `.active`, none of which exist in `src/styles.css`; meanwhile `src/styles.css` defines `.app`, `.input-group`, `.button`, `.button.secondary`, `.link`, and `.status` which `src/app.js` ignores. | Inputs, buttons, and containers fall back to unstyled browser defaults with inconsistent sizing, borders, and spacing across screens. | Unify class names and design tokens between `src/app.js`, `index.html`, and `src/styles.css`. | **High** |
| **All Screens (Layout)** | `#root` lacks the `.app` container class, and `.bottom-nav` is fixed to `left: 0` with `max-width: 420px`. | On tablets and desktops (>420px), page content stretches edge-to-edge while the bottom nav stays pinned to the far left, breaking alignment. | Apply a responsive layout container (centered max-width on mobile, top bar or sidebar on tablet/desktop) and add bottom padding so content is never obscured. | **High** |
| **Assignment Details & Profile** | Action buttons (`Mark Completed`, `Back`, `Logout`) have no `.button` or `.primary`/`.secondary` classes, unlike `Login` and `Save`. | Primary and secondary actions look identical (default grey browser buttons), violating visual hierarchy standards. | Apply consistent primary, secondary, and danger/outline button styles across all screens. | **Medium** |

---

### 5. Error Prevention

| Screen | Existing Problem | Why It Affects Usability | Suggested Improvement | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **Add Assignment** | Required fields (`Title`, `Subject`, `Due Date`) have no visual `*` required indicator and no `<label>` elements. | Users do not know which fields are mandatory until they click **Save** and trigger an error alert. | Add explicit `<label>` elements and mark required fields clearly before submission. | **High** |
| **Profile** | Clicking **Logout** immediately exits to `login` without any confirmation or indication that in-memory data may be reset or preserved. | Accidental taps on Logout immediately interrupt the user's workflow. | Clearly separate Logout visually (e.g., secondary/outline button) with clear spacing away from profile info. | **Low** |

---

### 6. Recognition Rather Than Recall

| Screen | Existing Problem | Why It Affects Usability | Suggested Improvement | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **Add Assignment** | Form fields use `placeholder` text only (and `<input type="date">` has no placeholder or label at all). | Once a user types into a field, the placeholder disappears, forcing them to remember what each field represents; the date field is completely unlabeled. | Provide persistent visible `<label>` elements above every input, textarea, and select control. | **High** |
| **Login** | Email and password inputs use placeholders only without visible `<label>` elements. | Screen readers and users who start typing lose field context once placeholders vanish. | Add visible `<label>` elements for Email and Password. | **Medium** |
| **Assignment Details** | Details are rendered as flat unstyled lines (`Subject: CS`, `Due: 2026-05-10`, `Status: Pending`, `Description: `), with no visual grouping or empty-description fallback. | Users must read every line equally to locate key details, and a blank `Description: ` looks incomplete or broken. | Structure details into labeled metadata rows/cards, use a status badge, and show *"No description provided"* when empty. | **Medium** |

---

### 7. Flexibility and Efficiency of Use

| Screen | Existing Problem | Why It Affects Usability | Suggested Improvement | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **Dashboard** | Metric cards (`Total`, `Pending`, `Completed`) are static `div`s and cannot be clicked to jump to the Assignment List. | Students checking pending work on the Dashboard must manually switch tabs via the bottom nav to view the list. | Make metric cards or a *"View All"* link interactive to navigate directly to the Assignment List. | **Medium** |
| **Assignment List** | Only text search is available; there are no status filter chips (`All`, `Pending`, `Completed`) or sorting controls. | Users with many assignments cannot quickly isolate pending tasks without scrolling through completed ones. | Add quick status filter tabs/chips alongside the search bar. | **Medium** |
| **Desktop / Laptop View** | Mobile-only `420px` mental model with fixed bottom navigation and a single `@media (min-width: 600px)` rule. | Desktop and laptop users have cramped or awkwardly aligned UI that wastes screen real estate. | Implement responsive multi-column grids for metrics/cards and an adaptive top/side navigation bar on wider screens. | **High** |

---

### 8. Aesthetic and Minimalist Design

| Screen | Existing Problem | Why It Affects Usability | Suggested Improvement | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **All Screens** | Low-fidelity grayscale wireframe styling (`#ffffff`, `#f2f2f2`, `#cccccc`, `#666666`, `#000000`) with raw unstyled form controls and tight spacing. | Poor contrast hierarchy and unpolished defaults make the app look unfinished and reduce scannability. | Introduce a cohesive modern color palette, clear typography scale, consistent spacing tokens, subtle borders/shadows, and rounded corners. | **High** |
| **Add Assignment & Profile** | Elements are stacked directly inside an unpadded `<div>` with no card container, spacing gaps, or visual grouping. | Controls sit flush against each other and against viewport edges, making forms feel cramped. | Wrap forms and profile info in structured surface cards with consistent vertical spacing. | **Medium** |

---

### 9. Help Users Recognize, Diagnose, and Recover from Errors

| Screen | Existing Problem | Why It Affects Usability | Suggested Improvement | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **Add Assignment** | Validation uses `alert("All required fields must be filled.")` without specifying *which* field is missing or highlighting the invalid input. | Native `alert()` dialogs are jarring, block the page, and force users to guess which field failed validation. | Replace `alert()` with inline field-level error messages and visual error borders on missing inputs. | **High** |
| **Dashboard / Calendar** | No empty-state handling if `assignments` is empty (e.g., `Upcoming Deadlines` or `Calendar` renders only a heading with blank space below). | Users see a blank area and may think the screen is broken. | Add friendly empty states with a call-to-action (e.g., *"No upcoming deadlines — add an assignment"*). | **Medium** |

---

### 10. Help and Documentation

| Screen | Existing Problem | Why It Affects Usability | Suggested Improvement | Priority |
| :--- | :--- | :--- | :--- | :--- |
| **Login & Add Assignment** | No helper text, password/email format hints, or onboarding cues are provided anywhere in the interface. | First-time users have no guidance on how the prototype login works or what fields are required when creating assignments. | Add concise helper text (e.g., demo login note on Login, *"Required fields are marked with \*"* on Add Assignment). | **Low** |
| **Profile** | Static profile screen offers no app info, version/help note, or explanation of data persistence (in-memory session storage). | Users may not realize that added assignments are stored in-memory for the current session. | Include a brief, unobtrusive session/help note in the Profile view. | **Low** |
