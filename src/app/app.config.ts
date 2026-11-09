import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { providePrimeNG } from 'primeng/config';
import { provideTranslateService } from '@ngx-translate/core';
import { provideTranslateHttpLoader } from '@ngx-translate/http-loader';
import { MessageService, ConfirmationService } from 'primeng/api';
import { routes } from './app.routes';

/*
 * Animations use Angular's native `animate.enter` / `animate.leave` (core), so the deprecated
 * @angular/animations package and provideAnimationsAsync() are not needed. PrimeNG 21 uses its own
 * motion engine. The Aura preset is applied by `themeResolver` together with the lazy public route,
 * which keeps ~106 kB of theme tokens out of the initial bundle.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(),
    provideRouter(routes, withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' })),
    providePrimeNG({ ripple: true }),
    provideTranslateService({
      fallbackLang: 'en',
      loader: provideTranslateHttpLoader({ prefix: '/assets/i18n/', suffix: '.json' })
    }),
    MessageService,
    ConfirmationService
  ]
};
