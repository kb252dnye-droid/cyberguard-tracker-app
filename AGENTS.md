# AGENTS.md

## 1. Workflow & Skill Map
Before editing UI, styles, or routes in `cyberguard-tracker-app`:

| Artifact / Skill | Path | Purpose |
|---|---|---|
| **Design Tokens & Figma Mapping** | `DESIGN.md` | Authoritative CSS variables (`--cg-*`, `--ion-*`), `Theme_Light` / `body.cg-dark-theme`, typography, spacing (`4/8px`), radii, shadows, and Figma node IDs. |
| **Screen Acceptance Spec** | `docs/first-screens.md` | Route map, interactive state expectations (`validation`, `empty`, `unknown :id`), `// MOCK DATA` policy, and `393x852` screenshot index. |
| **Screen Creation Workflow** | `.agents/skills/figma-to-ionic-screen/SKILL.md` | Step-by-step Figma-to-Ionic Standalone implementation workflow + fallback rules if Figma MCP is unavailable. |
| **Code & Token Audit** | `.agents/skills/ionic-code-review/SKILL.md` | 5-block checklist (`Ionic UI`, `Standalone Structure`, `Light/Dark Tokens`, `Edge Cases`, `tsc/build`) with `Critical/Major/Minor` severity format. |
| **Visual Polish Toolkit** | `.agents/skills/impeccable/SKILL.md` | Commands for typography, spacing, WCAG AA contrast, and responsive polish across viewports. |
| **Skill Discovery** | `.agents/skills/find-skills/SKILL.md` | Reference index matching `skills-lock.json`. |

---

## 2. Project Stack & Architecture (Do Not Migrate)
- **Framework:** Ionic 8 (`@ionic/angular` `^8.3.0`) + Angular 18 (`^18.2.0`) **Standalone Components** (`TypeScript ~5.5.2`). **Never** migrate to React, TailwindCSS, or legacy `NgModules`.
- **Routing (`src/app/app.routes.ts`):** Lazy `loadComponent` routes only (`'' -> login`, `/login`, `/dashboard`, `/audit-details/:id`, `/student-card` with `data: { activeTab: 'profile' }`, `/settings-2fa` with `data: { activeTab: '2fa' }`, `'**' -> login`).
- **Page & Module Layout (`src/app/`):**
  - `src/app/pages/login/` → `LoginPage` (`HiFi_01_Auth_Login`)
  - `src/app/pages/dashboard/` → `DashboardPage` (`HiFi_02_Dashboard` / `HiFi_05_Dashboard_Dark`)
  - `src/app/pages/audit-details/` → `AuditDetailsPage` (`HiFi_03_Audit_Details`)
  - `src/app/pages/student-card/` → `StudentCardPage` (`HiFi_04_Profile_and_2FA`)
  - `src/app/shared/bottom-nav/` → `BottomNavComponent` (`app-bottom-nav`)
  - `src/app/services/cyber-audit.service.ts` → `CyberAuditService` (Angular Signals `signal`/`computed`, `localStorage` persistence under `'cg_theme_mode_v1'`)
- **Build Target:** `www/` (`www/browser/`). Keep unapproved npm dependencies out of `package.json`.

---

## 3. Mandatory UI, Styling & Data Integrity Rules
1. **Ionic-First UI:** Always use native Ionic components (`ion-header`, `ion-toolbar.cg-app-toolbar`, `ion-content`, `ion-footer`, `ion-card`, `ion-button`, `ion-input`, `ion-checkbox`, `ion-toggle`, `ion-chip`, `ion-badge`, `ion-tab-bar`, `ion-tab-button`). Zero raw `<button>`, `<input>`, `<select>`, or `<textarea>` tags in `src/app/**/*.html`.
2. **Explicit Ionicons Registration:** Every `<ion-icon name="...">` (and dynamic `[name]` string literals like `'moon-outline'` / `'sunny-outline'`) MUST be imported from `ionicons/icons` and registered in `addIcons(...)` inside `src/app/app.component.ts`.
3. **Zero Hardcoded Colors in Components:** Prohibit literal `#RRGGBB`, `rgb()`, or `rgba()` in `src/app/**/*.scss` and `src/app/**/*.html`. Reference semantic CSS variables from `src/theme/variables.scss` and verify both Light (`:root`) and Dark (`body.cg-dark-theme`) contrast (`>= 4.5:1`).
4. **Honest Offline Telemetry & Edge States:** Tag every client-side demo check, metric, or mock credential with explicit `// MOCK DATA` comments. Always keep form validation errors, `0`-item filtered empty states, and invalid `:id` fallbacks working.
5. **Preserve Existing Work & No Fabrication:** Only report command results, Figma node IDs, and visual checks actually run and observed in this workspace.

---

## 4. Pre-Edit Plan & Mandatory Verification
1. Inspect existing screen files and `DESIGN.md` before coding; outline touched files and affected routes.
2. Apply changes carefully without introducing dead imports, orphan routes, or CSS `!important` overrides over `.ion-page-invisible`.
3. Run automated verification cleanly from the repo root after every `src/` edit:
```bash
npx tsc --noEmit
npm run build
```
4. Visually inspect `393x852` rendered screens in headless/desktop Chrome for both Light (`:root`) and Dark (`body.cg-dark-theme`) with zero `SEVERE` console errors.
