import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./pages/dashboard/dashboard.page').then((m) => m.DashboardPage),
  },
  {
    path: 'audit-details/:id',
    loadComponent: () =>
      import('./pages/audit-details/audit-details.page').then(
        (m) => m.AuditDetailsPage
      ),
  },
  {
    path: 'student-card',
    data: { activeTab: 'profile' },
    loadComponent: () =>
      import('./pages/student-card/student-card.page').then(
        (m) => m.StudentCardPage
      ),
  },
  {
    path: 'settings-2fa',
    data: { activeTab: '2fa' },
    loadComponent: () =>
      import('./pages/student-card/student-card.page').then(
        (m) => m.StudentCardPage
      ),
  },
  {
    path: '**',
    redirectTo: 'login',
  },
];
