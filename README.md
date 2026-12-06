# Student Assignment Manager

An interactive, responsive web prototype for managing college assignments, tracking deadlines, and monitoring coursework progress across seven core screens.

## Main Interactive Features

- **Login & Demo Access:** Clean login form that navigates directly to the student dashboard.
- **Dashboard Overview:** Live assignment counters (**Total**, **Pending**, **Completed**) that act as clickable quick-filters into the Assignment List, plus an **Upcoming Deadlines** preview.
- **Assignment List & Filtering:** Live search by title or subject, quick status filter chips (**All**, **Pending**, **Completed**), a one-click clear-search button, empty-state messaging, and a floating `+` action button.
- **Assignment Details:** Structured metadata view, description panel, contextual **Back** navigation, and instant **Mark Completed / Mark Pending** status toggling with toast feedback.
- **Add Assignment:** Labeled form with native date picker, status selector, inline required-field validation, and save confirmation toast.
- **Calendar View:** Chronological date-grouped assignment cards with task counts and clickable items opening Assignment Details.
- **Student Profile:** Profile summary card with **Logout** returning to the Login screen.
- **Accessibility & Motion:** Responsive layout for mobile, tablet, laptop, and desktop; `:focus-visible` keyboard focus indicators; subtle screen transitions; and `prefers-reduced-motion` support.

## Technologies Used

- **HTML5** (`index.html`)
- **CSS3** (`src/styles.css` with CSS custom properties, Flexbox/Grid, and responsive media queries)
- **Vanilla JavaScript** (`src/app.js` using native DOM APIs and shared in-memory state; zero external dependencies or build tools required)

## How to Run Locally

1. Open a terminal in the project root folder.
2. Start a local static HTTP server:
   ```bash
   python -m http.server 8080
   ```
3. Open your browser and visit:
   ```
   http://localhost:8080
   ```
