import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ApiStatus } from './pages/api-status/api-status';
import { Test } from './pages/test/test';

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
    path: 'test',
    component: Test,
    title: 'Test'
  },
  {
    path: '**',
    redirectTo: ''
  }
];