import { Injectable, computed, effect, signal } from '@angular/core';

export type AuditBadgeColor = 'warning' | 'success' | 'danger';
export type ThemeMode = 'light' | 'dark';

export interface RemediationStep {
  id: number;
  label: string;
  done: boolean;
}

export interface AuditTaskItem {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  badgeColor: AuditBadgeColor;
  statusText: string;
  riskLabel: string;
  description: string;
  keyIdentifier: string;
  policyLabel: string;
  completed: boolean;
  reminderEnabled: boolean;
  steps: RemediationStep[];
}

export interface WeeklyBarPoint {
  day: string;
  score: number;
  isCurrent?: boolean;
}

export interface Security2FASettings {
  autoLockEnabled: boolean;
  loginAlertsEnabled: boolean;
  cloudLogsEnabled: boolean;
}

const THEME_STORAGE_KEY = 'cg_theme_mode_v1';

/**
 * MOCK DATA SERVICE (ЛР №4):
 * Локальні тестові дані (// MOCK DATA) зберігаються у клієнтському сервісі
 * через Angular Signals без зовнішнього бекенду.
 */
// MOCK DATA
const INITIAL_MOCK_TASKS: AuditTaskItem[] = [
  {
    id: '2fa-workspace',
    title: '2FA Google Workspace',
    subtitle: 'TOTP + FIDO2 активовано',
    icon: 'shield-checkmark-outline',
    badgeColor: 'success',
    statusText: 'ОК',
    riskLabel: 'НИЗЬКИЙ РИЗИК • ЗАХИЩЕНО',
    description:
      'Для корпоративного облікового запису kb252_dnye@student.ztu.edu.ua увімкнено двофакторну перевірку входу TOTP та резервні коди офлайн.',
    keyIdentifier: 'TOTP RFC-6238 (SHA-1 / 30s)',
    policyLabel: '2FA + апаратний ключ FIDO2',
    completed: true,
    reminderEnabled: true,
    steps: [
      { id: 1, label: 'Перевірити прив’язку застосунку Authenticator', done: true },
      { id: 2, label: 'Зберегти 8 резервних одноразових кодів офлайн', done: true },
      { id: 3, label: 'Активувати апаратний Passkey для входу', done: true },
      { id: 4, label: 'Підтвердити цілісність облікового запису ZTU', done: true },
    ],
  },
  {
    id: 'ssh-rotation',
    title: 'Ротація ключів Win10 / GitHub',
    subtitle: 'Ризик CVSS 5.4 — Натисніть',
    icon: 'key-outline',
    badgeColor: 'warning',
    statusText: 'Увага',
    riskLabel: 'Середній ризик: CVSS 5.4',
    description:
      'Сесійний ключ Ed25519 для вузла Win10_KB25_2 не оновлювався понад 30 днів. Рекомендовано перегенерувати пару ключів із парольною фразою.',
    keyIdentifier: 'SHA256:9f8b...4c29 (Варіант 9)',
    policyLabel: 'Ed25519 + KDF Bcrypt (64 rounds)',
    completed: false,
    reminderEnabled: true,
    steps: [
      { id: 1, label: 'Відкликати застарілий токен вузла Win10_KB25_2', done: true },
      { id: 2, label: 'Згенерувати нову пару 256-біт ключів у Vault', done: false },
      { id: 3, label: 'Перевірити журнал прав доступу DAC (ЛР №6)', done: false },
      { id: 4, label: 'Зафіксувати ротацію та оновити індекс безпеки', done: false },
    ],
  },
  {
    id: 'dac-audit',
    title: 'Аудит прав доступу DAC',
    subtitle: 'Без ескалацій (ЛР №6)',
    icon: 'lock-closed-outline',
    badgeColor: 'success',
    statusText: 'ОК',
    riskLabel: 'НИЗЬКИЙ РИЗИК • ЗАХИЩЕНО',
    description:
      'Матриця дискреційного розмежування доступу (DAC) відповідає моделі Харрісона–Руззо–Ульмана без несанкціонованих делегувань.',
    keyIdentifier: 'ACL / NTFS Audit (КБ-25-2)',
    policyLabel: 'Мінімально необхідні права доступу',
    completed: true,
    reminderEnabled: false,
    steps: [
      { id: 1, label: 'Перевірити права власників каталогів', done: true },
      { id: 2, label: 'Виключити право запису для неавторизованих груп', done: true },
      { id: 3, label: 'Експортувати контрольний лог ACL', done: true },
      { id: 4, label: 'Позначити перевірку у звіті', done: true },
    ],
  },
  {
    id: 'av-status',
    title: 'Антивірусний статус ВМ',
    subtitle: 'Загроз не виявлено',
    icon: 'hardware-chip-outline',
    badgeColor: 'success',
    statusText: 'ОК',
    riskLabel: 'НИЗЬКИЙ РИЗИК • ЗАХИЩЕНО',
    description:
      'Бази сигнатур та ізольований захист віртуальних машин Ubuntu_KB-25-2_9 і Win_KB-25-2_9 оновлено до актуального стану.',
    keyIdentifier: 'TPM 2.0 + AES-256-XTS',
    policyLabel: 'Щоденне оновлення сигнатур і шифрування',
    completed: true,
    reminderEnabled: true,
    steps: [
      { id: 1, label: 'Оновити антивірусні бази', done: true },
      { id: 2, label: 'Перевірити шифрування системного диска', done: true },
      { id: 3, label: 'Підтвердити активність брандмауера', done: true },
      { id: 4, label: 'Зберегти звіт моніторингу', done: true },
    ],
  },
];

