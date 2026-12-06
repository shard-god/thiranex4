# Design Thinking Documentation

## 1. Empathize
*Goal:* Understand the lived experience of college students managing academic work.

**Research plan (from USER_RESEARCH.md)**
- Student questionnaire (8‑10 questions) – to be distributed via university mailing lists.
- Short semi‑structured interviews (5‑8 participants) – to capture qualitative pain points.
- Observation of existing practices – shadow a student during a study session.
- Literature review of forum discussions, articles, and existing task‑management tools.

*Current status:* The research plan is documented, but no actual data has been collected yet. The **User Research** document lists anticipated problems based on secondary sources and assumptions (e.g., forgotten deadlines, scattered tools, difficulty tracking completed work). These assumptions drive the design decisions.

## 2. Define
**Problem statements derived from the research plan**
1. **Forgotten deadlines** – Students lack a unified view of upcoming due dates.
2. **Scattered information** – Assignments, notes, and reminders are spread across notebooks, calendars, and disparate apps.
3. **Status visibility** – No simple way to see which tasks are completed vs pending.
4. **Mobile‑first accessibility** – Existing solutions are often desktop‑centric or require multiple steps on a phone.

**Design goals** (aligned with Project Foundation):
- Centralised assignment entry and overview.
- Quick status toggle (Pending ↔ Completed).
- Calendar view with visual markers.
- Consistent, low‑fidelity grayscale UI suitable for rapid prototyping.
- Mobile‑first layout with responsive breakpoints.

## 3. Ideate
**Brainstormed concepts** (selected after evaluating feasibility for a low‑fidelity prototype):
- **Dashboard** summarising counts and upcoming deadlines.
- **Assignment List** with subject filters and search.
- **Add Assignment** quick‑entry screen (minimum required fields).
- **Assignment Details** with edit capability and status toggle.
- **Calendar** showing due‑date highlights and tap‑to‑view.
- **Profile** with static student info and logout.

All ideas were mapped to the seven core screens defined in the foundation and user‑flow documents.

## 4. Prototype
**Implementation approach**
- Plain HTML page (`index.html`) loading React via CDN.
- Component‑based React structure (`src/components/*.js`).
- Shared in‑memory `assignments` state stored in the top‑level `App` component.
- Grayscale design system defined in `src/styles.css` (no color, simple typography, spacing, and card styles).
- Bottom navigation bar for consistent screen switching.
- No external dependencies beyond React; kept the prototype lightweight for easy hosting.

**Screens built** (low‑fidelity wireframes turned into interactive mock‑ups):
1. Login / Registration (placeholder registration view).
2. Dashboard – greeting, counters, upcoming list.
3. Assignment List – searchable cards.
4. Assignment Details – full view with status toggle.
5. Add Assignment – form with validation.
6. Calendar – month grid with deadline markers.
7. Profile – static info and logout.

All components follow the design system (black/white grayscale, consistent spacing, simple buttons, responsive layout).

## 5. Test (see `TESTING_REPORT.md`)
- Manual functional tests performed for each core flow: login, navigation, adding assignments, searching, status updates, calendar interactions, and logout.
- Responsive checks on mobile (375×812), tablet (768×1024), and desktop (1366×768).
- Observed that shared state updates propagate correctly across screens.
- No crashes or console errors observed.
- Limitations noted: no automated tests, no persistence, calendar supports only a single assignment per day.

## 6. Iterate & Refine (based on testing)
| Observation | Design response |
|-------------|-----------------|
| Validation needed on Add Assignment form | Added required‑field check and error message. |
| Multiple assignments on the same calendar date not displayed | Currently only the first assignment is opened; future iteration could show a list modal. |
| No real authentication flow | Kept login as a simple view switch, matching the prototype scope. |
| Mobile navigation button size | Verified adequate touch target size (44 px) in CSS; no changes required. |

## 7. Conclusion
The design‑thinking process, from empathy research planning through to an interactive prototype, produced a coherent low‑fidelity wireframe suite that satisfies the academic assignment requirements. All functional criteria were manually verified (see `TESTING_REPORT.md`). The prototype demonstrates the core user journeys and serves as a solid foundation for further high‑fidelity design or implementation work.

---
*Prepared on 2026‑11‑28.*