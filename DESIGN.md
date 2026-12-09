# DESIGN.md — CyberGuard Tracker Design System

This document is the single source of truth linking the **CyberGuard Tracker** Figma Design System (`FgM38sqf0Uwl0vYhtySdK0`) to `src/theme/variables.scss`, `src/global.scss`, and the Angular 18 Standalone + Ionic 8 screens.

---

## 1. Overview & Figma Source Frame Links

**CyberGuard Tracker** is a mobile-first cybersecurity hygiene & 2FA audit app built with **Ionic 8 (`@ionic/angular`)** and **Angular 18 Standalone**. Visual language: clean high-contrast slate neutrals (`#f8fafc` / `#ffffff` Light, `#0f172a` / `#1e293b` Dark) paired with Trust Blue (`#2563eb` / `#3b82f6`) and semantic status tokens (`#10b981`, `#f59e0b`, `#ef4444`).

### Figma Source & Frame Links (MCP `node-id`)
- **Figma Project:** [CyberGuard Tracker Design File (`FgM38sqf0Uwl0vYhtySdK0`)](https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?m=dev)
- **Pages & Key Frames (`?node-id=` for Figma MCP `get_design_context` / `use_figma`):**
  - `01_Low_Fi_Wireframes` (`0:1`): https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=0-1&m=dev
  - `02_UI_Kit_and_Design_System` (`1:283` / Master Board `2:2`): https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=2-2&m=dev
  - `03_High_Fidelity` (`1:284`): https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=1-284&m=dev
  - `HiFi_01_Auth_Login` (`/login`, `4:162`): https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=4-162&m=dev
  - `HiFi_02_Dashboard` (`/dashboard` Light, `4:209`): https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=4-209&m=dev
  - `HiFi_03_Audit_Details` (`/audit-details/:id`, `4:309`): https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=4-309&m=dev
  - `HiFi_04_Profile_and_2FA` (`/student-card` & `/settings-2fa`, `4:382`): https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=4-382&m=dev
  - `HiFi_05_Dashboard_Dark` (`/dashboard` Dark, `4:468`): https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=4-468&m=dev
  - `04_UI_References` (`1:285`): https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=1-285&m=dev

*(Screen details, user flows, `// MOCK DATA` policy, screenshots in `docs/screenshots/`, and acceptance criteria live in [docs/first-screens.md](docs/first-screens.md).)*

| Page / Frame | Figma `node-id` & Direct Link | Inventory / App Route |
|---|---|---|
| `01_Low_Fi_Wireframes` | [`0:1`](https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=0-1&m=dev) | Low-fidelity wireframes, User Flow banner, transition arrows, screen specs (Lab 2) |
| `02_UI_Kit_and_Design_System` | [`1:283` / `2:2`](https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=2-2&m=dev) | `73` Local Variables (`Primitives`, `Theme_Light`, `Theme_Dark`), `8` Inter Text Styles, `45` Standalone Components (`11` Lucide icons + `34` UI objects) |
| `03_High_Fidelity` | [`1:284`](https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=1-284&m=dev) | Interactive High-Fidelity Prototype (`106` Component Instances, `25` prototype reactions, start point `4:162`) |
| `HiFi_01_Auth_Login` | [`4:162`](https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=4-162&m=dev) | `/login` — Corporate email, password validation, TOTP, Passkey demo |
| `HiFi_02_Dashboard` | [`4:209`](https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=4-209&m=dev) | `/dashboard` (Light) — Security score hero card, `FilterChip` group, `SecurityCheckCard` list |
| `HiFi_03_Audit_Details` | [`4:309`](https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=4-309&m=dev) | `/audit-details/:id` — CVSS 5.4 warning banner, 4-step checklist, toggle & key rotation |
| `HiFi_04_Profile_and_2FA` | [`4:382`](https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=4-382&m=dev) | `/student-card` & `/settings-2fa` — Student profile, hardware 2FA status, 7-day chart (`Пн–Нд`) |
| `HiFi_05_Dashboard_Dark` | [`4:468`](https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=4-468&m=dev) | `/dashboard` (`body.cg-dark-theme`) — Dark Mode parity |
| `04_UI_References` | [`1:285`](https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=1-285&m=dev) | Annotated UI inspiration cards ([`3:415`](https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=3-415&m=dev), [`3:422`](https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=3-422&m=dev), [`3:429`](https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=3-429&m=dev)) |

---

## 2. Color Palette & Dual-Theme Tokens (`src/theme/variables.scss`)
All values map 1:1 to Figma `Theme_Light` (`:root`) and `Theme_Dark` (`body.cg-dark-theme`). Hardcoded HEX literals inside `src/app/**/*.scss` are strictly forbidden.

