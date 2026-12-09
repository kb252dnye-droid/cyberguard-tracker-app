# First Screens Implementation Report — CyberGuard Tracker (Lab 4)

- **Student:** Драган Нікіта Євгенійович (`КБ-25-2(1)`, Варіант №9)
- **GitHub Repository:** https://github.com/kb252dnye-droid/cyberguard-tracker-app
- **Figma Design File:** https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker

---

## 1. Screen-to-Figma Frame Alignment Table

| App Route | Page / Shared Component | Figma Node (`03_High_Fidelity`) | Theme Support | Evidence Screenshots |
|---|---|---|---|---|
| `/login` | `LoginPage` (`src/app/pages/login/`) | [`HiFi_01_Auth_Login` (`4:162`)](https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=4-162&m=dev) | Light / Dark via service | `docs/screenshots/figma_01_login.png`, `app_01_login.png`, `app_01_login_error.png` |
| `/dashboard` | `DashboardPage` (`src/app/pages/dashboard/`) | [`HiFi_02_Dashboard` (`4:209`)](https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=4-209&m=dev) | Light (`:root`) | `docs/screenshots/figma_02_dashboard_light.png`, `app_02_dashboard_light.png` |
| `/dashboard` | `DashboardPage` (`src/app/pages/dashboard/`) | [`HiFi_05_Dashboard_Dark` (`4:468`)](https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=4-468&m=dev) | Dark (`body.cg-dark-theme`) | `docs/screenshots/figma_05_dashboard_dark.png`, `app_03_dashboard_dark.png`, `app_05_dashboard_empty_state.png` |
| `/audit-details/:id` | `AuditDetailsPage` (`src/app/pages/audit-details/`) | [`HiFi_03_Audit_Details` (`4:309`)](https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=4-309&m=dev) | Light / Dark | `docs/screenshots/figma_03_audit_details.png`, `app_04_audit_details.png`, `app_04b_audit_resolved.png` |
| `/student-card`, `/settings-2fa` | `StudentCardPage` + `BottomNavComponent` | [`HiFi_04_Profile_and_2FA` (`4:382`)](https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=4-382&m=dev) | Light / Dark | `docs/screenshots/figma_04_profile_2fa.png`, `app_06_profile_2fa.png` |

---

## 2. Implemented User Flows & Navigation
1. **Authentication Flow (`/login` -> `/dashboard`):**
   - Pre-filled student identifier (`kb252_dnye@student.ztu.edu.ua`) + master password validation (`>= 6` chars) + 6-digit TOTP field.
   - Submitting `< 6` chars triggers inline error alert + `.cg-input-error` highlight (`app_01_login_error.png`).
   - Successful login or `Увійти через Passkey / FIDO2` navigates cleanly into `/dashboard`.
2. **Dashboard Triage & Runtime Theme Toggle (`/dashboard`):**
   - Top bar pill (`Dark` / `Light`) toggles `body.cg-dark-theme` instantaneously and persists preference in `localStorage` under `'cg_theme_mode_v1'`.
   - Security index hero card starts at `94 / 100` (`Потрібна дія`) and recalculates automatically to `100 / 100` (`Захищено`) after audit remediation.
3. **Audit Remediation Flow (`/audit-details/:id`):**
   - Opens from the warning check card (`Ротація ключів Win10`) or primary CTA; uses reactive `toSignal(route.paramMap)`.
   - Provides 4 interactive remediation checkboxes (`1..4`), cryptographic digest metadata (`SHA256`, `Ed25519 + KDF Bcrypt`), automatic reminder `ion-toggle`, and `Виконати ротацію ключів` action that resolves the risk cleanly.
4. **Student Profile, 2FA Settings & Logout (`/student-card`, `/settings-2fa`):**
   - Shares `StudentCardPage` differentiated cleanly by route `data: { activeTab: 'profile' | '2fa' }`.
   - Shows initials avatar `ДН`, protection badge, toggleable QR / Demo ID (`ZTU-KB252-VAR09`), hardware key status rows, interactive security toggles (including Dark Mode sync), weekly `Пн–Нд` bar chart, and red logout CTA returning to `/login`.

---

## 3. Out of Scope & Offline Data Policy (`// MOCK DATA`)
- **In Scope:** Full responsive client navigation, state management via Angular Signals (`CyberAuditService`), runtime Light/Dark theme engine, form validation, list filtering with empty state, and step-by-step remediation toggle state.
- **Explicit Mock Telemetry (`// MOCK DATA`):** TOTP validation, FIDO2/Passkey verification, CVSS 5.4 node key metadata (`Win10_KB25_2`), and 7-day audit telemetry are simulated locally in `src/app/services/cyber-audit.service.ts` with explicit `// MOCK DATA` comments (no backend authentication or enterprise telemetry requests).

---

## 4. Non-Success, Empty & Edge States
- **Inline Validation Error (`/login`):** Submitting an empty email or password shorter than `6` characters prevents navigation, highlights the password row in `--ion-color-danger`, and renders clear corrective feedback (`app_01_login_error.png`).
- **Filtered Empty State (`/dashboard`):** After completing the CVSS 5.4 key rotation and selecting `Увага (0)`, the dashboard renders a clean empty-state card (`Активних загроз немає`) with a one-tap reset CTA (`Показати всі перевірки`) (`app_05_dashboard_empty_state.png`).
- **Invalid Route Parameter (`/audit-details/:id`):** Supplying a non-existent audit ID displays a defensive fallback notice and safe return button to `/dashboard`.

---

## 5. Acceptance Criteria & Automated Verification Checklist
- [x] **Figma MCP Construction & Token Discipline:** Full 4-page file (`FgM38sqf0Uwl0vYhtySdK0`) verified via `use_figma`: `73` Local Variables, `8` `Inter` Text Styles, `45` Standalone UI Kit Component objects (`11` icons + `34` interactive/card/navigation objects), `109/109` bound Page 3 texts, `106` Component Instances across `03_High_Fidelity`, `0` frames missing Auto Layout across all 4 pages, and `25` Prototype navigation reactions.
- [x] **Code Compliance (`audit_app.py`):** `0` hardcoded HEX/RGBA values in `src/app/**/*.{scss,html}`, `0` raw HTML form/button elements, `100%` of used Ionicons registered in `addIcons(...)`.
- [x] **Typecheck & Production Build:** `npx tsc --noEmit` and `npm run build` exit with code `0`.
- [x] **Mobile Visual Parity (`393x852`):** Side-by-side comparison collage `docs/screenshots/fig4_figma_vs_browser.png` and 8 individual Chrome screenshots verified with zero `SEVERE` console errors.
