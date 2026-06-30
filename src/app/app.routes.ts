import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'up', pathMatch: 'full' },
  {
    path: 'up',
    title: 'Counter · Up',
    loadComponent: () => import('./pages/up/up').then((m) => m.Up),
  },
  {
    path: 'down',
    title: 'Counter · Down',
    loadComponent: () => import('./pages/down/down').then((m) => m.Down),
  },
  {
    path: 'reset',
    title: 'Counter · Reset',
    loadComponent: () => import('./pages/reset/reset').then((m) => m.Reset),
  },
  { path: '**', redirectTo: 'up' },
];
