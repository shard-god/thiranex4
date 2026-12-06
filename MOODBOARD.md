# Mood Board – Student Assignment Manager (UI Redesign)

**Project:** Student Assignment Manager (Assignment 2 – UI Redesign of Existing Project)  
**Target Personas:** Riya Patel (Organized & Busy CS Student) & Javier Lopez (Commuter Student Needing Clear Deadline Cues)  
**Design Theme:** Clean Academic Productivity Dashboard (Light Mode)

---

## 1. Overall Design Concept

The redesigned **Student Assignment Manager** evolves from a low-fidelity grayscale wireframe into a **calm, structured, and modern academic productivity dashboard**. Rather than feeling like a heavy university LMS or an overwhelming spreadsheet, the interface prioritizes **clarity at a glance**, **effortless task capture**, and **immediate visual status recognition**—serving both fast-moving students like Riya and deadline-focused students like Javier.

Core aesthetic pillars:
- **Clarity First:** Generous whitespace, crisp card boundaries, and clear typographic hierarchy so deadlines stand out immediately.
- **Academic Professionalism:** Trustworthy deep/royal blue accents paired with clean white surfaces and soft neutral greys.
- **Semantic Status Cues:** Distinct, accessible **Green** for Completed and **Orange/Amber** for Pending assignments so workload status is understood without reading every word.
- **Responsive Continuity:** Seamless transition from a thumb-friendly mobile bottom-bar experience to a spacious multi-column tablet and desktop dashboard.

---

## 2. Visual Direction & Inspiration

- **Inspiration Sources:** Modern student planners and productivity tools (Notion, Todoist, Linear, Google Calendar) adapted for simplicity and zero clutter.
- **Surface Philosophy:** Pure white (`#FFFFFF`) primary canvas and card surfaces layered over a subtle cool-grey app backdrop (`#F8FAFC`) or soft neutral panels (`#F1F5F9`) to create depth without visual noise.
- **Visual Restraint:** Minimalist line icons, subtle 1px borders (`#E2E8F0`), soft elevation shadows, and consistent rounded corners (`8px`–`12px`) rather than harsh black outlines or heavy gradients.

---

## 3. Color Palette

| Role | Color Name | HEX | Usage |
| :--- | :--- | :--- | :--- |
| **Primary Brand** | Academic Blue | `#2563EB` | Primary CTA buttons, active navigation indicator, links, focus rings |
| **Primary Hover** | Deep Blue | `#1D4ED8` | Hover/active states for primary buttons and links |
| **Primary Tint** | Soft Ice Blue | `#EFF6FF` | Active nav pill background, subtle highlight states, info banners |
| **Canvas Background** | Pure White | `#FFFFFF` | Main card surfaces, modal/form containers, header/nav surfaces |
| **Secondary Background** | Soft Cool Grey | `#F8FAFC` | App page background, subtle contrast behind white cards |
| **Muted Surface** | Light Slate Grey | `#F1F5F9` | Secondary button fill, input hover/disabled surfaces, table headers |
| **Border / Divider** | Subtle Grey | `#E2E8F0` | Card borders, input borders, section dividers |
| **Primary Text** | Charcoal Slate | `#0F172A` | Headings, assignment titles, primary values |
| **Secondary Text** | Muted Slate | `#475569` | Subtitles, metadata (subject, due date), form labels |
| **Muted / Placeholder** | Cool Grey | `#94A3B8` | Input placeholders, helper hints, empty-state icons |
| **Status: Completed** | Emerald Green | `#16A34A` | Completed badge text/icon, completed metric accent |
| **Status: Completed BG** | Mint Tint | `#DCFCE7` | Completed status pill background |
| **Status: Pending** | Amber Orange | `#D97706` | Pending badge text/icon, pending metric accent |
| **Status: Pending BG** | Warm Amber Tint | `#FEF3C7` | Pending status pill background |
| **Error / Alert** | Crimson Red | `#DC2626` | Inline validation errors, overdue indicator, logout/destructive emphasis |
| **Error BG** | Soft Rose Tint | `#FEE2E2` | Inline error banner background |

---

## 4. Typography Direction

- **Font Family:** Clean, modern system sans-serif stack (`'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif`) for instant offline rendering, crisp legibility on all OSes, and zero external font latency.
- **Visual Hierarchy:**
  - **Screen Titles / Page Headings:** Bold (`700`), `22px`–`24px`, tight tracking, `#0F172A`.
  - **Section Headings & Card Titles:** Semi-bold (`600`), `16px`–`18px`, `#0F172A`.
  - **Body & Metadata:** Regular (`400`), `14px`, `#475569` for comfortable scanning.
  - **Badges, Labels & Nav Captions:** Medium (`500`–`600`), `12px`–`13px`.
  - **Dashboard Metric Numbers:** Bold (`700`), `28px`–`32px`, tabular figures for scannable counts.

---

## 5. Card & Component Appearance

- **Metric Cards (Dashboard):** White cards (`#FFFFFF`) with `1px solid #E2E8F0` border, `12px` radius, subtle top or left accent, large numeric count, and muted label (`Total`, `Pending`, `Completed`).
- **Assignment Cards (List & Upcoming):** Clean white cards with `12px` radius, `16px` padding, subtle shadow on hover, clear title at top, subject + formatted due date below, and a pill-shaped **Pending** (orange) or **Completed** (green) status badge.
- **Forms (Login & Add Assignment):** Contained within a clean white card with generous internal padding (`24px`), explicit `<label>` elements above every field, soft rounded inputs (`8px` radius), blue focus ring (`#2563EB`), and inline validation feedback instead of browser `alert()` popups.
- **Buttons:** Rounded (`8px`), `44px` minimum touch target height, solid Academic Blue (`#2563EB`) for primary actions (`Login`, `Save`, `Mark Completed`), soft grey (`#F1F5F9`) for secondary actions (`Cancel`, `Back`), and subtle red outline/tint for `Logout`.

---

## 6. Navigation Appearance

- **Recognizable Icons:** Simple, clean inline SVG stroke icons (20px × 20px) paired with concise 1-word labels (`Home`, `List`, `Add`, `Calendar`, `Profile`) so users never rely on text or icons alone.
- **Active State:** Highlighted in Academic Blue (`#2563EB`) with a Soft Ice Blue (`#EFF6FF`) pill background and semi-bold text so the current screen is unmistakable.
- **Floating Action Button (FAB):** On the Assignment List, a circular Academic Blue `+` button with soft elevation shadow for rapid task entry.

---

## 7. Responsive Behavior Across Devices

| Viewport | Layout & Navigation Adaptation |
| :--- | :--- |
| **Mobile (`< 640px`)** | Single-column layout (`16px` horizontal padding). Metric cards sit in a compact 3-column or 2+1 grid. Persistent **Bottom Tab Bar** fixed at the bottom (`64px` height) with safe bottom padding on `#root` so content is never obscured. |
| **Tablet (`640px – 1023px`)** | Centered container up to `720px`–`768px` width with `24px` padding. Assignment List and Upcoming cards can flow in a 2-column grid. Navigation transitions to a clean **Top Navigation Bar** or centered bottom dock. |
| **Desktop / Laptop (`≥ 1024px`)** | Spacious `1040px`–`1140px` max-width layout with a **Top Header Bar** (or left sidebar navigation) displaying the app title, navigation links with icons, and student greeting. Dashboard displays a 3-column metric row + 2-column content area; forms and details stay comfortably centered (`560px`–`640px` max-width) for optimal reading line length. |
