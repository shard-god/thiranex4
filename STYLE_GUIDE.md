# Style Guide – Student Assignment Manager

**Project:** Student Assignment Manager (Assignment 2 – UI Redesign)  
**Scope:** Design tokens and component specifications for `index.html`, `src/styles.css`, and `src/app.js`.

---

## 1. Color Tokens

```css
:root {
  /* Brand & Accent */
  --color-primary: #2563EB;
  --color-primary-hover: #1D4ED8;
  --color-primary-light: #EFF6FF;

  /* Backgrounds & Surfaces */
  --color-bg-page: #F8FAFC;
  --color-bg-surface: #FFFFFF;
  --color-bg-muted: #F1F5F9;

  /* Borders */
  --color-border: #E2E8F0;
  --color-border-strong: #CBD5E1;

  /* Text */
  --color-text-primary: #0F172A;
  --color-text-secondary: #475569;
  --color-text-muted: #94A3B8;
  --color-text-inverse: #FFFFFF;

  /* Semantic Status */
  --color-status-completed-text: #15803D;
  --color-status-completed-bg: #DCFCE7;
  --color-status-pending-text: #B45309;
  --color-status-pending-bg: #FEF3C7;
  --color-error-text: #B91C1C;
  --color-error-bg: #FEE2E2;
  --color-error-border: #FCA5A5;
}
```

| Category | Token / Value | Usage |
| :--- | :--- | :--- |
| **Primary** | `#2563EB` (`#1D4ED8` hover) | Primary buttons, active nav item, focus rings, FAB |
| **Secondary BG** | `#F8FAFC` / `#F1F5F9` | Page canvas, secondary buttons, subtle containers |
| **Surface** | `#FFFFFF` | Cards, forms, navigation bar, header |
| **Completed Status** | `#15803D` text on `#DCFCE7` | Completed assignment badge & dashboard metric accent |
| **Pending Status** | `#B45309` text on `#FEF3C7` | Pending assignment badge & dashboard metric accent |
| **Error** | `#B91C1C` text on `#FEE2E2` | Inline validation messages, required-field errors |

---

## 2. Typography & Font Scale

- **Font Stack:** `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif`
- **Line Height:** `1.5` for body text, `1.25` for headings.

| Style | Size | Weight | Color | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Page Title (`h1`/`h2`)** | `22px` (mobile) / `24px` (desktop) | `700` | `#0F172A` | Screen headings (*Dashboard*, *Assignment List*, *Calendar*) |
| **Section Heading (`h3`)** | `16px` | `600` | `#0F172A` | *Upcoming Deadlines*, grouped date headers |
| **Card Title** | `16px` | `600` | `#0F172A` | Assignment title inside cards |
| **Metric Number** | `28px` | `700` | `#0F172A` | Total / Pending / Completed counts |
| **Body Text** | `14px` | `400` | `#475569` | Descriptions, subject & due date metadata |
| **Form Label** | `13px` | `600` | `#334155` | Input labels (`Title *`, `Subject *`, `Due Date *`) |
| **Badge / Caption** | `12px` | `600` | Semantic | Status pills (`Pending`, `Completed`), nav labels |

---

## 3. Spacing System (4px / 8px Grid)

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--space-1` | `4px` | Tight gaps (icon-to-text, label-to-input) |
| `--space-2` | `8px` | Small gaps between inline elements or badges |
| `--space-3` | `12px` | Standard gap between form fields or compact card items |
| `--space-4` | `16px` | Default card padding, mobile page horizontal padding |
| `--space-5` | `20px` | Medium section spacing |
| `--space-6` | `24px` | Desktop/tablet card padding, section vertical separation |
| `--space-8` | `32px` | Major layout block separation |

---

## 4. Border Radius & Shadows

| Element | Border Radius | Shadow |
| :--- | :--- | :--- |
| **Cards & Form Containers** | `12px` | `0 1px 3px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04)` |
| **Interactive Card Hover** | `12px` | `0 4px 12px rgba(15, 23, 42, 0.08)` |
| **Inputs, Selects, Textareas** | `8px` | `none` (`0 0 0 3px rgba(37, 99, 235, 0.15)` on focus) |
| **Buttons** | `8px` | `0 1px 2px rgba(15, 23, 42, 0.05)` |
| **Status Badges & Nav Pills** | `9999px` (pill) | `none` |
| **Floating Action Button (FAB)** | `50%` | `0 4px 14px rgba(37, 99, 235, 0.35)` |

---

## 5. Button Styles

All buttons share: `min-height: 44px`, `padding: 10px 18px`, `border-radius: 8px`, `font-size: 14px`, `font-weight: 600`, `cursor: pointer`, `transition: background-color 0.15s ease, transform 0.1s ease`.

- **Primary Button (`.btn-primary`):**
  - Background: `#2563EB`, Text: `#FFFFFF`, Border: `none`.
  - Hover: `#1D4ED8`.
  - Used for: *Login*, *Save*, *Mark Completed*.
