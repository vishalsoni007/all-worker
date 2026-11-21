# Data, state and integrations

## First-party HTTP contracts

| Request                                                                     | Response and consumer                                                                                                                                                    |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `GET /assets/data/civic-data.json`                                          | [Static civic fixture](../../public/assets/data/civic-data.json) read by [`CivicDataService`](../../src/app/core/services/civic-data.service.ts).                        |
| `GET /assets/i18n/en.json`, `/hi.json`, `/mr.json` under the same directory | Nested key/value dictionaries loaded by ngx-translate through [`app.config.ts`](../../src/app/app.config.ts). English is the fallback and the default for a new visitor. |

The civic service exposes `data`, `loading` and `error` signals. A successful read has an added 450 ms delay. On HTTP failure, the service sets an error and a null dataset, clears loading, and the shell renders a translated alert. It has no automatic retry or runtime schema validation. The generic `HttpClient.get<CivicData>` describes the expected TypeScript shape.

There are no first-party write endpoints, credentials, API keys, sessions, cookies, authorization headers or database schemas. The frontend fixture and translations ship as public files. Keep their contents suitable for public distribution. The [cleanup report](../maintenance/CLEANUP_REPORT.md) records fields that currently have no display consumer.

## Civic fixture schema

[`civic.models.ts`](../../src/app/core/models/civic.models.ts) defines the expected objects.

| Fixture keys                                     | Model and usage                                                                                                                                                                                       |
| ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `representative`, `journey`, `impacts`, `ticker` | Profile and service milestones, numeric impact indicators keyed by `ImpactStat.key`, and ticker strings.                                                                                              |
| `works`, `wardAreas`                             | Work records with category, area, status, location, date, INR cost and image paths. Area records contain localities and SVG geometry for the works map and supply grouped complaint locality options. |
| `complaints`, `complaintChart`                   | Demo records with ID, category, status, timestamps and stages, plus category totals. The chart starts from its own aggregate rows.                                                                    |
| `schemes`                                        | Sample scheme category, summary, eligibility, required documents and ordered application steps.                                                                                                       |
| `events`, `notices`, `gallery`                   | Event and notice entries with date strings, plus gallery image paths and alt text.                                                                                                                    |
| `fundSummary`, `fundProjects`, `fundChart`       | Summary totals, project ledger and sector chart data. The summary and ledger express amounts in rupees. Sector chart rows hold decimal amounts on a separate fixture scale.                           |
| `testimonials`, `contact`                        | Seeded feedback and office information. Some contact display and outbound destinations also live in site config and templates.                                                                        |

## State ownership

| Owner                                                                   | State and lifetime                                                                                                                                   |
| ----------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`CivicDataService`](../../src/app/core/services/civic-data.service.ts) | Shared loaded data, loading and error signals for the running app.                                                                                   |
| [`ComplaintService`](../../src/app/core/services/complaint.service.ts)  | Seeded complaints plus local additions. Computed lookup input and pending chart rows reflect saves and withdrawals. New records disappear on reload. |
| [`LanguageService`](../../src/app/core/services/language.service.ts)    | Current locale, translation selection and document language. Persists `ward45-language` when browser storage is available.                           |
| [`ThemeService`](../../src/app/core/services/theme.service.ts)          | Theme signal and document `.app-dark` and `color-scheme`. Uses saved `ward45-theme` or initial system preference.                                    |
| [`MotionService`](../../src/app/core/services/motion.service.ts)        | In-memory signal for `prefers-reduced-motion`.                                                                                                       |
| Feature components                                                      | Filters, forms, dialogs, selected dates, comparison positions, feedback and other state local to a section instance. No separate application store.  |

## External and browser integrations

- [`src/index.html`](../../src/index.html) requests Poppins and Noto Sans Devanagari from Google Fonts and declares preconnect links. Production optimization can fetch the font stylesheet at build time. System font fallbacks are declared in the [typography styles](../../src/styles/base/_typography.scss).
- The [contact experience](../modules/CONTACT.md) creates outbound links for Google Maps, WhatsApp and social services, along with `tel:` and `mailto:` intents. The app generates the QR locally from a WhatsApp URL. The site can make these handoffs without administrative credentials.
- The complaint ID copy button calls the Clipboard API when available. The funds section creates and revokes an object URL for a local CSV download. Neither workflow submits form values over HTTP.
