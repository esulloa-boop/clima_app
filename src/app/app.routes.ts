import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'monitor',
    pathMatch: 'full',
  },
  {
    path: 'monitor',
    loadComponent: () => import('./pages/monitor/monitor.page').then((m) => m.MonitorPage),
  },
];