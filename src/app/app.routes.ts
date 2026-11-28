import { Routes } from '@angular/router';
import { themeResolver } from './core/theme/theme.resolver';
import { ACTIVE_PROFILE, WARD_LABEL } from './core/config/worker-profiles';

export const routes: Routes = [
  {
    path: '',
    title: `${ACTIVE_PROFILE.name} | ${WARD_LABEL}`,
    resolve: { theme: themeResolver },
    loadComponent: () => import('./features/public/shell/public-shell.component').then(m => m.PublicShellComponent)
  },
  { path: '**', redirectTo: '' }
];
