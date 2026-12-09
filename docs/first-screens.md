# First Screens Implementation Report — CyberGuard Tracker (Lab 4)

- **Student:** Драган Нікіта Євгенійович (`КБ-25-2(1)`, Варіант №9)
- **Repository:** https://github.com/kb252dnye-droid/cyberguard-tracker-app
- **Figma File:** https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker

## Implemented Routes & Screen Alignment
1. **Login / 2FA (`/login`)** ↔ `HiFi_01_Auth_Login` (`4:162`)
   - Blue shield header badge, corporate email input, master password input (`>= 6 chars` validation with `.cg-input-error` + inline error banner), 6-digit TOTP input, Passkey/FIDO2 demo flow, link to student profile, and TLS 1.3 security notice.
2. **Security Dashboard Light & Dark (`/dashboard`)** ↔ `HiFi_02_Dashboard` (`4:209`) & `HiFi_05_Dashboard_Dark` (`4:468`)
   - Blue app toolbar with runtime `Dark / Light` theme pill (`body.cg-dark-theme`, stored in `'cg_theme_mode_v1'`).
   - Integrity hero score starting at `94 / 100` (`Потрібна дія`), raising dynamically to `100 / 100` (`Захищено`) upon resolving the CVSS 5.4 incident.
   - `FilterChip` group (`Усі (4)`, `Увага (1/0)`, `Готово (3/4)`) with dedicated `Empty State` (`Активних загроз немає` + `Показати всі перевірки`).
   - 4 `// MOCK DATA` checks: `2fa-workspace`, `ssh-rotation`, `dac-audit`, `av-status`.
   - Adaptive CTA switching from `Перейти до аудиту CVSS 5.4` to `Переглянути журнал аудиту (SAFE)`.
3. **Audit Details (`/audit-details/:id`)** ↔ `HiFi_03_Audit_Details` (`4:309`)
   - Reactive `paramMap` (`toSignal`) binding; warning/safe status banner, 4 interactive remediation step checkboxes, cryptographic metadata (`SHA256`, `Ed25519 + KDF Bcrypt`), automatic reminder `ion-toggle`, rotation CTA, and explicit unknown-ID fallback state.
4. **Student Profile & 2FA (`/student-card`, `/settings-2fa`)** ↔ `HiFi_04_Profile_and_2FA` (`4:382`)
   - Shared screen using route metadata `activeTab: 'profile' | '2fa'` on `app-bottom-nav`.
   - Avatar `ДН`, protection badge, toggleable demo ID (`ZTU-KB252-VAR09`), hardware 2FA status rows, settings toggles (`Автоблокування`, `Сповіщення входу`, `Темна тема`), 7-day weekly bar chart (`Пн–Нд`), and red logout CTA returning to `/login`.

## Figma MCP Verification
- Full 4-page design system (`01_Low_Fi_Wireframes`, `02_UI_Kit_and_Design_System`, `03_High_Fidelity`, `04_UI_References`) authored and visually verified via `use_figma`, `upload_assets`, and `get_screenshot` under Nikita's verified Figma Student account.
- All `73` Figma Variables (`Primitives`, `Theme_Light`, `Theme_Dark`) and `5` Inter Text Styles match `src/theme/variables.scss` and `src/global.scss` directly.

## Captured Browser Evidence (`393x852`, 0 Console Errors)
- `docs/screenshots/app_01_login.png` — Login Light default
- `docs/screenshots/app_01_login_error.png` — Validation error state (`< 6` chars)
- `docs/screenshots/app_02_dashboard_light.png` — Dashboard Light (`94 / 100`)
- `docs/screenshots/app_03_dashboard_dark.png` — Dashboard Dark (`body.cg-dark-theme`)
- `docs/screenshots/app_04_audit_details.png` — Audit Details CVSS 5.4 warning + 4 steps
- `docs/screenshots/app_04b_audit_resolved.png` — Audit Details confirmed SAFE state
- `docs/screenshots/app_05_dashboard_empty_state.png` — Dashboard `100 / 100` & `Увага (0)` Empty State
- `docs/screenshots/app_06_profile_2fa.png` — Student Profile, 2FA toggles & weekly chart (`Пн–Нд`)
