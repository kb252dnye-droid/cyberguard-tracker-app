# CyberGuard Tracker — Ionic 8 / Angular 18 Mobile App

> Мобільний клієнт моніторингу кібергігієни, управління 2FA/Passkey та контролю ризиків на базі Ionic 8 + Angular 18 Standalone (`КБ-25-2(1)`, Варіант №9, Житомирська політехніка).

- **GitHub Repository:** https://github.com/kb252dnye-droid/cyberguard-tracker-app
- **Figma Design File:** https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker
- **Figma Node Deep Links:**
  - `01_Low_Fi_Wireframes`: https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=0-1&m=dev
  - `02_UI_Kit_and_Design_System` (`2:2`): https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=2-2&m=dev
  - `03_High_Fidelity` (`1:284`): https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=1-284&m=dev (`HiFi_01` `4-162`, `HiFi_02` `4-209`, `HiFi_03` `4-309`, `HiFi_04` `4-382`, `HiFi_05` `4-468`)
  - `04_UI_References` (`1:285`): https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker?node-id=1-285&m=dev

---

## Visual Preview (Figma vs Browser `393x852`)

![Figma vs Browser Parity](docs/screenshots/fig4_figma_vs_browser.png)

---

## Tech Stack

| Layer | Technology | Notes |
|---|---|---|
| **UI Framework** | Ionic 8 (`@ionic/angular` `8.3.0`) | Standalone Ionic UI primitives (`IonHeader`, `IonToolbar`, `IonContent`, `IonFooter`, `IonCard`, `IonButton`, `IonInput`, `IonChip`, `IonCheckbox`, `IonToggle`, `IonTabBar`, `IonTabButton`) |
| **App Framework** | Angular `18.2.0` (`TypeScript ~5.5.2`) | Standalone Components (`loadComponent` lazy routes в `src/app/app.routes.ts`), Angular Signals (`signal`, `computed`), `toSignal(ActivatedRoute.paramMap)` |
| **Icons** | Ionicons `7.4.0` + Figma Lucide Kit `24×24` | Усі 24 Ionicons явно зареєстровані через `addIcons(...)` у `src/app/app.component.ts` |
| **Design Tokens** | CSS Custom Properties + Figma Variables | `73` Figma Variables (`Primitives`, `Theme_Light`, `Theme_Dark`) + `8` `Inter` Text Styles синхронізовані із `src/theme/variables.scss` та `src/global.scss` |
| **Native Bridge** | Capacitor `6.1.2` (`@capacitor/core`, `status-bar`) | Мобільна конфігурація `capacitor.config.ts` і вихідна збірка `www/` |

---

## App Screens & Routes

| Route | Component | Figma Frame (`03_High_Fidelity`) | Ключові можливості та стани |
|---|---|---|---|
| `/login` | `LoginPage` (`src/app/pages/login/`) | `HiFi_01_Auth_Login` (`4:162`) | 2FA-вхід (корпоративний Email, майстер-пароль із inline-валідацією `< 6` символів `.cg-input-error`, 6-значний TOTP, Passkey/FIDO2 demo, перехід до профілю, блок TLS 1.3). |
| `/dashboard` | `DashboardPage` (`src/app/pages/dashboard/`) | `HiFi_02_Dashboard` (`4:209`) & `HiFi_05_Dashboard_Dark` (`4:468`) | Індекс кіберзахищеності (`94/100` → `100/100`), перемикач Light/Dark (`body.cg-dark-theme`, `localStorage` `'cg_theme_mode_v1'`), 3 `FilterChip` із порожнім станом (`Увага (0)` → Empty State), 4 `// MOCK DATA` перевірки, адаптивна CTA-кнопка. |
| `/audit-details/:id` | `AuditDetailsPage` (`src/app/pages/audit-details/`) | `HiFi_03_Audit_Details` (`4:309`) | Реактивний `paramMap` (`toSignal`), картка ризику CVSS 5.4 / SAFE, 4 інтерактивні кроки усунення (`ion-checkbox`), криптографічні метадані (`SHA256`, `Ed25519 + KDF Bcrypt`), `ion-toggle` нагадувань, підтвердження ротації ключів та fallback для невідомого `:id`. |
| `/student-card`, `/settings-2fa` | `StudentCardPage` (`src/app/pages/student-card/`) | `HiFi_04_Profile_and_2FA` (`4:382`) | Спільний екран із route `data: { activeTab }` (`profile` / `2fa`): аватар `ДН`, статус захисту, QR/demo ID `ZTU-KB252-VAR09`, апаратні статуси 2FA, тумблери налаштувань включно з Dark Mode, 7-денний графік `Пн–Нд` та червона кнопка виходу на `/login`. |

