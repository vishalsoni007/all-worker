import { Routes } from '@angular/router';
import { themeResolver } from './core/theme/theme.resolver';

export const routes: Routes = [
  {
    path: '',
    title: 'Rajesh Bhau Patil | Ward 45 Jan Seva',
    resolve: { theme: themeResolver },
    loadComponent: () => import('./features/public/shell/public-shell.component').then(m => m.PublicShellComponent)
  },
  { path: '**', redirectTo: '' }
];
