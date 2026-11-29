# DESIGN.md — Дизайн-система та UI Kit проєкту CyberGuard Tracker

## 1. Посилання на Figma Design File та вибрані фрейми
- **Головний файл Figma:** https://www.figma.com/design/3AUGqyRZyqYYLHRDybE7gc
- **Low-Fidelity Wireframes (ЛР №2):** https://www.figma.com/design/3AUGqyRZyqYYLHRDybE7gc?node-id=0-1
- **UI Kit & Design System (ЛР №3):** https://www.figma.com/design/3AUGqyRZyqYYLHRDybE7gc?node-id=2-4
- **High-Fidelity екрани (ЛР №3–4 — `Login`, `Dashboard`, `Audit Details`):** https://www.figma.com/design/3AUGqyRZyqYYLHRDybE7gc?node-id=2-5

## 2. Кольорова палітра (підтверджено у `src/theme/variables.scss`)

| Роль у системі | CSS Custom Property | Light Theme | Dark Theme (`prefers-color-scheme`) | Призначення |
| :--- | :--- | :--- | :--- | :--- |
| Primary Brand | `--ion-color-primary` | `#2563eb` | `#3b82f6` | Основні кнопки (CTA), фокус, градієнт картки індексу |
| Secondary Accent | `--ion-color-secondary` | `#0ea5e9` | `#38bdf8` | Другорядні кнопки `outline`, іконки |
| Success | `--ion-color-success` | `#10b981` | `#34d399` | Статус `SAFE`, високий рівень захисту |
| Warning | `--ion-color-warning` | `#f59e0b` | `#fbbf24` | Попередження (`WARN`, середній ризик CVSS) |
| Danger | `--ion-color-danger` | `#ef4444` | `#f87171` | Стан помилки форми входу (`error`) |
| Page Background | `--ion-background-color` | `#f8fafc` | `#0f172a` | Фон сторінок `<ion-content>` |
| Card Surface | `--cg-surface-card` | `#ffffff` | `#1e293b` | Поверхня `<ion-card>` |
| Primary Text | `--ion-text-color` | `#0f172a` | `#f8fafc` | Заголовки та основний текст |
| Secondary Text | `--cg-text-secondary` | `#475569` | `#94a3b8` | Допоміжні підписи та описи |
| Subtle Border | `--cg-border-subtle` | `#e2e8f0` | `#334155` | Контури карток і полів вводу |

## 3. Типографіка (перевірено у `src/global.scss`)
- **Основний стек шрифтів:** `Inter, -apple-system, BlinkMacSystemFont, Roboto, sans-serif` (`--ion-font-family`).
- **Моноширинний шрифт для ідентифікаторів:** `JetBrains Mono, Consolas, monospace` (клас `.mono-note`).
- `.cg-h1`: `24px / 32px`, `font-weight: 700`
- `.cg-h2`: `20px / 28px`, `font-weight: 600`
- `.cg-h3`: `16px / 24px`, `font-weight: 600`
- `.cg-body`: `14px / 20px`, `font-weight: 400`
- `.cg-caption`: `12px / 16px`, `font-weight: 500`

## 4. Модульна сітка (8px) та радіуси
- Відступи у `src/theme/variables.scss`: `--cg-space-xs: 4px`, `--cg-space-sm: 8px`, `--cg-space-md: 16px`, `--cg-space-lg: 24px`, `--cg-space-xl: 32px`.
- Радіуси заокруглення: `--cg-radius-sm: 8px`, `--cg-radius-md: 12px`, `--cg-radius-lg: 16px`.

## 5. Компоненти та стани у коді
- **`ion-button`:** мінімальна висота `48px`, `border-radius: var(--cg-radius-md)`. Підтримані стани: `Default`, `Disabled` (на кнопці закритого інциденту на `AuditDetailsPage`).
- **Контейнер поля `.cg-input-item`:** мінімальна висота `52px`. Стани: `Default` (`--cg-border-subtle`), `Focused` (`--ion-color-primary`), `Error` (`.cg-input-error` з `--ion-color-danger`).
- **Картки перевірок `.task-card`:** відображають статус-бейдж `WARN` / `SAFE`, чекбокс виконання та перехід на `/audit-details/:id`.
- **Порожній стан (`.empty-state-card`):** відображається на `DashboardPage`, коли фільтр «Потребують уваги» не містить жодного відкритого інциденту.
