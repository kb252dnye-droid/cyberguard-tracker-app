import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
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
} from '@ionic/angular/standalone';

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
  ],
})
export class StudentCardPage {
  readonly qrVisible = signal(false);
  readonly studentName = 'Драган Нікіта Євгенійович';
  readonly groupCode = 'КБ-25-2 (підгрупа 1, варіант №9)';

  toggleQrModal(): void {
    this.qrVisible.update((v) => !v);
  }
}
