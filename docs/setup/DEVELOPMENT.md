# Development, configuration and deployment

## Local setup

Run commands from `all-worker/`, which contains [`angular.json`](../../angular.json) and [`package.json`](../../package.json). The pinned Angular CLI and jsdom packages declare Node ranges `^20.19.0 || ^22.12.0 || >=24.0.0`. The manifest specifies npm `10.8.2` as the package manager.

```powershell
npm.cmd ci
npm.cmd start
```

Open `http://localhost:4200/`. Use `npm.cmd` when PowerShell blocks `npm.ps1`.

## Configuration

| What to change                                                      | Where                                                                                                                                                                                                                               |
| ------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Profile identity, office, social links, civic activity and portrait | [`worker-profiles.ts`](../../src/app/core/config/worker-profiles.ts), the [profile schema](../../src/app/core/models/worker-profile.models.ts), and [content guidelines](../technical/DATA_AND_INTEGRATIONS.md#content-management). |
| Scheme and secondary civic records                                  | [`civic-data.json`](../../public/assets/data/civic-data.json) and [`civic.models.ts`](../../src/app/core/models/civic.models.ts). A profile selects its JSON through `civicDataPath`.                                               |
| Languages and UI labels                                             | [`LanguageService`](../../src/app/core/services/language.service.ts) and [locale dictionaries](../../public/assets/i18n).                                                                                                           |
| Palette                                                             | [Sass variables](../../src/styles/abstracts/_variables.scss), the [Aura preset](../../src/app/core/theme/nagarsevak.preset.ts) and feature chart styles.                                                                            |

The app requires no environment files or API secrets.

## Validation

```powershell
npm.cmd test -- --watch=false
npm.cmd run build
```

The [root specs](../../src/app/app.spec.ts) check creation and the router outlet. The [complaint service specs](../../src/app/core/services/complaint.service.spec.ts) cover ward-specific preview IDs, lookup, chart changes and local removal without published data.

The production build hashes filenames and enforces initial bundle limits of 500 kB warning and 1 MB error and component-style limits of 6 kB warning and 10 kB error. The default build may require network access for Google Fonts inlining. `npm.cmd run build -- --configuration development` checks compilation when network access is unavailable. An optimized offline builder override can keep scripts and styles optimization enabled while setting `optimization.fonts.inline` to false.

### Automated regression checks

| Area                 | Cases to cover when changing it                                                                                                                                    |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Profile and activity | Complete local content, evidence URLs, optional media, and type and status labels. Preserve the Ward 107 title, and distinguish an event from a project or motion. |
| Data and preferences | Valid and failed civic reads, English fallback, unavailable storage, and key parity including activity categories and election labels.                             |
| Preview forms        | Invalid input, case-insensitive lookup, mapped and unmapped categories, cancel and confirm paths, timer reset, and no persistence or network write.                |
| Events and funds     | Local date matching and clear, absent data behavior, and all-row quoted UTF-8 CSV export when project records exist.                                               |

Use fictional fixture inputs, fake time for simulated delay and stubs for browser integrations. Keep live network calls and contact handoffs out of unit tests.

### Browser regression checks

- Open `/#kaam`, `/#complaints`, `/#funds` and `/#sampark` directly in fresh tabs. Confirm section rendering, scroll position, focus and keyboard operation.
- At mobile and desktop widths, verify the local portrait, both activity status tags, the map selector, wrapped social handles and the QR. Confirm the links target the intended official or public profile pages.
- Select 1 November 2026 in the event calendar. Check activities, notices, and the empty fund report. The CSV control should be absent before verified ledger records are added.
- Use sample inputs to check preview warnings, local IDs, removal and reload. Switch locale and theme, and test reduced motion at startup.

## Static deployment

Serve `dist/worker/browser/` with its `assets/` and any generated media. Use `index.html` for unmatched application navigations and preserve normal 404 responses for missing JSON or other static assets. Base and asset paths assume a domain root. The project has no configured hosting provider or deployment command.
