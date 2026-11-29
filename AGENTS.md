# AGENTS.md — Конфігурація AI-агента для проєкту CyberGuard Tracker

## 1. Обов’язковий порядок роботи (Workflow)
1. **Спочатку прочитай контекст:** перед будь-якими діями відкрий [README.md](./README.md), [AGENTS.md](./AGENTS.md), [DESIGN.md](./DESIGN.md) та [docs/first-screens.md](./docs/first-screens.md).
2. **Не змінюй код до погодження плану:** у межах ЛР №4 спершу підготуй короткий підсумок структури проєкту, таблицю «екран Figma → компонент/маршрут», перелік відкритих питань і мінімальний план змін. Зміни внось лише після підтвердження.
3. **Ніяких сторонніх рефакторингів:** не переписуй стек, не додавай сторонні UI-бібліотеки (Tailwind, Material UI тощо) без окремого рішення розробника і не редагуй файли поза погодженим сценарієм.
4. **Не вигадуй API та не видавай mock-дані за реальні:** усі локальні тестові дані мають бути явно позначені в коді (наприклад, у `src/app/services/cyber-audit.service.ts`).

## 2. Технологічний стек та файлова структура
- **Фреймворк:** Ionic Framework 8 + Angular 18 (Standalone Components).
- **Мова:** TypeScript 5.5 (`strict: true`).
- **Стилізація:** SCSS + CSS Custom Properties у `src/theme/variables.scss` та `src/global.scss`.
- **Ключові шляхи проєкту:**
  - `src/app/app.routes.ts` — маршрути застосунку (`/login`, `/dashboard`, `/audit-details/:id`, `/student-card`).
  - `src/app/pages/<page-name>/` — Standalone-компоненти сторінок (`.page.ts`, `.page.html`, `.page.scss`).
  - `src/app/services/cyber-audit.service.ts` — реактивний сервіс стану на базі Angular Signals (`signal()`, `computed()`).
  - `.agents/skills/figma-to-ionic-screen/SKILL.md` — покрокова навичка верстки екранів із макетів Figma.

## 3. Правила генерації UI-коду
- Використовувати семантичні компоненти Ionic (`<ion-header>`, `<ion-toolbar>`, `<ion-title>`, `<ion-content>`, `<ion-card>`, `<ion-list>`, `<ion-item>`, `<ion-input>`, `<ion-badge>`, `<ion-chip>`, `<ion-button>`, `<ion-back-button>`).
- Заборонено жорстко кодувати магічні HEX-кольори всередині стилів сторінок — використовувати лише змінні з `src/theme/variables.scss` (`var(--ion-color-primary)`, `var(--cg-surface-card)`, `var(--cg-space-*)`, `var(--cg-radius-*)`).
- Мінімальна висота інтерактивних кнопок і полів — не менше `48px`.
- Нові іконки Ionicons обов’язково реєструвати через `addIcons(...)` у `src/app/app.component.ts`.

## 4. Команди перевірки саме цього проєкту
- Збірка проєкту (перевірка TypeScript, шаблонів і бандлу): `npm run build`
- Локальний запуск для візуальної та поведінкової перевірки: `npm start` (`http://localhost:4200/`)
