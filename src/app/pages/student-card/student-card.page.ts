import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { map } from 'rxjs';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonBackButton,
  IonBadge,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonChip,
  IonLabel,
  IonList,
  IonItem,
  IonIcon,
  IonButton,
  IonToggle,
} from '@ionic/angular/standalone';
import { CyberAuditService } from '../../services/cyber-audit.service';
import {
  BottomNavComponent,
  BottomNavTab,
} from '../../shared/bottom-nav/bottom-nav.component';

@Component({
  selector: 'app-student-card',
  templateUrl: './student-card.page.html',
  styleUrls: ['./student-card.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonBackButton,
    IonBadge,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonChip,
    IonLabel,
    IonList,
    IonItem,
    IonIcon,
    IonButton,
    IonToggle,
    BottomNavComponent,
  ],
})
export class StudentCardPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly auditService = inject(CyberAuditService);

  readonly qrVisible = signal(false);
  readonly studentName = 'Драган Нікіта Євгенійович';
  readonly groupCode = 'КБ-25-2(1) • Житомирська політехніка • Варіант №9';
  readonly activeEmail = this.auditService.activeEmail;
  readonly securityScore = this.auditService.securityScore;
  readonly isDarkTheme = this.auditService.isDarkTheme;
  readonly twoFaSettings = this.auditService.twoFaSettings;
  readonly weeklyBars = computed(() =>
    this.auditService.weeklyActivity().map((b) =>
      b.isCurrent ? { ...b, score: this.securityScore() } : b
    )
  );

  readonly activeNavTab = toSignal(
    this.route.data.pipe(
      map((d) => (d['activeTab'] === '2fa' ? '2fa' : 'profile') as BottomNavTab)
    ),
    {
      initialValue: (this.route.snapshot.data['activeTab'] === '2fa'
        ? '2fa'
        : 'profile') as BottomNavTab,
    }
  );

  toggleQrModal(): void {
    this.qrVisible.update((v) => !v);
  }

  onDarkThemeChange(event: CustomEvent): void {
    const checked = Boolean((event.detail as { checked?: boolean })?.checked);
    this.auditService.setDarkTheme(checked);
  }

  onAutoLockChange(event: CustomEvent): void {
    const checked = Boolean((event.detail as { checked?: boolean })?.checked);
    this.auditService.updateTwoFaSetting('autoLockEnabled', checked);
  }

  onLoginAlertsChange(event: CustomEvent): void {
    const checked = Boolean((event.detail as { checked?: boolean })?.checked);
    this.auditService.updateTwoFaSetting('loginAlertsEnabled', checked);
  }

  logoutSession(): void {
    void this.router.navigate(['/login']);
  }
}