- **Secondary Button (`.btn-secondary`):**
  - Background: `#F1F5F9`, Text: `#0F172A`, Border: `1px solid #E2E8F0`.
  - Hover: `#E2E8F0`.
  - Used for: *Cancel*, *Back*, *Mark Pending*.
- **Danger / Logout Button (`.btn-danger`):**
  - Background: `#FFFFFF`, Text: `#DC2626`, Border: `1px solid #FCA5A5`.
  - Hover: `#FEE2E2`.
  - Used for: *Logout*.
- **Button Group (`.btn-group`):**
  - Flex row with `gap: 12px`; stacks or stretches cleanly on narrow mobile screens.

---

## 6. Input & Form Styles

- **Form Group (`.form-group`):** Vertical stack with `margin-bottom: 16px`.
- **Label:** `display: block`, `font-size: 13px`, `font-weight: 600`, `color: #334155`, `margin-bottom: 6px`. Required asterisk `*` colored `#DC2626`.
- **Input / Select / Textarea (`.input`):**
  - `width: 100%`, `min-height: 44px`, `padding: 10px 12px`, `background: #FFFFFF`, `border: 1px solid #CBD5E1`, `border-radius: 8px`, `font-size: 14px`, `color: #0F172A`.
  - Focus: `outline: none`, `border-color: #2563EB`, `box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15)`.
  - Invalid / Error state (`.input-error`): `border-color: #DC2626`, `background: #FEF2F2`.
- **Inline Validation Message (`.error-message`):**
  - `background: #FEE2E2`, `color: #B91C1C`, `border: 1px solid #FCA5A5`, `border-radius: 8px`, `padding: 10px 12px`, `font-size: 13px`, `margin-bottom: 16px`.

---

## 7. Assignment Card Styles

- **Container (`.card`):**
  - `background: #FFFFFF`, `border: 1px solid #E2E8F0`, `border-radius: 12px`, `padding: 16px`, `box-shadow: var(--shadow-sm)`.
  - Interactive cards (`.card-clickable`): `cursor: pointer`, hover border `#CBD5E1` and subtle lift (`translateY(-1px)`).
- **Card Header Row:** Flex row (`justify-content: space-between; align-items: flex-start; gap: 12px`) placing `.card-title` on the left and `.status-badge` on the right.
- **Card Metadata:** Subject and due date separated cleanly (`font-size: 13px`, `color: #475569`).

---

## 8. Status Badge Styles

- **Base (`.status-badge`):**
  - `display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border-radius: 9999px; font-size: 12px; font-weight: 600; white-space: nowrap;`
- **Pending (`.status-pending`):**
  - `background: #FEF3C7; color: #B45309;`
- **Completed (`.status-completed`):**
  - `background: #DCFCE7; color: #15803D;`

---

## 9. Navigation Styles

- **Mobile Bottom Navigation (`.bottom-nav`):**
  - Fixed at bottom (`bottom: 0; left: 0; right: 0; height: 64px`), `background: #FFFFFF`, `border-top: 1px solid #E2E8F0`, `box-shadow: 0 -2px 10px rgba(15, 23, 42, 0.05)`.
  - 5 equal-width buttons with icon (top) + label (bottom), `font-size: 11px`, `color: #64748B`.
  - **Active Tab (`.bottom-nav button.active`):** `color: #2563EB; font-weight: 600;` with `#EFF6FF` pill indicator.
- **Tablet & Desktop Navigation (`≥ 768px`):**
  - Transitions into a centered/top horizontal navigation bar (or fixed header nav) inside the app shell (`max-width: 1080px`), with icon + label inline (`gap: 8px`) and `#EFF6FF` active pill, eliminating awkward bottom-bar stretching on wide screens.
- **Content Safe Padding:**
  - On mobile, main content container includes `padding-bottom: 88px` so no card or button is hidden behind the bottom bar or FAB.

---

## 10. Responsive Design Rules

| Breakpoint | Target Devices | Layout Rules |
| :--- | :--- | :--- |
| **Default (`< 640px`)** | Mobile phones | Single-column stack, `16px` padding, 3-column compact metric row (`gap: 8px`), fixed bottom navigation, FAB above bottom nav (`bottom: 80px; right: 16px`). |
| **Tablet (`≥ 640px`)** | Tablets / Large phones | App container `max-width: 720px; margin: 0 auto; padding: 24px;`. Assignment list grid switches to 2 columns (`grid-template-columns: repeat(2, 1fr)`). Forms centered (`max-width: 520px`). |
| **Laptop / Desktop (`≥ 1024px`)** | Laptops & Desktops | App container `max-width: 1080px; margin: 0 auto; padding: 32px;`. Top horizontal navigation bar replaces mobile bottom bar. Dashboard metrics span 3 equal columns with generous spacing; Assignment List & Calendar support multi-column grids without horizontal overflow. |