---

## Design Tokens (`src/theme/variables.scss` ↔ Figma)

Усі інтерфейсні поверхні використовують семантичні змінні замість захардкоджених HEX-кольорів (`0` порушень за аудитом `src/app/**/*.{scss,html}`):

| Semantic Token | Theme_Light (`:root`) | Theme_Dark (`body.cg-dark-theme`) | Usage |
|---|---|---|---|
| `--ion-color-primary` | `#2563eb` | `#3b82f6` | Основні кнопки, активні чипи/таби, focus-рамка |
| `--ion-color-secondary` | `#0ea5e9` | `#38bdf8` | Допоміжний акцент UI Kit та інформаційних індикаторів |
| `--ion-color-success` | `#10b981` | `#34d399` | Індекс захисту, SAFE-бейджі, виконані перевірки |
| `--ion-color-warning` | `#f59e0b` | `#fbbf24` | Попередження `CVSS 5.4`, рамка уваги (`Увага`) |
| `--ion-color-danger` | `#ef4444` | `#f87171` | Критичні статуси, inline-помилки валідації, кнопка виходу |
| `--ion-background-color` | `#f8fafc` | `#0f172a` | Загальний фон сторінок застосунку |
| `--cg-surface-card` | `#ffffff` | `#1e293b` | Картки дашборду, аудиту, форми входу, `BottomNavBar` |
| `--cg-surface-muted` | `#eff6ff` | `#1e3a5f` | М'які підкладки активних іконок, табів і підказок |
| `--ion-text-color` / `--cg-text-secondary` | `#0f172a` / `#475569` | `#f8fafc` / `#94a3b8` | Основні заголовки та метадані (`>= 4.5:1` WCAG AA) |
| `--cg-border-subtle` | `#e2e8f0` | `#334155` | Тонкі межі карток, роздільники, неактивні поля |

Повна специфікація (`spacing` `4/8/12/16/24/32px`, `radius` `8/12/16/999px`, `Inter` `8` стилів, тіні та motion) — у [`DESIGN.md`](./DESIGN.md).

---

## Setup & Verification Commands

```bash
# 1. Встановлення залежностей
npm install

# 2. Перевірка типів TypeScript
npx tsc --noEmit

# 3. Продуктова збірка Angular + Ionic (вихід у www/)
npm run build

# 4. Локальний dev-сервер (http://localhost:4200 або ng serve)
npm start
```

---

## Project Documentation & AI Skills

- [AGENTS.md](./AGENTS.md) — правила стеку, карта файлів і скілів, суворі вимоги Ionic-first і перевірки перед комітом.
- [DESIGN.md](./DESIGN.md) — повна дизайн-система (`Figma <-> SCSS`, Light/Dark токени, типографіка, відступи, компоненти, анімації, Do/Don't).
- [docs/first-screens.md](./docs/first-screens.md) — технічний звіт впровадження екранів (ЛР №4), флоу користувача, edge-cases та верифікація `393x852`.
- [.agents/skills/figma-to-ionic-screen/SKILL.md](./.agents/skills/figma-to-ionic-screen/SKILL.md) — 6-кроковий workflow перетворення Figma-екранів на Angular 18 Standalone + Ionic 8.
- [.agents/skills/ionic-code-review/SKILL.md](./.agents/skills/ionic-code-review/SKILL.md) — структурований аудит коду (UI, архітектура, Light/Dark, валідація, збірка).
- [.agents/skills/impeccable/SKILL.md](./.agents/skills/impeccable/SKILL.md) — набір команд візуального шліфування та контрастного аудиту (`audit`, `critique`, `polish`, `harden`).
- [.agents/skills/find-skills/SKILL.md](./.agents/skills/find-skills/SKILL.md) — каталог сумісних агентних скілів (`skills-lock.json`).
