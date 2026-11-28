# Data, state and integrations

## Profile and civic records

[`worker-profile.models.ts`](../../src/app/core/models/worker-profile.models.ts) defines the profile registry contract. [`worker-profiles.ts`](../../src/app/core/config/worker-profiles.ts) contains the single active record and exports it as `ACTIVE_PROFILE`. The router derives the document title from its name and ward. Profile data is compiled with the app, so it is available independently of the civic JSON request.

| Profile data                                                             | Consumers and rules                                                                                                                                                                                                  |
| ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Name, location, ward number, administrative division, locality and party | Hero, navbar, about, footer and page title display identity. The preview complaint ID uses the active ward number.                                                                                                   |
| Biography, journey, election and sources                                 | About and the election section show sourced service history and results.                                                                                                                                             |
| `workingAreas`                                                           | The works section's schematic selector and the complaint form share area records. A record without named sub-localities uses its area name in the form.                                                              |
| `activities`                                                             | The works cards use category, type, status and sources. Dates and locations are optional. The ticker lists activity titles. Dated `Public event` activities also populate the calendar.                              |
| Portrait, activity photos and comparison images                          | Optional `PublishedImage` entries carry a local path, alt text, credit, licence and source. [The local neutral placeholder](../../public/assets/images/profile-placeholder.svg) covers an absent or failed portrait. |
| `social` and `contact`                                                   | Social records carry platform, username, destination and identity evidence. The public office address, email, maps query and civic destinations are used by the contact section, footer and forms.                   |

## First-party HTTP contracts

| Request                                                                    | Response and consumer                                                                                                                                                                                     |
| -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GET /assets/data/civic-data.json`                                         | [Static civic records](../../public/assets/data/civic-data.json), selected by the active profile's `civicDataPath` and loaded by [`CivicDataService`](../../src/app/core/services/civic-data.service.ts). |
| `GET /assets/i18n/en.json`, `/assets/i18n/hi.json`, `/assets/i18n/mr.json` | UI dictionaries from [`public/assets/i18n/`](../../public/assets/i18n), loaded by ngx-translate. English is the default and fallback. Profile and scheme prose is shared.                                 |

[`civic.models.ts`](../../src/app/core/models/civic.models.ts) defines the JSON contract. The active civic JSON includes public scheme guides and source URLs. Its optional event collections, notices, gallery, complaint seeds, fund charts and projects, and testimonials are empty. `fundSummary` is null. The dated opening shown in the calendar comes from the active profile. The app serves these files publicly and has no write endpoints, database or authentication.

## Content management

1. In the [registry](../../src/app/core/config/worker-profiles.ts), edit a profile record or add another under its own ID. Set `ACTIVE_PROFILE` to the record to build. A different profile can select its own civic JSON. The route and component structure are shared.
2. Verify identity and ward against current municipal records. Preserve the link which verifies a social account and publish only its public handle and destination. Use a confirmed public office channel for contact.
3. For each activity, provide source links documenting the representative's role and the status being published. Record a date or location only when supported. [Activity classifications](../modules/DEVELOPMENT_WORKS.md)
4. Place authorized media under [`public/assets/images/`](../../public/assets/images). Store the original source and reuse licence or written permission alongside credit and meaningful alt text. Keep optional image fields empty until publication rights are confirmed. A public listing or social photo by itself supplies no reuse grant.
5. Leave unsupported collections empty. Keep English, Hindi and Marathi keys aligned when adding a category, activity kind, status or election indicator.

## State ownership

| Owner                                                                                                                                   | State and lifetime                                                                                              |
| --------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| [`CivicDataService`](../../src/app/core/services/civic-data.service.ts)                                                                 | Root signals for loaded JSON, loading and error. A successful read adds 450 ms of simulated delay.              |
| [`ComplaintService`](../../src/app/core/services/complaint.service.ts)                                                                  | In-memory local entries and pending counts. Preview records disappear on reload.                                |
| [`LanguageService`](../../src/app/core/services/language.service.ts) and [`ThemeService`](../../src/app/core/services/theme.service.ts) | Document language and theme. Preserve the existing local-storage keys for compatibility with saved preferences. |
| [`MotionService`](../../src/app/core/services/motion.service.ts)                                                                        | Current reduced-motion signal.                                                                                  |
| Feature components                                                                                                                      | Form values, filters, selected dates, dialog visibility and local feedback.                                     |

## Failure handling

| Scenario                            | Current behavior                                                                                                                                                                                       |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Civic JSON request or parse failure | The service clears `loading`, publishes null and sets an error. The shell shows its translated alert. The compiled profile, sourced works and public contact still render. Reload retries the request. |
| JSON has the wrong shape            | An HTTP generic gives only the expected TypeScript shape. Missing required collections can fail at the point of use.                                                                                   |
| Locale JSON fails                   | The permissive loader substitutes an empty dictionary. English supplies keys when available. Storage failures leave preferences in memory.                                                             |
| Portrait missing or unable to load  | Hero and about use the local neutral image. Optional activity media is omitted when the record has no permitted image.                                                                                 |
| A lazy bundle fails                 | Angular handles the route or deferred error without a custom recovery view. This path is separate from civic JSON failure.                                                                             |

## External and browser integrations

- The contact panel links to the public office directions, social sites and official MyBMC services. The app locally generates the QR from the municipal assistant's WhatsApp URL. [BMC Citizen Health Portal](https://health.mcgm.gov.in/en/)
- The existing clipboard and CSV actions operate through browser APIs. The CSV action appears when verified project rows are supplied. Complaint and feedback preview input stays in memory.
- [`src/index.html`](../../src/index.html) requests Google Fonts. Availability affects font inlining in production builds and the chosen browser font when a system fallback is used.
