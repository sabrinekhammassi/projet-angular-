import { Routes } from '@angular/router';

// L'ensemble des routes relatives au feature conférence
export const confRoutes: Routes = [
  { path: '', redirectTo: 'list', pathMatch: 'full' },
  {
    path: 'list',
    loadComponent: () => import('../../core/conference-list/conference-list').then(m => m.ConferenceList),
  },
  {
    path: ':id',
    loadComponent: () => import('./conf-details/conf-details').then(m => m.ConfDetails),
  },
];
