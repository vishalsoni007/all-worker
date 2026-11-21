# Working on Ward 45 Jan Seva Portfolio

Ward 45 Jan Seva Portfolio is a fictional Mumbai ward-service demo. Work from this directory. The npm package and Angular workspace project are both named `worker`. See the [documentation index](docs/README.md) for implementation details.

## Where to work

- `src/main.ts`, `src/app/app.config.ts` and `src/app/app.routes.ts` bootstrap Angular 21 and lazy-load the single public shell.
- `src/app/features/public/` holds standalone OnPush section components. Follow the existing kebab-case filenames, PascalCase classes, `app-` selectors and `*.component.ts` naming. Use `shared/` for genuinely reusable components, directives and animation helpers.
- `src/app/core/` owns service state, the typed civic data model, site settings and the lazy PrimeNG Aura preset. `public/assets/` holds the civic fixture, locale dictionaries and images.
- `src/styles.scss` loads global Sass tokens, base rules and utilities. Section styles belong in `src/styles/components/` and use BEM-style names. Most section styles are globally scoped, so keep selectors specific. Follow the [editor](.editorconfig) and [formatter](.prettierrc) settings.

## Protect existing behavior

- Use signals for local and shared UI state, computed values for derivations, and reactive forms for intake and feedback. Keep civic reads in `CivicDataService` and complaint mutations and lookup in `ComplaintService`. Keep browser storage limited to language and theme preferences.
- Preserve complaint ID lookup, session-only withdrawal, chart aggregation, local calendar date matching and all-row CSV export unless the task changes those rules. Keep form values and selected photos local in the demo.
- Update English, Hindi and Marathi dictionaries together when changing translated UI. Preserve stable section IDs, keyboard operation, focus and status announcements, and reduced-motion behavior. Check deep links when changing deferred section composition.
- Keep fixture shape and data-derived translation keys aligned with their consumers. For contact or branding changes, review both `site.config.ts` and `civic-data.json` along with hard-coded destinations listed in the [contact guide](docs/modules/CONTACT.md).

## Validate and document

- Run `npm ci` for a lockfile-based installation, `npm test -- --watch=false` for tests, and `npm run build` for the production build. In PowerShell, use `npm.cmd` if script execution policy blocks `npm.ps1`. See [setup](docs/setup/DEVELOPMENT.md) for the font-inlining dependency and local smoke checks.
- Update the relevant module and data documentation when behavior, integration contracts or setup changes. Add regression coverage for changed behavior where the existing shell tests provide no coverage. Preserve the lockfile and runtime configuration during documentation-only work.
