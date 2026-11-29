# CyberGuard Tracker (`cyberguard-tracker-app`)

Наскрізний проєкт з дисципліни **«Розробка мобільних застосунків»** (Державний університет «Житомирська політехніка»).
Виконав: **Драган Нікіта Євгенійович**, група **КБ-25-2(1)**, підгрупа 1, варіант №9.

## Стек та архітектура
- **Фреймворк:** Ionic Framework 8 (`@ionic/angular` 8.3) + Angular 18 (Standalone Components)
- **Мова:** TypeScript 5.5 (`strict: true`)
- **Стилізація:** SCSS + CSS Custom Properties (`src/theme/variables.scss`, `src/global.scss`)
- **Стан:** локальний реактивний сервіс на Angular Signals (`src/app/services/cyber-audit.service.ts`) без зовнішнього бекенду (test/mock дані)

## Структура сторінок (ЛР №1–4 в одному проєкті)
- `/login` (`src/app/pages/login/login.page.ts`) — авторизація з валідацією полів та TOTP 2FA (ЛР №4, екран 1)
- `/dashboard` (`src/app/pages/dashboard/dashboard.page.ts`) — інтегральний індекс захисту, фільтри стану (включно з empty state) та чек-лист кібергігієни (ЛР №4, екран 2)
- `/audit-details/:id` (`src/app/pages/audit-details/audit-details.page.ts`) — деталі інциденту, перемикач нагадування та закриття інциденту з перерахунком індексу (ЛР №4, екран 3)
- `/student-card` (`src/app/pages/student-card/student-card.page.ts`) — цифрова візитівка студента (ЛР №1)

## Контекст для AI-агента та дизайн-макети
- [AGENTS.md](./AGENTS.md) — правила роботи агента, структура проєкту та команди перевірки
- [DESIGN.md](./DESIGN.md) — дизайн-токени, типографіка, сітка `8px` та посилання на Figma
- [docs/first-screens.md](./docs/first-screens.md) — постановка першого сценарію (ЛР №4), межі, критерії приймання та відповідність фреймам
- [.agents/skills/figma-to-ionic-screen/SKILL.md](./.agents/skills/figma-to-ionic-screen/SKILL.md) — повторювана навичка верстки екранів Ionic
- **Figma Design File:** https://www.figma.com/design/3AUGqyRZyqYYLHRDybE7gc

## Запуск і перевірка проєкту
```bash
npm install
npm run build
npm start
```
У режимі розробки застосунок відкривається на `http://localhost:4200/` (або `ionic serve --port 8100`).

### Тестові дані для перевірки сценарію входу (`/login`)
- **Email:** `kb252_dnye@student.ztu.edu.ua`
- **Майстер-пароль:** будь-який від 6 символів (попередньо підставлено `kb252_pass9`)
- **Код 2FA (TOTP):** 6 цифр (попередньо підставлено `482910`; за меншої кількості цифр або короткого пароля відображається стан помилки `error`)
