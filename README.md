# Ward 45 Jan Seva Portfolio

A polished, responsive public-service portfolio demo for a fictional Mumbai Nagarsevak. It presents development work, citizen complaint intake/tracking, government-scheme guidance, events, transparent fund usage, citizen feedback, and direct ward-office contact in English, Hindi, and Marathi.

> **Demo only:** Rajesh “Bhau” Patil, Jan Vikas Aghadi, all citizen names, complaint IDs, projects, figures, and contact details in this repository are realistic fictional sample data. This project does not represent or endorse a real person or political organization.

## Highlights

- Angular 21 standalone, OnPush components, signals, lazy route, and below-fold `@defer` blocks
- PrimeNG 21 with Aura `definePreset`, saffron/navy branding, light/dark modes
- English / हिंदी / मराठी translation resources with persisted language choice
- GSAP + ScrollTrigger hero/parallax/reveals and Angular route/form transitions
- Accessible count-up directive, before/after slider, interactive SVG ward map, and reduced-motion fallbacks
- Reactive complaint and feedback forms, mock complaint IDs, tracking timeline, toast, and confetti
- PrimeNG charts, table, date picker, carousel, Galleria, Timeline, Tabs, Dialog, FileUpload, Rating, and more
- Local JSON mock APIs and local SVG demo art—no backend, keys, tracking scripts, or remote image service

## Requirements

- Node.js `20.19+` (or a version supported by Angular 21)
- npm `10+`

Angular 22 was current when this demo was created, but it requires Node `22.22.3+`. Angular `21.2.24` is intentionally pinned as the newest supported Angular LTS for the provided Node `20.19.5` environment. All packages use exact versions for reproducible installs.

## Setup

```powershell
npm install
npm start
```

Open `http://localhost:4200`. The development command is long-running, so run it manually in a terminal. Create an optimized build with:

```powershell
npm run build
```

## Demo interactions

- Switch Hindi / English / Marathi and light/dark mode from the navbar.
- Drag or keyboard-control any development work comparison slider.
- Select a Ward 45 area on the inline map with mouse, Enter, or Space.
- Submit a valid complaint to receive a generated `W45-YYYY-NNNN` ID.
- Track `W45-2026-1045` (resolved) or `W45-2026-1188` (in progress).
- Open a scheme guide, filter events by date, search fund projects, download the demo CSV, add feedback, or scan the WhatsApp QR.

## Customization

### Change the Nagarsevak name, ward, contact, or social links

Edit `src/app/core/config/site.config.ts`. This is the central identity configuration used by the hero, navbar, floating WhatsApp link, contact area, and footer.

Profile copy loaded as mock content is in `public/assets/data/civic-data.json` under `representative` and `contact`; update those entries too when replacing the demo identity.

### Change the portrait and local images

1. Add the new optimized image under `public/assets/images/`.
2. Change `portrait` in `src/app/core/config/site.config.ts` and `representative.portrait` in `public/assets/data/civic-data.json`.
3. Keep meaningful `alt` copy in the relevant component/data record.

Development before/after and past-event artwork paths also live in `civic-data.json`. SVG placeholders can be replaced with AVIF/WebP/JPEG/PNG assets; retain explicit dimensions to prevent layout shift.

### Change brand colors

- Site CSS variables: `src/styles/abstracts/_variables.scss`
- PrimeNG Aura semantic tokens: `src/app/core/theme/nagarsevak.preset.ts`
- Central reference values: `src/app/core/config/site.config.ts`

Keep text/surface combinations at accessible contrast levels and verify both `.app-dark` and light themes.

### Change translations

Edit:

- `public/assets/i18n/en.json`
- `public/assets/i18n/hi.json`
- `public/assets/i18n/mr.json`

To add another language, create its JSON file and add its code/label in `src/app/core/services/language.service.ts`. Data-driven civic descriptions intentionally use conversational Hinglish for the demo and can be localized by splitting the dataset per locale or storing translation keys.

### Change mock civic data

Edit `public/assets/data/civic-data.json`. Its shape is typed by `src/app/core/models/civic.models.ts` and includes:

- representative journey and impact counters
- development works and ward-map areas
- demo complaints and chart totals
- schemes, events, notices, and gallery images
- fund summary/projects/chart rows
- testimonials, ticker items, and contact details

`CivicDataService` simulates network latency with RxJS and exposes the response as signals. `ComplaintService` creates complaints in memory only; uploaded photos are not transmitted.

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

```text
src/app/
├── core/        # config, models, services, PrimeNG preset
├── shared/      # reusable civic components and directives
└── features/public/
    ├── shell, navbar, hero, about, impact, works
    ├── complaints, schemes, events, transparency
    └── voices, contact, footer
```

The formal Kiro spec is under `.kiro/specs/nagarsevak-portfolio/`:

- `requirements.md`
- `design.md`
- `tasks.md`

## Accessibility and privacy

The experience includes a skip link, semantic landmarks, keyboard-operable map/slider controls, labelled form fields, visible focus, status text in addition to color, meaningful image descriptions, and a global `prefers-reduced-motion` mode that disables marquees/confetti/decorative animation. No submitted value leaves the browser in this no-backend demo.

## Production notes

Before deploying a real public-service website, replace every demo record, verify phone/WhatsApp/email destinations, connect forms to an authenticated and privacy-reviewed API, add consent/retention policies, secure uploads, validate translations with native speakers, and perform WCAG and security audits.
