# Working on the councillor portfolio

The Angular workspace and npm project are named `worker`. The first public profile is Dr. Neil Somaiya, BMC Ward 107, Mulund West. Work from this directory and use the [documentation index](docs/README.md) to find owners and contracts.

## Where to work

- `src/app/features/public/` contains standalone OnPush sections. Follow kebab-case files, PascalCase classes, `app-` selectors and existing `*.component.ts` names. Prefer existing shared components and directives.
- Keep identity, civic activity, ward and contact content in [`worker-profiles.ts`](src/app/core/config/worker-profiles.ts). Keep public scheme and secondary civic collections in the active profile's civic JSON. [Data and integration guide](docs/technical/DATA_AND_INTEGRATIONS.md)
- Use existing global tokens and BEM-style class names for section styles. Preserve the Angular router, viewport-deferred sections and existing theme.

## Protect verified content and behavior

- Cite the source of each publishable activity, date, location and status. Record the representative's role separately from the responsible agency. Publish an optional photo only with verified identity, documented reuse rights, credit and alt text. [Content management](docs/technical/DATA_AND_INTEGRATIONS.md#content-management)
- Keep form entries and selected photos local. Preserve complaint lookup, local withdrawal, mapped chart aggregation, local calendar matching and all-row export when data is available.
- Preserve keyboard operation, focus, section IDs, status announcements and reduced motion. Keep English, Hindi and Marathi UI keys aligned. Profile and scheme prose can remain shared.
- Check all consumers before changing shared profile fields. In particular, `workingAreas` feeds both the works map and complaint selector. [Dependency map](docs/architecture/SYSTEM_ARCHITECTURE.md#module-dependencies)

## Validate and document

- Use `npm ci` for installation. Run `npm test -- --watch=false` and `npm run build` for code changes. In PowerShell, use `npm.cmd` if policy blocks `npm.ps1`. Report any build override or unverified browser flow. [Regression checks](docs/setup/DEVELOPMENT.md#automated-regression-checks)
- Add focused tests for changed behavior beyond the root specs. Update the affected guide, verify Markdown links and use Git status to confirm scope. Keep runtime files untouched for documentation-only work.
