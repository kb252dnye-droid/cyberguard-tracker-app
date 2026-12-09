---
name: figma-to-ionic-screen
description: Convert a Figma screen or design spec from DESIGN.md into an Ionic 8 + Angular 18 Standalone screen while strictly adhering to Ionic components, Ionicons addIcons registration, --cg-* Light/Dark tokens, and edge-case handling.
---

# Skill: Figma to Ionic Screen (`figma-to-ionic-screen`)

Use this workflow whenever implementing a screen or UI component from the **CyberGuard Tracker** Figma file (`FgM38sqf0Uwl0vYhtySdK0`) into `cyberguard-tracker-app`.

---

## Step 1. Read Design & Architecture Docs First
Before writing code, read:
1. `AGENTS.md` — Angular 18 Standalone rules, `src/app/pages/` layout, `// MOCK DATA` policy.
2. `DESIGN.md` — Light (`:root`) & Dark (`body.cg-dark-theme`) CSS variables, 8 `Inter` Text Styles, spacing (`4/8px`), radii, shadows, and Figma node IDs.
3. Existing shared modules: `src/app/shared/bottom-nav/bottom-nav.component.ts` and `src/app/services/cyber-audit.service.ts`.

---

## Step 2. Figma MCP Availability & Honest Fallback
Check whether Figma MCP (`get_design_context`, `get_screenshot`, `use_figma`) is accessible and authenticated before fetching remote Figma data:
- **If connected with access:** Read the target frame (`HiFi_01..HiFi_05`) via `get_design_context` / `use_figma` and verify token bindings (`spacing/*`, `radius/*`, `color/*`, `dark/*`, `typography/*`).
- **If rate-limited or disconnected:** **Do NOT** invent node IDs or fake Figma metrics. Explicitly fall back to verified specifications already recorded in `DESIGN.md`, `src/theme/variables.scss`, and existing screenshots under `docs/screenshots/`, noting the offline fallback clearly in `docs/first-screens.md`.

---

## Step 3. Reuse Shared Shell & Ionic-First Component Mapping
Keep the existing `Angular 18 Standalone` + `Ionic 8` architecture intact (`loadComponent` in `src/app/app.routes.ts`). Map every Figma UI Kit component strictly to native Ionic primitives:

| Figma Component (`02_UI_Kit_and_Design_System`) | Required Ionic / Angular Implementation |
|---|---|
| `Top_App_Bar` (`HiFi_02..05`) | `<ion-header><ion-toolbar class="cg-app-toolbar">` with `ion-buttons` + `ion-back-button` / icon action |
| Scrollable screen canvas | `<ion-content>` wrapping centered `.cg-shell` (`max-width: 440px`) |
| `AppButton` (`Primary`, `Outline`, `Danger`) | `<ion-button expand="block" shape="round">` + `[fill]="'outline'"` or `[color]="'danger'"` (min height `>= 44px`) |
| `InputField` (`Default`, `Focused`, `Error`) | `.cg-input-row` container with `<ion-icon>`, label, and `<ion-input>` + `.cg-input-error` class on failure |
| `StatusBadge` (`Success`, `Warning`, `Danger`, `Info`) | `<ion-badge>` pill styled exclusively with `--cg-surface-*` and `--ion-color-*` tokens |
| `FilterChip` (`Active`, `Default`) | `<ion-chip>` interactive toggle strip |
| `ToggleSwitch` (`Off`, `On`) | `<ion-toggle>` bound to Signals state in `CyberAuditService` |
| `SecurityCheckCard` | `<ion-card class="cg-check-card">` containing semantic `.icon-tile`, title/subtitle stack, and `<ion-badge>` |
| Remediation steps | `<ion-checkbox>` inside bordered item rows |
| `BottomNavBar` (`Home`, `Audit`, `Profile`, `2FA`) | Shared `<app-bottom-nav [activeTab]="...">` using `<ion-footer>` + `<ion-tab-bar>` + 4× `<ion-tab-button>` |

---

## Step 4. Token & Dual-Theme Parity Rules (`Theme_Light` / `body.cg-dark-theme`)
1. Reference ONLY CSS custom properties from `src/theme/variables.scss` (`--cg-*`, `--ion-*`) inside `*.page.scss` and `*.component.scss`. Never write literal `#RRGGBB` or `rgba(...)` in page stylesheets.
2. Register every `<ion-icon name="...">` (and dynamic `[name]` string) inside `addIcons(...)` in `src/app/app.component.ts`.
3. Ensure every screen maintains `>= 4.5:1` readable text contrast in both `:root` and `body.cg-dark-theme`.

---

## Step 5. Non-Success, Empty & Boundary States
Every screen must handle edge states intentionally instead of happy-path-only screens:
- **Validation error:** inline field error styling + clear guidance text.
- **Empty list state:** explicit friendly state and quick filter-reset action (`Увага (0)`).
- **Unknown route ID:** defensive fallback banner and safe back navigation.
- **Mock fixtures:** annotate simulated cybersecurity checks with `// MOCK DATA`.

---

## Step 6. Verify Before Reporting Completion
1. Run `npx tsc --noEmit` and `npm run build` (must exit cleanly with zero errors).
2. Run `.agents/skills/ionic-code-review/SKILL.md` checks across touched templates, SCSS, and TypeScript files.
3. Inspect mobile (`393x852`) browser renders in Light & Dark modes and update `docs/first-screens.md` when adding screens.
