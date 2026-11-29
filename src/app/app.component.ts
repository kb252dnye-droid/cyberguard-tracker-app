import { Component } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  shieldHalfOutline,
  shieldCheckmark,
  shieldCheckmarkOutline,
  mailOutline,
  lockClosedOutline,
  keypadOutline,
  logInOutline,
  fingerPrintOutline,
  keyOutline,
  hardwareChipOutline,
  alertCircleOutline,
  checkmarkDoneOutline,
  personCircleOutline,
  schoolOutline,
  qrCodeOutline,
  refreshOutline,
  logOutOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [IonApp, IonRouterOutlet],
  template: `
    <ion-app>
      <ion-router-outlet></ion-router-outlet>
    </ion-app>
  `,
})
export class AppComponent {
  constructor() {
    addIcons({
      shieldHalfOutline,
      shieldCheckmark,
      shieldCheckmarkOutline,
      mailOutline,
      lockClosedOutline,
      keypadOutline,
      logInOutline,
      fingerPrintOutline,
      keyOutline,
      hardwareChipOutline,
      alertCircleOutline,
      checkmarkDoneOutline,
      personCircleOutline,
      schoolOutline,
      qrCodeOutline,
      refreshOutline,
      logOutOutline,
    });
  }
}
