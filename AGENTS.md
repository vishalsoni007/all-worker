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
- Before changing a fixture field, service, provider or shared component, check its callers in the [module dependency map](docs/architecture/SYSTEM_ARCHITECTURE.md#module-dependencies). For `wardAreas`, verify both the works map and complaint locality selector. For changes to HTTP or storage, preserve or explicitly document the [failure behavior](docs/technical/DATA_AND_INTEGRATIONS.md#failure-handling).

## Validate and document

- Use `npm ci` when installing from the lockfile. For code changes, run `npm test -- --watch=false` and `npm run build`. In PowerShell, use `npm.cmd` if policy blocks `npm.ps1`. Report which build configuration was validated if font inlining blocks the production command.
- Add a focused regression test for changed behavior the root specs do not cover. Use the [automated cases and browser checks](docs/setup/DEVELOPMENT.md#automated-regression-checks) for the areas touched. Report any unverified browser flow.
- For documentation changes, verify Markdown links, anchors and source paths. Update the index when coverage changes. Use `git diff --name-only` and `git status --short` to confirm the expected scope. Preserve application files, config and the lockfile during documentation-only work.
