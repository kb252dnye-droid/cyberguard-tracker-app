---
name: ionic-code-review
description: Audit Ionic 8 + Angular 18 Standalone code in cyberguard-tracker-app for component compliance, Light/Dark token discipline, Icon registration, and edge-case handling.
---

# Ionic Code Review Checklist (CyberGuard Tracker)

Run this audit after modifying screens or before pushing `cyberguard-tracker-app`.

## 1. Ionic UI & Ionicon Compliance
- Ensure every interactive page uses `<ion-header>`, `<ion-toolbar class="cg-app-toolbar">`, `<ion-content>`, and `<ion-footer>` via `AppBottomNavComponent` (`app-bottom-nav`) rather than ad-hoc fixed HTML bars.
- Verify no raw `<button>`, `<input>`, `<select>`, or `<textarea>` tags exist in `src/app/**/*.html`; use `<ion-button>`, `<ion-input>`, `<ion-checkbox>`, `<ion-toggle>`, `<ion-chip>`, and `<ion-card>`.
- Confirm every `name="..."` attribute on `<ion-icon>` is registered cleanly via `addIcons(...)` in `src/app/app.component.ts` (including any runtime toggle names such as `eye-outline` / `eye-off-outline`, `sunny-outline` / `moon-outline`).

## 2. Architecture & Data Honesty
- Keep all Angular 18 Standalone components (`imports: [...]`) modular cleanly under `src/app/pages/` and `src/app/shared/`.
- Keep state centralized in `CyberAuditService` using Angular signals (`signal`, `computed`) and reactive `ActivatedRoute.paramMap` (`toSignal`) on detail routes (`/audit-details/:id`).
- Preserve explicit `// MOCK DATA` comments on offline audit/demo fixtures so simulated telemetry is never presented as live server data.

## 3. Theme & Token Discipline (Theme_Light / Theme_Dark)
- Prohibit hardcoded `#RRGGBB` / `rgb(...)` literals inside `src/app/**/*.scss` and `src/app/**/*.html`; all page/component styles must reference CSS custom properties defined in `src/theme/variables.scss` (`--cg-*` and `--ion-*`).
- Verify `body.cg-dark-theme` overrides match Figma `Theme_Dark` tokens cleanly with readable contrast across cards, inputs, chips, status surfaces, and the bottom tab bar.

## 4. Validation & Non-Success States
- Auth (`/login`): validate both non-empty corporate email/ID and minimum password length, surfacing inline error messaging and `.cg-input-error` feedback before authentication.
- Dashboard (`/dashboard`): verify filter chips (`All / Critical / Ok`) render an explicit empty state when filtered results have 0 items (e.g., `Увага (0)` once tasks are mitigated).
- Details (`/audit-details/:id`): verify both remediation step toggles and an invalid/unknown `:id` fallback state render safely.

## 5. Automated Checks
Run before concluding:
```bash
npx tsc --noEmit
npm run build
```
