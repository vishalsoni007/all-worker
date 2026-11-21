# System architecture

The `worker` project is a client-rendered Angular SPA. A static host serves the compiled app and its public assets. The repository contains no application server, database, server-side rendering, service worker or infrastructure deployment configuration.

```mermaid
flowchart TD
    Host["Static host"] --> App["Angular bootstrap and router"]
    App --> Theme["Lazy PrimeNG Aura preset"]
    App --> Shell["Lazy public shell"]
    Host --> Fixtures["Civic JSON, locale JSON and artwork"]
    Fixtures --> Civic["CivicDataService signals"]
    Fixtures --> I18n["ngx-translate via LanguageService"]
    Civic --> Sections["Eager and viewport-deferred sections"]
    I18n --> Shell
    I18n --> Sections
    Shell --> Sections
    Civic --> Complaints["ComplaintService seeded and in-memory records"]
    Complaints --> Sections
    Sections --> Outputs["Local feedback, CSV, clipboard and outbound links"]
```

## Entry points and rendering

1. [`src/main.ts`](../../src/main.ts) bootstraps [`App`](../../src/app/app.ts), whose template is a router outlet. [`app.config.ts`](../../src/app/app.config.ts) registers HTTP, router scrolling, translation loading, PrimeNG ripple, toasts and confirmations.
2. [`app.routes.ts`](../../src/app/app.routes.ts) declares an empty path and a wildcard redirect to it. The empty path loads `PublicShellComponent` and resolves the [Aura preset](../../src/app/core/theme/theme.resolver.ts) through a dynamic import before activation. The route has no access guard.
3. The [public shell](../../src/app/features/public/shell/public-shell.component.ts) renders the navbar, ticker, hero, profile and global widgets immediately after activation. Impact through contact and the footer render in viewport-triggered `@defer` blocks with idle prefetch. Prefetch can download code before its section renders. The [public shell guide](../modules/PUBLIC_SHELL.md) lists the fragments.
4. [`CivicDataService`](../../src/app/core/services/civic-data.service.ts) loads a shared fixture on construction. Features derive local views from that service. Complaint and feedback input is handled in browser memory. See the [data and integration contract](../technical/DATA_AND_INTEGRATIONS.md).

## Repository map

| Path                                                                                                                  | Responsibility                                                                                                   |
| --------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| [`src/app/core/`](../../src/app/core)                                                                                 | Site settings, data model, root services and PrimeNG theme                                                       |
| [`src/app/features/public/`](../../src/app/features/public)                                                           | Page composition and individual civic experiences                                                                |
| [`src/app/shared/`](../../src/app/shared)                                                                             | Section heading and placeholders, map and comparison, floating actions, motion directives and headline splitting |
| [`src/styles.scss`](../../src/styles.scss) and [`src/styles/`](../../src/styles)                                      | Global styles and feature stylesheets loaded through component `styleUrl`                                        |
| [`public/`](../../public)                                                                                             | Static civic and translation JSON, local SVGs and favicon                                                        |
| [`angular.json`](../../angular.json), [`package.json`](../../package.json) and [`tsconfig.json`](../../tsconfig.json) | Angular targets, scripts and package versions, and strict compiler settings                                      |

## Technology stack

| Layer           | Repository version and use                                                                                                                                                     |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Framework       | Angular 21.2.24 with standalone OnPush components, signals, router, HttpClient and reactive forms. TypeScript 5.9.2 targets ES2022. Bootstrap uses Angular's zoneless default. |
| UI and styles   | PrimeNG 21.1.10, PrimeUIX themes 2.0.3, Angular CDK 21.2.14 as a PrimeNG peer, PrimeIcons 8.0.2, and Sass.                                                                     |
| Data and locale | RxJS 7.8.2 for HTTP and simulated delays. ngx-translate core and HTTP loader 18.0.0 load `en`, `hi` and `mr` dictionaries.                                                     |
| Visual behavior | Chart.js 4.5.1, GSAP and ScrollTrigger 3.15.0, canvas-confetti 1.9.4, angularx-qrcode 21.0.5 and Angular's native `animate.enter` / `animate.leave`.                           |
| Tooling         | Angular CLI and build 21.2.24, Vitest 4.0.8, jsdom 28.0.0 and Prettier 3.8.1. See the [manifest](../../package.json) and [lockfile](../../package-lock.json).                  |

## Shared UI and styling

The [global style entry](../../src/styles.scss) loads tokens, reset, typography, layout, utilities, motion and PrimeIcons. Per-feature SCSS uses BEM-style selectors and mostly runs with `ViewEncapsulation.None`. [`shell.scss`](../../src/styles/components/shell.scss) supplies shared headings, card headers, empty states and widget styling. [`_variables.scss`](../../src/styles/abstracts/_variables.scss) and the [PrimeNG preset](../../src/app/core/theme/nagarsevak.preset.ts) define the light and dark palettes. Global reduced-motion CSS, the `MotionService` media query and feature-specific checks control animations. Some JS consumers sample that preference when initialized.
