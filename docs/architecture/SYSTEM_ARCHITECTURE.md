# System architecture

The `worker` Angular SPA serves an independent councillor portfolio from static files. Its first compiled profile is Dr. Neil Somaiya, Ward 107, Mulund West. There is no API server, database, server-side rendering or deployment service in the repository.

```mermaid
flowchart TD
    Host["Static host"] --> Router["Angular bootstrap and router"]
    Router --> Shell["Lazy public shell"]
    Router --> Theme["Lazy PrimeNG Aura preset"]
    Registry["Compiled active worker record"] --> Router
    Registry --> Sections["Eager and viewport-deferred sections"]
    Shell --> Sections
    Host --> Assets["Civic JSON, locale JSON and licensed assets"]
    Assets --> Civic["CivicDataService signals"]
    Assets --> Sections
    Civic --> Sections
    Civic --> Preview["ComplaintService local state"]
    Preview --> Sections
    Sections --> Handoffs["Public links, local preview and available CSV export"]
```

## Entry points and rendering

1. [`src/main.ts`](../../src/main.ts) bootstraps [`App`](../../src/app/app.ts). [`app.config.ts`](../../src/app/app.config.ts) supplies HTTP, router scrolling, translation loading and overlays.
2. [`app.routes.ts`](../../src/app/app.routes.ts) derives the title from the active profile. The root route lazy-loads the shell and resolves the [Aura theme](../../src/app/core/theme/theme.resolver.ts). Unknown paths redirect to the root.
3. The [shell](../../src/app/features/public/shell/public-shell.component.ts) renders navigation, activity ticker, hero, about and global widgets. Below-fold sections render on viewport and prefetch on idle. Persistent containers keep fragment targets mounted while deferred sections render. [Shell anchors](../modules/PUBLIC_SHELL.md#navigation)
4. [`CivicDataService`](../../src/app/core/services/civic-data.service.ts) reads the active record's civic JSON once at initialization. The compiled record drives identity, activities, ward and contact independently of that read.

## Module dependencies

| Module                      | Shared inputs and outputs                                                                                                                                                                                   |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shell and profile           | `ACTIVE_PROFILE` supplies identity, activity titles, office, biography and election data. The shell hosts global toasts and confirmations.                                                                  |
| Civic activities            | Filters `activities`, displays source links and optionally shows licensed photos or a comparison slider. Passes `workingAreas` to the schematic map.                                                        |
| Complaints                  | Shares `workingAreas` with the map and sends official-service clicks to MyBMC. `ComplaintService` keeps form entries, lookup and chart counts local.                                                        |
| Events                      | Shares dated public event records with the activity section. Merges them with civic JSON for calendar filtering.                                                                                            |
| Schemes, funds and feedback | Consume their respective civic JSON collections. The scheme dialog links to official sources, finance controls depend on available verified records, and feedback remains local.                            |
| Contact                     | Reads `contact` and `social` from the profile. The QR and floating shortcut share a municipal WhatsApp URL. Footer and floating helpline share [helpline config](../../src/app/core/config/site.config.ts). |

## Repository map

| Path                                                                             | Responsibility                                                                                    |
| -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| [`src/app/core/`](../../src/app/core)                                            | [Profile registry](../../src/app/core/config/worker-profiles.ts), models, services, nav and theme |
| [`src/app/features/public/`](../../src/app/features/public)                      | Shell and public section components                                                               |
| [`src/app/shared/`](../../src/app/shared)                                        | Shared visual controls, placeholders, directives and motion helpers                               |
| [`src/styles/`](../../src/styles) and [`src/styles.scss`](../../src/styles.scss) | Initial and section-specific styles                                                               |
| [`public/`](../../public)                                                        | Civic JSON, dictionaries, fallback and other static assets                                        |

Additional profiles require a registry record, a selected active ID and any associated civic JSON. The same route and components consume the active record. [Content management](../technical/DATA_AND_INTEGRATIONS.md#content-management)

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
