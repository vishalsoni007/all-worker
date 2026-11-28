# Dr. Neil Somaiya public information portfolio

Independent public information about Dr. Neil Somaiya, elected Brihanmumbai Municipal Corporation councillor for Ward 107 in Mulund West, Mumbai, Maharashtra. The profile includes his BJP affiliation, sources, public activity records and municipal-service links. [BMC Civic Diary](https://portal.mcgm.gov.in/irj/go/km/docs/documents/HomePage%20Data/BMC%20Diary/BMC_English%20Diary_2026.pdf) [Ward 107 result](https://indianexpress.com/article/cities/mumbai/bmc-municipal-corporation-election-results-2026-full-list-ward-wise-winners-10477032/)

## Setup

Run from this directory. See the [developer guide](docs/setup/DEVELOPMENT.md) for supported tools, font inlining and regression checks.

```powershell
npm.cmd ci
npm.cmd start
npm.cmd test -- --watch=false
npm.cmd run build
```

Open `http://localhost:4200/`. On shells that resolve `npm` without PowerShell execution restrictions, use `npm`.

## What the site shows

- The profile, ward, documented election result and source links.
- A category-filtered activity list and dated public events. Each activity identifies its type and status. The Mulund dialysis centre entry records attendance at a BMC opening. The birth-registration audit entry records a council motion.
- Public office information, social profile links, official MyBMC complaint directions, and a QR code for the municipal WhatsApp assistant.
- Public scheme guides with links to official government information. The complaint and feedback forms remain local previews, with entries cleared on reload.
- A neutral local portrait placeholder. Activity photos, ward fund figures and testimonials require verified source data and, where applicable, permission to publish.

## Maintain the content

Edit the active record in [`worker-profiles.ts`](src/app/core/config/worker-profiles.ts). It contains the profile, ward, working areas, activities, source links and public contact details. The [civic JSON](public/assets/data/civic-data.json) supplies the secondary collections, and [locale dictionaries](public/assets/i18n) supply interface text. The [data guide](docs/technical/DATA_AND_INTEGRATIONS.md#content-management) explains evidence, licensed images and adding another record.

The app keeps its Angular and PrimeNG layout, keyboard controls, light/dark themes and reduced-motion handling. See the [documentation index](docs/README.md) for module details and [AGENTS.md](AGENTS.md) for repository conventions.
