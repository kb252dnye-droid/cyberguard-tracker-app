import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonFooter,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonLabel,
} from '@ionic/angular/standalone';

export type BottomNavTab = 'home' | 'audit' | 'profile' | '2fa';

@Component({
  selector: 'app-bottom-nav',
  standalone: true,
  imports: [RouterLink, IonFooter, IonTabBar, IonTabButton, IonIcon, IonLabel],
  templateUrl: './bottom-nav.component.html',
  styleUrls: ['./bottom-nav.component.scss'],
})
export class BottomNavComponent {
  readonly activeTab = input<BottomNavTab>('home');
}
