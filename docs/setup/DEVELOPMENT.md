# Development, configuration and deployment

## Local setup

Run commands from the directory containing [`angular.json`](../../angular.json) and [`package.json`](../../package.json), which is `all-worker/` in the supplied workspace. The pinned Angular CLI and jsdom packages declare Node ranges `^20.19.0 || ^22.12.0 || >=24.0.0`. The manifest specifies npm `10.8.2` as the package manager. The audit ran with Node `24.14.1` and npm `11.11.0`.

```powershell
npm.cmd ci
npm.cmd start
```

Open `http://localhost:4200/`. The commands use `npm.cmd` to work with PowerShell execution policies that block `npm.ps1`. In shells where `npm` resolves normally, use `npm`.

## Configuration

| What to change                                                 | Where                                                                                                                                                                                                                                                                                                                         |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Site name, short name, ward, hero portrait, links and identity | [`site.config.ts`](../../src/app/core/config/site.config.ts), the [fixture](../../public/assets/data/civic-data.json), and the page title and metadata in [`app.routes.ts`](../../src/app/app.routes.ts) and [`index.html`](../../src/index.html). Review the [contact guide](../modules/CONTACT.md) for inline destinations. |
| Civic records                                                  | [`civic-data.json`](../../public/assets/data/civic-data.json) and its [TypeScript contract](../../src/app/core/models/civic.models.ts).                                                                                                                                                                                       |
| Supported languages and strings                                | [`LanguageService`](../../src/app/core/services/language.service.ts) and [`public/assets/i18n/`](../../public/assets/i18n). Keep shared and fixture-derived keys aligned.                                                                                                                                                     |
| Palette and theme                                              | [`_variables.scss`](../../src/styles/abstracts/_variables.scss), the [Aura preset](../../src/app/core/theme/nagarsevak.preset.ts), and feature-specific chart colors.                                                                                                                                                         |
| Build and test options                                         | [`angular.json`](../../angular.json), [`tsconfig.app.json`](../../tsconfig.app.json) and [`tsconfig.spec.json`](../../tsconfig.spec.json).                                                                                                                                                                                    |

The checkout has no application environment files, environment-specific file replacements or API secret setup. The asset URLs in the app assume same-origin hosting at the domain root.

## Validation

```powershell
npm.cmd test -- --watch=false
npm.cmd run build
```

The [existing suite](../../src/app/app.spec.ts) verifies root component creation and the router outlet. For changes to the public shell or data, smoke-test language and theme switching after a reload, navigation to deferred sections, complaint submission/lookup/withdrawal with sample details, an event-date selection, and filtered ledger versus full CSV export. Check keyboard interaction and reduced motion when changing the corresponding components.

The production build defaults to hashed output and enforces initial bundle thresholds of 500 kB warning and 1 MB error, and per-component stylesheet thresholds of 6 kB warning and 10 kB error. The default optimization can require access to Google Fonts to inline its stylesheet. If that request is blocked, `npm.cmd run build -- --configuration development` gives a local compile check. For an optimized offline build, use an Angular build configuration or builder override with `optimization.fonts.inline` set to `false`, keeping scripts and styles optimization enabled.

## Static deployment

Serve `dist/worker/browser/` after a default build, including its `assets/` and any generated media. Configure the host to return `index.html` for app paths that have no matching static file so the wildcard redirect can run. The configured base and absolute asset URLs assume root hosting. Verify them before deploying beneath a subpath. No deployment provider or deployment command is configured in this repository.