| Role | CSS Variable | Light Value (`:root`) | Dark Value (`body.cg-dark-theme`) | Usage |
|---|---|---|---|---|
| **Primary** | `--ion-color-primary` | `#2563eb` | `#3b82f6` | Top toolbar, primary CTAs, active chips, focus rings |
| **Secondary** | `--ion-color-secondary` | `#0ea5e9` | `#38bdf8` | Supporting accent elements and secondary states |
| **Success / SAFE** | `--ion-color-success` | `#10b981` | `#34d399` | Score highlights, `ОК`/`SAFE` badges, valid 2FA metrics |
| **Warning / CVSS** | `--ion-color-warning` | `#f59e0b` | `#fbbf24` | `Потрібна дія` / `Увага` badges and key-rotation warning borders |
| **Danger / Error** | `--ion-color-danger` | `#ef4444` | `#f87171` | Inline form validation errors, `CVSS 5.4` pill, logout action |
| **Background** | `--ion-background-color` | `#f8fafc` | `#0f172a` | App page canvas background |
| **Card Surface** | `--cg-surface-card` | `#ffffff` | `#1e293b` | `ion-card`, login inputs, remediation rows, bottom nav bar |
| **Muted Tint** | `--cg-surface-muted` | `#eff6ff` | `#1e3a5f` | Active icon tiles, active nav tab pill, subtle info banners |
| **Semantic Tints** | `--cg-surface-warning` / `-error` / `-success` | `#fffbeb` / `#fef2f2` / `#ecfdf5` | `#2b2110` / `#2f1419` / `#0f2922` | Soft semantic card and badge fills maintaining WCAG AA text contrast |
| **Primary Text** | `--ion-text-color` | `#0f172a` | `#f8fafc` | Screen titles, headings, card labels (`>= 12:1` contrast on surface) |
| **Secondary Text** | `--cg-text-secondary` | `#475569` | `#94a3b8` | Subtitles, metadata, timestamps (`>= 5.5:1` contrast) |
| **Text on Primary** | `--cg-text-on-primary` | `#ffffff` | `#ffffff` | Labels on solid primary/danger buttons and top app bar |
| **Subtle Border** | `--cg-border-subtle` | `#e2e8f0` | `#334155` | Card hairlines, separators, inactive control borders |

---

## 3. Typography (`Inter` + 8 Figma Text Styles)
Font family `'Inter'` is loaded in `src/index.html` via `--ion-font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;`.

| Figma Text Style | CSS Class / Role | Size / Line Height | Weight | Usage |
|---|---|---|---|---|
| `typography/metric-xl` | Score display (`26px`) | `26px / 32px` | `Bold` (`700`) | Dashboard hero security index (`94 / 100`, `100 / 100`) |
| `typography/heading-1` | `.cg-h1` | `24px / 32px` | `Bold` (`700`) | App splash / login brand heading |
| `typography/heading-2` | `.cg-h2` | `20px / 28px` | `Semi Bold` (`600`) | Section headers and Figma board banners |
| `typography/heading-3` | `.cg-h3` | `16px / 24px` | `Semi Bold` (`600`) | Toolbar titles, card headings (`План усунення вразливості`) |
| `typography/button` | Button / Card title | `14px / 20px` | `Semi Bold` (`600`) | `ion-button` CTAs and key action labels |
| `typography/body` | `.cg-body` | `14px / 20px` | `Regular` (`400`) | Main descriptions and helper copy |
| `typography/caption` | `.cg-caption` | `12px / 16px` | `Medium` (`500`) | Check card subtitles, chips, metadata, remediation rows |
| `typography/micro` | `.mono-note` / Micro labels | `11px / 15px` | `Medium` (`500`) | Input floating labels, badges (`ОК`, `Увага`), tab bar labels (`Пн–Нд`) |

---

## 4. Spacing, Touch Targets & Responsive Shell
Based on an explicit `4px / 8px` spatial grid (`Theme_Light` spacing variables):

| Token | Value | Usage |
|---|---|---|
| `--cg-space-xs` (`spacing/xs`) | `4px` | Stacked label/value gaps, nav icon-to-label spacing |
| `--cg-space-sm` (`spacing/sm`) | `8px` | Chip row gaps, inline icon-to-text spacing |
| `--cg-space-12` (`spacing/12`) | `12px` | Card vertical stack gaps, form field separation |
| `--cg-space-md` (`spacing/md`) | `16px` | Screen horizontal gutter padding, card inner padding |
| `--cg-space-lg` (`spacing/lg`) | `24px` | Auth header spacing and section breaks |
| `--cg-space-xl` | `32px` | Top/bottom spacious outer breathing room |

