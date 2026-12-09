---
name: figma-to-ionic-screen
description: Convert a CyberGuard Figma frame into a token-compliant Ionic 8 + Angular 18 Standalone screen.
---

# Figma to Ionic Screen Workflow

## Step 0 — Verify Figma MCP Availability First
Before inspecting or pulling nodes via Figma MCP, verify account/quota access.
If Figma MCP returns a Starter plan quota limit or access error:
- **Do not** fabricate missing design specs or uninspected Figma screenshots.
- Fall back explicitly to verified node specs recorded in `DESIGN.md` and `src/theme/variables.scss`, and document the limitation honestly in `docs/first-screens.md`.

## Step 1 — Reuse Existing Tokens & Shell
- Keep Angular 18 Standalone Components (`@ionic/angular/standalone`); never migrate stacks.
- Consume all colors, spacing (`--cg-space-*`), radii (`--cg-radius-*`), and shadows exclusively from `src/theme/variables.scss` (with matching `body.cg-dark-theme` support).
- Include `<app-bottom-nav>` (`src/app/shared/bottom-nav/bottom-nav.component.ts`) on all authenticated pages (`home`, `audit`, `profile`, `2fa`).

## Step 2 — Ionic Controls & Ionicons
- Use Ionic UI primitives (`ion-header`, `ion-toolbar.cg-app-toolbar`, `ion-content`, `ion-card`, `ion-button`, `ion-input`, `ion-checkbox`, `ion-toggle`, `ion-chip`).
- Register all used `<ion-icon name="...">` names inside `addIcons(...)` in `src/app/app.component.ts`.

## Step 3 — States & Verification
- Implement interactive non-success/empty states (inline validation error on `/login`, filtered `0`-item Empty State on `/dashboard`, and unknown `:id` fallback on `/audit-details/:id`).
- Verify `npx tsc --noEmit` and `npm run build` succeed cleanly, then visually inspect `393x852` mobile screenshots in both `Theme_Light` and `Theme_Dark`.
