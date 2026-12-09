# CyberGuard Tracker — Ionic 8 / Angular 18 Mobile App

Мобільний клієнт моніторингу кібергігієни та 2FA-автентифікації студента (`КБ-25-2(1)`, Варіант №9, Житомирська політехніка).

- **GitHub:** https://github.com/kb252dnye-droid/cyberguard-tracker-app
- **Figma Design:** https://www.figma.com/design/FgM38sqf0Uwl0vYhtySdK0/CyberGuard-Tracker

## Екрани та маршрути
- `/login` — авторизація 2FA (корпоративний Email, майстер-пароль із валідацією, TOTP, Passkey demo).
- `/dashboard` — індекс кіберзахищеності (`94/100` → `100/100`), перемикач Light/Dark теми (`Theme_Switch_Pill`), фільтр-чипи з Empty State, 4 `// MOCK DATA` перевірки.
- `/audit-details/:id` — деталі аудиту CVSS 5.4, чекліст із 4 кроків усунення, перемикач нагадувань та підтвердження ротації ключів.
- `/student-card` та `/settings-2fa` — картка профілю студента, QR-ідентифікатор, налаштування 2FA, перемикач темної теми та тижневий графік (`Пн–Нд`).

## Встановлення та запуск
```bash
npm install
npx tsc --noEmit
npm run build
npm start
```

## Документація та скіли проєкту
- [AGENTS.md](./AGENTS.md) — правила архітектури, маршрути та дизайн-обмеження.
- [DESIGN.md](./DESIGN.md) — Figma-вузли, Light/Dark токени, сітка відступів і типографіка.
- [docs/first-screens.md](./docs/first-screens.md) — звіт відповідності ЛР №4 і скріншоти у `docs/screenshots/`.
- [.agents/skills/figma-to-ionic-screen/SKILL.md](./.agents/skills/figma-to-ionic-screen/SKILL.md) — інструкція перенесення макетів у Ionic/Angular.
- [.agents/skills/ionic-code-review/SKILL.md](./.agents/skills/ionic-code-review/SKILL.md) — чекліст аудиту коду та токенів.
