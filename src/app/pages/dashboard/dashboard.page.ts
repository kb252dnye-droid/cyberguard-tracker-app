import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonIcon,
  IonLabel,
  IonContent,
  IonCard,
  IonCardContent,
  IonList,
  IonItem,
  IonBadge,
  IonButton,
} from '@ionic/angular/standalone';
import { CyberAuditService } from '../../services/cyber-audit.service';
import { BottomNavComponent } from '../../shared/bottom-nav/bottom-nav.component';

export type TaskFilter = 'all' | 'pending' | 'done';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonIcon,
    IonLabel,
    IonContent,
    IonCard,
    IonCardContent,
    IonList,
    IonItem,
    IonBadge,
    IonButton,
    BottomNavComponent,
  ],
})
export class DashboardPage {
  private readonly auditService = inject(CyberAuditService);

  readonly filter = signal<TaskFilter>('all');
  readonly tasks = this.auditService.tasks;
  readonly isDarkTheme = this.auditService.isDarkTheme;
  readonly completedCount = this.auditService.completedCount;
  readonly warningCount = this.auditService.warningCount;
  readonly securityScore = this.auditService.securityScore;

  readonly filteredTasks = computed(() => {
    const mode = this.filter();
    const list = this.tasks();
    if (mode === 'pending') return list.filter((t) => !t.completed);
    if (mode === 'done') return list.filter((t) => t.completed);
    return list;
  });

  setFilter(mode: TaskFilter): void {
    this.filter.set(mode);
  }

  toggleTheme(): void {
    this.auditService.toggleTheme();
  }

  onToggleTask(event: Event, id: string): void {
    event.stopPropagation();
    event.preventDefault();
    this.auditService.toggleTaskCompletion(id);
  }

  resetDemo(): void {
    this.auditService.resetDemoState();
    this.filter.set('all');
  }
}
