import { Routes } from '@angular/router';

export const routes: Routes = [
    {path: '', redirectTo: 'conferences', pathMatch: 'full'},
    {path: 'home', loadComponent: () => import('./core/home/home').then(m => m.Home)},
    {loadChildren: () => import('./features/conference/conference.routes').then(m => m.confRoutes), path: 'conferences'},
    {path: 'not-found', loadComponent: () => import('./core/not_found/not_found').then(m => m.NotFound)},
    {path: '**', loadComponent: () => import('./core/not_found/not_found').then(m => m.NotFound)},

];
