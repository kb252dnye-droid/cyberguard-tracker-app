---
name: ionic-code-review
description: Structured code review and technical audit for cyberguard-tracker-app (Ionic 8 + Angular 18 Standalone). Trigger after creating screens, editing src/, or auditing Ionic UI compliance, DESIGN.md tokens, Ionicons registration, Light/Dark contrast, and builds.
---

# Skill: Ionic Angular Code Review (`ionic-code-review`)

Run this 5-block structured audit after implementing screens or editing files in `src/`. Read `AGENTS.md` and `DESIGN.md` first.

---

## Block 1. Ionic UI & Accessibility Compliance
Audit all `src/app/**/*.page.html` and `src/app/shared/**/*.component.html` templates:
1. **No Raw HTML Controls:** Flag `<button`, `<input`, `<select`, `<textarea`. Require native `<ion-button>`, `<ion-input>`, `<ion-checkbox>`, `<ion-toggle>`, `<ion-chip>`, `<ion-card>`.
2. **Ionic Shell Structure:**
   - Top header uses `<ion-header>` + `<ion-toolbar class="cg-app-toolbar">`.
   - Scrollable area uses `<ion-content>`.
   - Persistent bottom navigation uses `<app-bottom-nav>` (`ion-footer` + `ion-tab-bar`) without ad-hoc `position: fixed` overlays inside content.
3. **Icons & Accessibility:** Every `<ion-icon name="...">` (including runtime conditionals such as `moon-outline` / `sunny-outline`) MUST appear in `addIcons(...)` inside `src/app/app.component.ts`. Interactive controls keep `>= 44×44px` tap targets and clean `aria-label` when icon-only.

---

## Block 2. Architecture & Standalone Structure
Audit `src/app/`:
1. **Flat Lazy Routes:** Pages live directly under `src/app/pages/<page-name>/` as `standalone: true` components loaded via `loadComponent` in `src/app/app.routes.ts`.
2. **Zero Mixed Patterns:** Do not mix unrequested `NgModule` boilerplate or unauthorized third-party UI kits into this Standalone codebase.
3. **Separation of Concerns:** Reactive business/theme state lives in `src/app/services/cyber-audit.service.ts` (Angular Signals); shared chrome lives in `src/app/shared/`.
4. **Honest Mock Tagging:** Simulated telemetry/auth data is clearly marked with `// MOCK DATA`.

---

## Block 3. Design System & Theme Parity (`DESIGN.md`)
Audit `src/theme/variables.scss`, `src/global.scss`, and `src/app/**/*.scss`:
1. **Zero Hardcoded Colors in Component Styles:** Flag any `#...` or `rgb()/rgba()` literals outside `src/theme/variables.scss`.
2. **Light & Dark (`body.cg-dark-theme`) Contrast:** Check readability of titles, secondary captions, input placeholders, warning/success/danger pills, borders, and active nav tabs in both modes.
3. **Tokens & Motion:** Verify `Inter` font usage, `4/8px` spacing scale, `8/12/16/999px` radii, transitions `<= 500ms`, and no `!important` rules overriding `.ion-page-invisible`.

---

## Block 4. Validation, Reactivity & Edge Cases
Audit `*.page.ts`, `*.component.ts`, and `src/app/services/cyber-audit.service.ts`:
1. **Validation:** `/login` trims email input and enforces `password.length >= 6`, showing `.cg-input-error` and inline guidance before navigation.
2. **Empty & Fallback States:** `/dashboard` shows `Активних загроз немає` + reset CTA when filtered results are `0`; `/audit-details/:id` uses reactive `toSignal(route.paramMap)` and renders a fallback screen for unknown IDs.
3. **Persistence Safety:** Guard `localStorage` calls (`'cg_theme_mode_v1'`) inside `try/catch` and avoid orphaned timers/subscriptions.

---

## Block 5. Automated Checks & Output Format
Run from the project root and report actual observed results:
1. `npx tsc --noEmit` — zero TypeScript errors.
2. `npm run build` — production build exits with code `0`.

### Audit Report Severity Classification
- **Critical:** Broken TypeScript/production build, missing routes, runtime exceptions, memory/subscription leaks.
- **Major:** Raw HTML `<button>`/`<input>`, unregistered `<ion-icon>`, hardcoded HEX/RGB colors in page SCSS, dark mode contrast bugs, missing form/empty-state handling.
- **Minor:** Sub-44px hit targets, missing `aria-label` on icon buttons, spacing/radius drift vs `DESIGN.md`, missing `// MOCK DATA` comments.
