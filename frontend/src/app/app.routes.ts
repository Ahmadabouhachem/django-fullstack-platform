import { Routes } from '@angular/router';
import { Home } from './pages/home/home';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'Django Fullstack Platform'
  },
  {
    path: 'api',
    loadComponent: () =>
      import('./pages/api-status/api-status')
        .then(m => m.ApiStatus),
    title: 'API Status'
  },
  {
    path: '**',
    redirectTo: ''
  }
];