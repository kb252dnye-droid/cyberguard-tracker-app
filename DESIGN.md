# DESIGN.md — CyberGuard Tracker Design System

## 1. Figma Design Links & Node Inventory
- **Figma File (Student Education Account):** [CyberGuard-Tracker (`FgM38sqf0Uwl0vYhtySdK0`)](https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker)
- **Page 1 — `01_Low_Fi_Wireframes` (`0:1`):**
  - 5 Auto Layout wireframes (`LoFi_01_Auth_Login`..`LoFi_05_Settings_2FA`) with User Flow banner, transition arrows, screen specification cards (`Призначення / Функціональність / Переходи`), and Prototype links.
- **Page 2 — `02_UI_Kit_and_Design_System` (`1:283`):**
  - Master Showcase (`2:2`) containing live Color Variables (`Primitives`, `Theme_Light`, `Theme_Dark`), 5 `Inter` Text Styles (`typography/heading-1`..`caption`), 11 SVG Lucide Vector Icon Components (`2:72`..`2:132`), and 7 ComponentSets/Components: `AppButton` (`2:160`), `InputField` (`2:177`), `StatusBadge` (`2:187`), `FilterChip` (`2:192`), `ToggleSwitch` (`2:197`), `SecurityCheckCard` (`2:199`), `BottomNavBar` (`2:303`).
- **Page 3 — `03_High_Fidelity` (`1:284`):**
  - `HiFi_01_Auth_Login` (`4:162`) → `/login`
  - `HiFi_02_Dashboard` (`4:209`) → `/dashboard` (Light)
  - `HiFi_03_Audit_Details` (`4:309`) → `/audit-details/:id`
  - `HiFi_04_Profile_and_2FA` (`4:382`) → `/student-card` & `/settings-2fa`
  - `HiFi_05_Dashboard_Dark` (`4:468`) → `/dashboard` (`body.cg-dark-theme`)
- **Page 4 — `04_UI_References` (`1:285`):**
  - `UI_Reference_Card_1`..`3` (`3:415`, `3:422`, `3:429`) with uploaded course auth UI references (`3:421`, `3:428`, `3:435`) and `Джерело / Що зацікавило / Що використали / Що зробили інакше` analysis.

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
- **Mobile Shell:** `.cg-shell` (`max-width: 440px`) + shared `app-bottom-nav` (`Головна / Аудит / Профіль / 2FA`).
- **Theme Switch Pill:** Toolbar pill on Dashboard (`Dark` / `Light`) + `Темна тема (Dark Mode)` switch on Profile, backed by `CyberAuditService` + `localStorage` (`'cg_theme_mode_v1'`).
- **Weekly Activity Bar Chart:** 7-day bar grid (`Пн–Нд`) highlighting current security index with `--ion-color-success`.
