# DESIGN.md — CyberGuard Tracker Design System

## 1. Figma Design Links & Node Inventory
- **Figma File:** [CyberGuard-Tracker (`3AUGqyRZyqYYLHRDybE7gc`)](https://www.figma.com/design/3AUGqyRZyqYYLHRDybE7gc/CyberGuard-Tracker)
- **Page 1 — `01_Low_Fi_Wireframes` (`0:1`):**
  - 5 Auto Layout wireframes with flow transitions & specs: nodes `75:6`, `75:27`, `75:66`, `75:100`, `75:148`.
- **Page 2 — `02_UI_Kit_and_Design_System` (`2:4`):**
  - UI Kit container `13:137` including ComponentSets `FilterChip` (`75:298`, `State=Default|Active`) and `ToggleSwitch` (`75:304`, `State=Off|On`), plus `Primitives`, `Theme_Light`, and `Theme_Dark` variable collections.
- **Page 3 — `03_High_Fidelity_and_References` (`2:5`):**
  - `HiFi_01_Auth_Login` (`15:5`) → `/login`
  - `HiFi_02_Dashboard` (`15:6`) → `/dashboard` (Light)
  - `HiFi_03_Audit_Details` (`15:7`) → `/audit-details/:id`
  - `HiFi_04_Profile_and_2FA` (`15:8`) → `/student-card` & `/settings-2fa`
  - `HiFi_05_Dashboard_Dark` (`15:9`) → `/dashboard` (`body.cg-dark-theme`)
  - *Note:* Manual Figma Web polish for Page 3 `Top_App_Bar` wrapper fills & dedicated `04_UI_References` page extraction is tracked in `docs/first-screens.md` after Starter Figma MCP quota was reached.

## 2. Color Tokens (`src/theme/variables.scss`)
All values mirror Figma `Theme_Light` (`:root`) and `Theme_Dark` (`body.cg-dark-theme`):
- `--ion-color-primary`: `#2563eb` (Dark `#3b82f6`)
- `--ion-color-secondary`: `#0ea5e9` (Dark `#38bdf8`)
- `--ion-color-success`: `#10b981` (Dark `#34d399`)
- `--ion-color-warning`: `#f59e0b` (Dark `#fbbf24`)
- `--ion-color-danger`: `#ef4444` (Dark `#f87171`)
- `--ion-background-color`: `#f8fafc` (Dark `#0f172a`)
- `--cg-surface-card`: `#ffffff` (Dark `#1e293b`)
- `--cg-surface-muted`: `#eff6ff` (Dark `#1e3a5f`)
- `--cg-surface-warning`: `#fffbeb` (Dark `#2b2110`)
- `--cg-surface-error`: `#fef2f2` (Dark `#2f1419`)
- `--cg-surface-success`: `#ecfdf5` (Dark `#0f2922`)
- `--cg-text-secondary`: `#475569` (Dark `#94a3b8`)
- `--cg-text-on-primary`: `#ffffff`
- `--cg-border-subtle`: `#e2e8f0` (Dark `#334155`)
- `--cg-shadow-card`, `--cg-focus-ring-primary`, `--cg-focus-ring-danger`

## 3. Spacing & Radii
- **Spacing (`4px`/`8px` grid):** `--cg-space-xs: 4px`, `--cg-space-sm: 8px`, `--cg-space-12: 12px`, `--cg-space-md: 16px`, `--cg-space-lg: 24px`, `--cg-space-xl: 32px`.
- **Radii:** `--cg-radius-sm: 8px`, `--cg-radius-md: 12px`, `--cg-radius-lg: 16px`, `--cg-radius-pill: 999px`.

## 4. Typography (`Inter`)
Defined globally in `src/index.html` + `src/global.scss`: `.cg-h1`, `.cg-h2`, `.cg-h3`, `.cg-body`, `.cg-caption`, `.mono-note`.

## 5. Key UI Patterns
- **Mobile Shell:** `.cg-shell` (`max-width: 440px`, centered desktop/mobile container) + shared `app-bottom-nav` (`Головна / Аудит / Профіль / 2FA`).
- **Theme Switch Pill:** Toolbar pill on Dashboard (`Dark` / `Light`) + `Темна тема (Dark Mode)` switch on Profile, backed by `CyberAuditService` + `localStorage` (`'cg_theme_mode_v1'`).
- **Weekly Activity Bar Chart:** 7-day responsive bar column grid (`Пн–Нд`) highlighting current security index with `--ion-color-success`.
