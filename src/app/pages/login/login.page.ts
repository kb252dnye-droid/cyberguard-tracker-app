import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import {
  IonContent,
  IonCard,
  IonCardContent,
  IonList,
  IonItem,
  IonInput,
  IonIcon,
  IonButton,
  IonLabel,
} from '@ionic/angular/standalone';
import { CyberAuditService } from '../../services/cyber-audit.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    IonContent,
    IonCard,
    IonCardContent,
    IonList,
    IonItem,
    IonInput,
    IonIcon,
    IonButton,
    IonLabel,
  ],
})
export class LoginPage {
  private readonly router = inject(Router);
  private readonly auditService = inject(CyberAuditService);

  readonly email = signal<string>(this.auditService.activeEmail());
  readonly masterPassword = signal<string>('kb252_pass9');
  readonly totpCode = signal<string>('482910');
  readonly errorMessage = signal<string>('');
  readonly hasPasswordError = signal<boolean>(false);
  readonly hasTotpError = signal<boolean>(false);

  onEmailInput(event: CustomEvent): void {
    const val = String((event.detail as { value?: string })?.value ?? '');
    this.email.set(val.trim());
    this.clearErrors();
  }

  onPasswordInput(event: CustomEvent): void {
    const val = String((event.detail as { value?: string })?.value ?? '');
    this.masterPassword.set(val);
    this.clearErrors();
  }

  onTotpInput(event: CustomEvent): void {
    const val = String((event.detail as { value?: string })?.value ?? '');
    this.totpCode.set(val.replace(/\s+/g, ''));
    this.clearErrors();
  }

  submitLogin(): void {
    this.clearErrors();
    const emailVal = this.email();
    const passVal = this.masterPassword();
    const codeVal = this.totpCode();

    if (!emailVal || !emailVal.includes('@')) {
      this.errorMessage.set('Введіть коректний корпоративний Email (@student.ztu.edu.ua).');
      return;
    }

    if (passVal.length < 6) {
      this.hasPasswordError.set(true);
      this.errorMessage.set('Майстер-пароль має містити щонайменше 6 символів.');
      return;
    }

    if (!/^\d{6}$/.test(codeVal)) {
      this.hasTotpError.set(true);
      this.errorMessage.set('Код 2FA (TOTP) повинен складатися рівно з 6 цифр.');
      return;
    }

    this.auditService.activeEmail.set(emailVal);
    void this.router.navigate(['/dashboard']);
  }

  triggerBiometricDemo(): void {
    this.clearErrors();
    this.auditService.activeEmail.set(this.email() || 'kb252_dnye@student.ztu.edu.ua');
    void this.router.navigate(['/dashboard']);
  }

  private clearErrors(): void {
    this.errorMessage.set('');
    this.hasPasswordError.set(false);
    this.hasTotpError.set(false);
  }
}
