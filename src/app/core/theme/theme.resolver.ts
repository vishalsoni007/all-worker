import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { PrimeNG } from 'primeng/config';

/**
 * Applies the custom Aura preset before the public shell activates.
 * The preset (and @primeuix/themes/aura) is dynamically imported, so it ships in a lazy chunk
 * loaded in parallel with the shell instead of in the initial bundle.
 */
export const themeResolver: ResolveFn<boolean> = () => {
  const primeng = inject(PrimeNG);
  if (primeng.theme()) return true;
  return import('./nagarsevak.preset').then(({ NagarsevakPreset }) => {
    primeng.setThemeConfig({ theme: { preset: NagarsevakPreset, options: { darkModeSelector: '.app-dark', cssLayer: false } } });
    return true;
  });
};
