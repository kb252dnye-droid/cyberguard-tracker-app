import { Injectable, computed, signal } from '@angular/core';

export type AuditBadgeColor = 'warning' | 'success' | 'danger';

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
}

/**
 * MOCK DATA SERVICE (ЛР №4):
 * Дані зберігаються локально в пам'яті клієнта через Angular Signals
 * без підключення до реального серверного API.
 */
const INITIAL_MOCK_TASKS: AuditTaskItem[] = [
  {
    id: 'ssh-rotation',
    title: 'Ротація SSH-ключів GitHub',
    subtitle: 'Ключ Ed25519 (> 90 діб)',
    icon: 'key-outline',
    badgeColor: 'warning',
    statusText: 'WARN',
    riskLabel: 'СЕРЕДНІЙ РИЗИК • CVSS 5.4',
    description:
      'Виявлено ключ Ed25519 для робочої станції КБ-25-2, термін ротації якого перевищує 90 діб. Рекомендовано перегенерувати пару ключів із парольною фразою (passphrase) та оновити політику доступу GitHub.',
    keyIdentifier: 'SHA256:9f8b...4c29 (Варіант 9)',
    policyLabel: 'Ed25519 + KDF Bcrypt (64 rounds)',
    completed: false,
    reminderEnabled: true,
  },
  {
    id: '2fa-workspace',
    title: 'Двофакторна автентифікація',
    subtitle: 'Google Workspace / ZTU активна',
    icon: 'shield-checkmark-outline',
    badgeColor: 'success',
    statusText: 'SAFE',
    riskLabel: 'НИЗЬКИЙ РИЗИК • ЗАХИЩЕНО',
    description:
      'Для корпоративного облікового запису kb252_dnye@student.ztu.edu.ua увімкнено апаратну/TOTP двофакторну перевірку входу відповідно до політики кібергігієни.',
    keyIdentifier: 'TOTP RFC-6238 (SHA-1 / 30s)',
    policyLabel: '2FA + резервні коди офлайн',
    completed: true,
    reminderEnabled: true,
  },
  {
    id: 'bitlocker-disk',
    title: 'Шифрування диска BitLocker',
    subtitle: 'AES-256 XTS увімкнено',
    icon: 'hardware-chip-outline',
    badgeColor: 'success',
    statusText: 'SAFE',
    riskLabel: 'НИЗЬКИЙ РИЗИК • ЗАХИЩЕНО',
    description:
      'Системний розділ робочої станції захищено повним шифруванням тому з апаратною прив’язкою TPM 2.0 без збереження відкритого ключа на носії.',
    keyIdentifier: 'TPM 2.0 + AES-256-XTS',
    policyLabel: 'Повне шифрування системного диска',
    completed: true,
    reminderEnabled: false,
  },
];

@Injectable({
  providedIn: 'root',
})
export class CyberAuditService {
  readonly activeEmail = signal<string>('kb252_dnye@student.ztu.edu.ua');
  readonly tasks = signal<AuditTaskItem[]>(INITIAL_MOCK_TASKS.map((t) => ({ ...t })));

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
          statusText: nextCompleted ? 'SAFE' : 'WARN',
          riskLabel: nextCompleted
            ? 'ВИПРАВЛЕНО • ЗАХИЩЕНО'
            : 'СЕРЕДНІЙ РИЗИК • CVSS 5.4',
        };
      })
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
              statusText: 'SAFE',
              riskLabel: 'ІНЦИДЕНТ ЗАКРИТО • ЗАХИЩЕНО',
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

  resetDemoState(): void {
    this.tasks.set(INITIAL_MOCK_TASKS.map((t) => ({ ...t })));
  }
}