// MOCK DATA
const INITIAL_WEEKLY_ACTIVITY: WeeklyBarPoint[] = [
  { day: 'Пн', score: 62 },
  { day: 'Вт', score: 70 },
  { day: 'Ср', score: 74 },
  { day: 'Чт', score: 68 },
  { day: 'Пт', score: 84 },
  { day: 'Сб', score: 88 },
  { day: 'Нд', score: 94, isCurrent: true },
];

@Injectable({
  providedIn: 'root',
})
export class CyberAuditService {
  readonly activeEmail = signal<string>('kb252_dnye@student.ztu.edu.ua');
  readonly theme = signal<ThemeMode>(this.readStoredTheme());
  readonly tasks = signal<AuditTaskItem[]>(
    INITIAL_MOCK_TASKS.map((t) => ({ ...t, steps: t.steps.map((s) => ({ ...s })) }))
  );
  readonly weeklyActivity = signal<WeeklyBarPoint[]>(INITIAL_WEEKLY_ACTIVITY);
  readonly twoFaSettings = signal<Security2FASettings>({
    autoLockEnabled: true,
    loginAlertsEnabled: true,
    cloudLogsEnabled: false,
  });

  readonly isDarkTheme = computed(() => this.theme() === 'dark');
  readonly completedCount = computed(
    () => this.tasks().filter((t) => t.completed).length
  );
  readonly warningCount = computed(
    () => this.tasks().filter((t) => !t.completed).length
  );
  readonly securityScore = computed(() => {
    const total = this.tasks().length;
    if (total === 0) return 100;
    const done = this.completedCount();
    return Math.round(76 + (done / total) * 24);
  });

  constructor() {
    effect(() => {
      const dark = this.theme() === 'dark';
      if (typeof document !== 'undefined') {
        document.documentElement.classList.toggle('cg-dark-theme', dark);
        document.body.classList.toggle('cg-dark-theme', dark);
      }
      try {
        localStorage.setItem(THEME_STORAGE_KEY, this.theme());
      } catch {
        // Ignore storage restrictions
      }
    });
  }

  private readStoredTheme(): ThemeMode {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Ignore storage restrictions
    }
    return 'light';
  }

  toggleTheme(): void {
    this.theme.update((curr) => (curr === 'light' ? 'dark' : 'light'));
  }

  setDarkTheme(enabled: boolean): void {
    this.theme.set(enabled ? 'dark' : 'light');
  }

  getTaskById(id: string | null): AuditTaskItem | undefined {
    if (!id) return undefined;
    return this.tasks().find((t) => t.id === id);
  }

  toggleTaskCompletion(id: string): void {
    this.tasks.update((items) =>
      items.map((item) => {
        if (item.id !== id) return item;
        const nextCompleted = !item.completed;
        return {
          ...item,
          completed: nextCompleted,
          badgeColor: nextCompleted ? 'success' : 'warning',
          statusText: nextCompleted ? 'ОК' : 'Увага',
          riskLabel: nextCompleted
            ? 'Виправлено • Захищено'
            : 'Середній ризик: CVSS 5.4',
          steps: item.steps.map((s) => ({ ...s, done: nextCompleted })),
        };
      })
    );
  }

  toggleRemediationStep(taskId: string, stepId: number): void {
    this.tasks.update((items) =>
      items.map((item) =>
        item.id !== taskId
          ? item
          : {
              ...item,
              steps: item.steps.map((s) =>
                s.id === stepId ? { ...s, done: !s.done } : s
              ),
            }
      )
    );
  }

  resolveIncident(id: string): void {
    this.tasks.update((items) =>
      items.map((item) =>
        item.id === id
          ? {
              ...item,
              completed: true,
              badgeColor: 'success',
              statusText: 'ОК',
              riskLabel: 'Інцидент закрито • Захищено',
              steps: item.steps.map((s) => ({ ...s, done: true })),
            }
          : item
      )
    );
  }

  toggleReminder(id: string, enabled: boolean): void {
    this.tasks.update((items) =>
      items.map((item) =>
        item.id === id ? { ...item, reminderEnabled: enabled } : item
      )
    );
  }

  updateTwoFaSetting(key: keyof Security2FASettings, value: boolean): void {
    this.twoFaSettings.update((prev) => ({ ...prev, [key]: value }));
  }

  resetDemoState(): void {
    this.tasks.set(
      INITIAL_MOCK_TASKS.map((t) => ({ ...t, steps: t.steps.map((s) => ({ ...s })) }))
    );
  }
}
