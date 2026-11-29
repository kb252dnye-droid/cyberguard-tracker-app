import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonButtons,
  IonBackButton,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonBadge,
  IonCardTitle,
  IonCardContent,
  IonList,
  IonItem,
  IonLabel,
  IonToggle,
  IonButton,
  IonIcon,
} from '@ionic/angular/standalone';
import { CyberAuditService } from '../../services/cyber-audit.service';

@Component({
  selector: 'app-audit-details',
  templateUrl: './audit-details.page.html',
  styleUrls: ['./audit-details.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonBackButton,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonBadge,
    IonCardTitle,
    IonCardContent,
    IonList,
    IonItem,
    IonLabel,
    IonToggle,
    IonButton,
    IonIcon,
  ],
})
export class AuditDetailsPage {
  private readonly route = inject(ActivatedRoute);
  private readonly auditService = inject(CyberAuditService);

  private readonly taskId = this.route.snapshot.paramMap.get('id');

  readonly task = computed(() => this.auditService.getTaskById(this.taskId));

  onReminderToggle(event: CustomEvent): void {
    const current = this.task();
    if (!current) return;
    const checked = Boolean((event.detail as { checked?: boolean })?.checked);
    this.auditService.toggleReminder(current.id, checked);
  }

  confirmResolution(): void {
    const current = this.task();
    if (!current) return;
    this.auditService.resolveIncident(current.id);
  }
}
