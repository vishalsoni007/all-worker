# Ward 45 Jan Seva Portfolio

A responsive public-service portfolio demo for a fictional Mumbai Nagarsevak. It presents development work, simulated complaint intake and tracking, scheme guidance, events, fund usage, citizen feedback and ward-office contact links. The interface has English, Hindi and Marathi dictionaries, with shared civic fixture content.

> **Demo only:** Rajesh “Bhau” Patil, Jan Vikas Aghadi, all citizen names, complaint IDs, projects, figures, and contact details in this repository are realistic fictional sample data. This project does not represent or endorse a real person or political organization.

## Highlights

- Angular 21 standalone, OnPush components, signals, lazy route, and below-fold `@defer` blocks
- PrimeNG 21 with Aura `definePreset`, saffron/navy branding, light/dark modes
- English / हिंदी / मराठी translation resources with persisted language choice
- GSAP + ScrollTrigger hero/parallax/reveals and Angular route/form transitions
- Accessible count-up directive, before/after slider, interactive SVG ward map, and reduced-motion fallbacks
- Reactive complaint and feedback forms, mock complaint IDs, tracking stepper, toast, and confetti
- PrimeNG charts, table, date picker, carousel, Galleria, Timeline, Tabs, Dialog, FileUpload, Rating, and more
- Static civic and translation JSON, local SVG demo art, and Google Fonts with system fallbacks

## Requirements

See the [developer guide](docs/setup/DEVELOPMENT.md#local-setup) for the Node ranges declared by the pinned tooling and the npm version in the manifest.

## Setup

```powershell
npm ci
npm start
```

Open `http://localhost:4200/`. In PowerShell, use `npm.cmd` if script policy blocks `npm.ps1`. Use `npm run build` for an optimized build. The [build guide](docs/setup/DEVELOPMENT.md#validation) covers font inlining and regression checks.

## Demo interactions

- Switch Hindi / English / Marathi and light/dark mode from the navbar.
- Drag or keyboard-control any development work comparison slider.
- Select a Ward 45 area on the inline map with mouse, Enter, or Space.
- Submit a valid complaint to receive a generated `W45-YYYY-NNNN` ID.
- Track `W45-2026-1045` (resolved) or `W45-2026-1188` (in progress).
- Open a scheme guide, filter events by date, search fund projects, download the demo CSV, add feedback, or inspect the demo WhatsApp QR.

## Customization

### Change the Nagarsevak name, ward, contact, or social links

Start with [site configuration](src/app/core/config/site.config.ts) and the [setup configuration table](docs/setup/DEVELOPMENT.md#configuration). The [contact guide](docs/modules/CONTACT.md) maps fixture, configuration and inline values to the screens that use them.

### Change the portrait and local images

1. Add the new optimized image under `public/assets/images/`.
2. Change `portrait` in `src/app/core/config/site.config.ts` and `representative.portrait` in `public/assets/data/civic-data.json`.
3. Keep meaningful `alt` copy in the relevant component/data record.

Development before/after and past-event artwork paths also live in `civic-data.json`. SVG placeholders can be replaced with AVIF/WebP/JPEG/PNG assets; retain explicit dimensions to prevent layout shift.

### Change brand colors

- Update the [site CSS variables](src/styles/abstracts/_variables.scss) and [PrimeNG Aura semantic tokens](src/app/core/theme/nagarsevak.preset.ts).
- Keep the reference palette in [site configuration](src/app/core/config/site.config.ts) aligned with the rendered tokens. Review feature-specific chart colors separately.

Keep text/surface combinations at accessible contrast levels and verify both `.app-dark` and light themes.

### Change translations

Edit:

- `public/assets/i18n/en.json`
- `public/assets/i18n/hi.json`
- `public/assets/i18n/mr.json`

To add another language, create its JSON file and add its code/label in `src/app/core/services/language.service.ts`. Data-driven civic descriptions intentionally use conversational Hinglish for the demo and can be localized by splitting the dataset per locale or storing translation keys.

### Change mock civic data

Edit [`civic-data.json`](public/assets/data/civic-data.json) and review the [fixture schema and consumers](docs/technical/DATA_AND_INTEGRATIONS.md#civic-fixture-schema). Use fictional data for complaints and testimonials because the fixture ships as a public asset.

## SCSS organization

```text
src/styles/
├── abstracts/   # variables and mixins
├── base/        # reset and typography
├── layout/      # containers, sections, grids
├── components/  # BEM components and animation keyframes
└── utilities/   # small reusable helpers
```

Global styles are assembled in `src/styles.scss`. PrimeNG styling is token-driven; avoid ad-hoc hard-coded theme overrides when a semantic token or CSS variable is available.

## Architecture

See the [documentation index](docs/README.md) for the product scope, [system architecture](docs/architecture/SYSTEM_ARCHITECTURE.md), module guides and maintenance findings. Repository conventions for assisted development are in [AGENTS.md](AGENTS.md).

## Accessibility and privacy

The experience includes a skip link, semantic landmarks, keyboard-operable map and slider controls, labelled fields, visible focus, status text, image descriptions and reduced-motion handling. Complaint and feedback submissions stay in browser memory. See [integration boundaries](docs/technical/DATA_AND_INTEGRATIONS.md#external-and-browser-integrations) for network requests and contact handoffs.

## Production notes

Before deploying a real public-service website, replace demo records, verify phone, WhatsApp and email destinations, connect forms to an authenticated and privacy-reviewed API, define consent and retention policies, secure uploads, validate translations with native speakers, and perform accessibility and security audits. These checks inform the [product roadmap](docs/product/PRODUCT_OVERVIEW.md#product-roadmap).
