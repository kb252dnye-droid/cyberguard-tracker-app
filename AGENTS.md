# AGENTS.md — CyberGuard Tracker (Ionic 8 + Angular 18)

## 1. Workflow & Agent Skills
Before editing UI or routes in this repository:
1. Read `DESIGN.md` (color tokens, typography classes, Figma Page/Node IDs, component parity).
2. Read `.agents/skills/figma-to-ionic-screen/SKILL.md` for screen implementation rules.
3. After edits, run `.agents/skills/ionic-code-review/SKILL.md` to verify token discipline, Ionicons registration, and edge cases.

## 2. Stack & Project Structure (Do Not Migrate)
- **Framework:** Ionic 8 (`@ionic/angular` `8.3.0`) + Angular 18 (`18.2.0`) Standalone Components (`TypeScript ~5.5.2`).
- **Build Output:** `www/` (`www/browser/`).
- **Routes (`src/app/app.routes.ts`):**
  - `/login` → `src/app/pages/login/` (`HiFi_01_Auth_Login`)
  - `/dashboard` → `src/app/pages/dashboard/` (`HiFi_02_Dashboard` / `HiFi_05_Dashboard_Dark`)
  - `/audit-details/:id` → `src/app/pages/audit-details/` (`HiFi_03_Audit_Details`)
  - `/student-card` → `src/app/pages/student-card/` (`HiFi_04_Profile_and_2FA`, `activeTab: 'profile'`)
  - `/settings-2fa` → `src/app/pages/student-card/` (`HiFi_04_Profile_and_2FA`, `activeTab: '2fa'`)
- **Shared Components & State:**
  - `src/app/shared/bottom-nav/bottom-nav.component.ts` (`AppBottomNav`, selector `app-bottom-nav`)
  - `src/app/services/cyber-audit.service.ts` (`CyberAuditService` using Angular Signals)

## 3. Coding, Theming & Data Rules
- Use only Ionic components (`ion-header`, `ion-toolbar.cg-app-toolbar`, `ion-content`, `ion-card`, `ion-button`, `ion-input`, `ion-checkbox`, `ion-toggle`, `ion-chip`, `ion-tab-bar`) — zero raw HTML form controls.
- Register every `<ion-icon name="...">` explicitly inside `addIcons(...)` in `src/app/app.component.ts`.
- **Zero hardcoded HEX/RGB colors** in `src/app/**/*.scss` or `src/app/**/*.html`; reference CSS custom properties in `src/theme/variables.scss` (including `body.cg-dark-theme` overrides toggled by `CyberAuditService` and persisted under `'cg_theme_mode_v1'`).
- Mark all client-side offline fixtures with explicit `// MOCK DATA` comments; never fabricate server responses or unexecuted tests.

## 4. Verification Commands
```bash
npx tsc --noEmit
npm run build
npm start
```
