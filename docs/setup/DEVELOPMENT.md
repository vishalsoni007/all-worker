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

The [existing suite](../../src/app/app.spec.ts) uses Angular TestBed and Vitest with jsdom. Its two tests check root component creation and the router outlet using an empty test router. Feature workflows, the real route, and browser interactions require additional coverage or manual checks.

The production build defaults to hashed output and enforces initial bundle thresholds of 500 kB warning and 1 MB error, and per-component stylesheet thresholds of 6 kB warning and 10 kB error. The default optimization can require access to Google Fonts to inline its stylesheet. If that request is blocked, `npm.cmd run build -- --configuration development` gives a local compile check. For an optimized offline build, use an Angular build configuration or builder override with `optimization.fonts.inline` set to `false`, keeping scripts and styles optimization enabled.

### Automated regression checks

For behavior changes, add a focused spec alongside the changed service or component. Reproduce the original failure or boundary case and assert the visible outcome or state transition. Exercise the real entry point when the change crosses the shell or a component boundary. The cases below are coverage targets for touched code.

| Area                         | Regression to cover                                                                                                                                                                                                                                                                                                           |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Civic data                   | Stub the HTTP read and test valid fixture, null/empty data, HTTP or JSON parsing failure, and a successful subsequent `load()`. Assert the data, loading and error signals and the shell alert when applicable.                                                                                                               |
| Complaint service and form   | Use fake time and controlled randomness for ID and delay assertions. Check validation boundaries, unknown ID, trimmed case-insensitive lookup, seeded withdrawal rejection, local cancellation and confirmed withdrawal. Assert that mapped categories increment pending only and that `Other` leaves chart totals unchanged. |
| Events                       | Assert an exact date match, a day with no events and a cleared filter. Use a local Date near a day boundary and verify that notice and gallery inputs stay unchanged.                                                                                                                                                         |
| Funds                        | Combine search, area and status filters. Compare the resulting ledger rows with a confirmed export of every fixture row in source order. Check the BOM, escaped quotes, INR amounts and percentages.                                                                                                                          |
| Preferences and translations | Exercise valid and invalid saved values and blocked storage. Validate locale key parity and keys derived from fixture categories, statuses, event categories and impact keys when those inputs change.                                                                                                                        |
| Feedback                     | Assert that invalid input adds no entry, valid input prepends an entry and resets the form, and a second submission restarts the inline success timer.                                                                                                                                                                        |

Use small fictional fixtures, stub browser integrations, and advance simulated time or wait for a specific result. Keep live network calls, clipboard permissions and external contact actions out of unit tests.

### Browser regression checks

Use a fresh tab or reload at each stated starting point. Test the affected journeys with a viewport and input mode representative of their users.

| Journey                  | What to look for                                                                                                                                                                                                                                                                                                  |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cold navigation          | Open `/#complaints` and `/#funds` directly and use the hero actions from a fresh `/`. Check that the target renders, becomes visible and can be reached by keyboard. Repeat once the section has already rendered to distinguish deferred behavior.                                                               |
| Civic and locale failure | In browser developer tools, block only the civic JSON request and reload. Check for the civic alert and the section-specific fallbacks. Unblock and reload to confirm recovery. Repeat for a locale JSON request and compare with the [failure contract](../technical/DATA_AND_INTEGRATIONS.md#failure-handling). |
| Forms and overlays       | Use fictional details to exercise complaint validation, creation, tracking and withdrawal and the feedback form. Test cancel and confirm paths, focus return, visible validation and status announcements. Reload to check that complaint and feedback additions reset.                                           |
| Works, events and funds  | Use the keyboard on category chips, the comparison slider and the ward map. Pick and clear an event date. Filter and sort the ledger, then inspect a confirmed CSV and compare it with the fixture rather than the current table page.                                                                            |
| Preferences and motion   | Switch between all three languages and both themes, then reload. Confirm preference persistence, readable labels, usable mobile menus and keyboard focus. Test reduced motion on first load and again after a mid-session preference change.                                                                      |

## Static deployment

Serve `dist/worker/browser/` after a default build, including its `assets/` and any generated media. Configure the host to return `index.html` for unmatched page navigations so the wildcard redirect can run. Preserve normal static responses for JSON, scripts, styles and images, including 404 responses for missing assets. A fallback HTML document at a JSON URL causes a parse error. The configured base and absolute asset URLs assume root hosting. Verify them before deploying beneath a subpath. No deployment provider or deployment command is configured in this repository.