- **Responsive Mobile Shell:** `.cg-shell` caps width at `max-width: 440px` centered in desktop browsers and spans cleanly at `360–393px` mobile viewports with zero horizontal overflow.
- **Accessibility Target Size:** Interactive buttons and bottom tabs maintain a minimum touch area of **`>= 44×44px`**.

---

## 5. Borders & Corner Radius
| Token | Value | Usage |
|---|---|---|
| `--cg-radius-sm` (`radius/sm`) | `8px` | Compact key-value boxes, nav tab pills, checklist rows |
| `--cg-radius-md` (`radius/md`) | `12px` | Inputs, buttons (`AppButton`), audit list cards (`SecurityCheckCard`), warning notices |
| `--cg-radius-lg` (`radius/lg`) | `16px` | Large form containers, score hero card, weekly chart container |
| `--cg-radius-pill` (`radius/pill`) | `999px` | `FilterChip`, `StatusBadge`, `Theme_Switch_Pill`, `ToggleSwitch`, student avatar |

---

## 6. Elevation & Focus Rings
| Token | Light Mode | Dark Mode | Usage |
|---|---|---|---|
| `--cg-shadow-card` | `0 4px 14px rgba(15, 23, 42, 0.06)` | `0 4px 16px rgba(0, 0, 0, 0.36)` | Elevated form cards, security check cards |
| `--cg-focus-ring-primary` | `0 0 0 3px rgba(37, 99, 235, 0.22)` | `0 0 0 3px rgba(59, 130, 246, 0.30)` | Focused input (`State=Focused`) and primary interactive controls |
| `--cg-focus-ring-danger` | `0 0 0 3px rgba(239, 68, 68, 0.20)` | `0 0 0 3px rgba(248, 113, 113, 0.28)` | Validation error inputs (`.cg-input-error`) |

---

## 7. Components (Figma UI Kit ↔ Ionic 8 Mapping)
| Figma Component (`02_UI_Kit_and_Design_System`) | Angular / Ionic Counterpart |
|---|---|
| `AppButton` (`2:160`: `Primary`, `Outline`, `Danger`) | `<ion-button expand="block" shape="round">` / `[fill]="'outline'"` / `[color]="'danger'"` |
| `InputField` (`2:177`: `Default`, `Focused`, `Error`) | `.cg-input-row` wrapping `<ion-icon>` + stacked `<ion-input>` with `.cg-input-error` class binding |
| `StatusBadge` (`2:187`: `Success`, `Warning`, `Danger`, `Info`) | `<ion-badge>` pill styled with semantic tokens |
| `FilterChip` (`2:192`: `Active`, `Default`) | `<ion-chip>` interactive filter group on Dashboard |
| `ToggleSwitch` (`2:197`: `Off`, `On`) | `<ion-toggle>` for audit reminders & dark mode |
| `SecurityCheckCard` (`2:199`) | `<ion-card class="cg-check-card">` with semantic icon tile, title/subtitle stack, and badge |
| `BottomNavBar` (`2:303`: `Home`, `Audit`, `Profile`, `2FA`) | `<app-bottom-nav>` (`ion-footer` -> `ion-tab-bar` -> 4x `ion-tab-button`) |

---

## 8. Animations & Motion
- **Timing:** Stateful surface and border transitions use **`150–250ms ease`** (never exceeding `500ms`).
- **Properties:** Animate only compositor-friendly properties (`background-color`, `border-color`, `color`, `transform`, `opacity`).
- **Router Safety:** Never override Ionic `.ion-page-invisible` transitions with `!important`. Respect `@media (prefers-reduced-motion: reduce)`.

---

## 9. Do's and Don'ts

| Do | Don't |
|---|---|
| Use semantic `--cg-*` and `--ion-*` CSS variables for every background, border, text color, and shadow. | Hardcode HEX/RGB colors (`#2563eb`, `#1e293b`, `rgba(...)`) inside page/component stylesheets or HTML templates. |
| Build controls with Ionic primitives (`ion-button`, `ion-input`, `ion-checkbox`, `ion-toggle`, `ion-chip`, `ion-card`). | Use raw `<button>`, `<input>`, `<select>`, or `position: fixed` bottom bars inside page content. |
| Register every used icon name via `addIcons(...)` inside `src/app/app.component.ts`. | Leave unregistered `<ion-icon>` names that silently disappear or warn in the browser console. |
| Verify every interactive screen and state (`error`, `empty`, `unknown :id`) across Light and Dark modes at `393x852`. | Skip validation/empty states or fabricate API calls when data uses `// MOCK DATA` offline fixtures. |
