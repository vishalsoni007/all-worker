# Ward 45 Jan Seva Portfolio documentation

Ward 45 Jan Seva Portfolio is a single-page Angular demo for a fictional Mumbai ward representative. The app lives in the nested `all-worker` Git repository, and paths in this documentation are relative to that repository unless otherwise indicated. The [project README](../README.md) covers setup and demo interactions.

| Start here                                                    | Covers                                                                   |
| ------------------------------------------------------------- | ------------------------------------------------------------------------ |
| [Product overview](product/PRODUCT_OVERVIEW.md)               | Audience, access, scope, feature status and resident journeys            |
| [System architecture](architecture/SYSTEM_ARCHITECTURE.md)    | Bootstrap, routing, feature boundaries, stack and rendering              |
| [Data and integrations](technical/DATA_AND_INTEGRATIONS.md)   | Static HTTP contracts, models, state lifetimes and external destinations |
| [Developer setup and build](setup/DEVELOPMENT.md)             | Toolchain, configuration, local checks and static deployment             |
| [Architecture findings](maintenance/ARCHITECTURE_FINDINGS.md) | Behavior gaps, deployment constraints and test coverage                  |
| [Cleanup audit](maintenance/CLEANUP_REPORT.md)                | Usage evidence, risk, removal candidates and files to retain             |
| [Agent guide](../AGENTS.md)                                   | Repository conventions and validation commands for AI-assisted changes   |

Jump to the [product roadmap](product/PRODUCT_OVERVIEW.md#product-roadmap), [module dependency map](architecture/SYSTEM_ARCHITECTURE.md#module-dependencies), [failure handling](technical/DATA_AND_INTEGRATIONS.md#failure-handling), or [regression checks](setup/DEVELOPMENT.md#automated-regression-checks).

## Module guides

| Guide                                                             | Screens and responsibilities                                 |
| ----------------------------------------------------------------- | ------------------------------------------------------------ |
| [Public shell](modules/PUBLIC_SHELL.md)                           | Navigation, language, theme, ticker and shared page behavior |
| [Representative and impact](modules/REPRESENTATIVE_AND_IMPACT.md) | Homepage hero, profile, service history and impact counters  |
| [Development works](modules/DEVELOPMENT_WORKS.md)                 | Project filters, comparison cards and ward area map          |
| [Complaints](modules/COMPLAINTS.md)                               | Intake, attachment selection, lookup, withdrawal and chart   |
| [Scheme guidance](modules/SCHEME_GUIDANCE.md)                     | Scheme cards, eligibility, document lists and help dialog    |
| [Events and notices](modules/EVENTS_AND_NOTICES.md)               | Calendar, notices and event gallery                          |
| [Fund transparency](modules/FUND_TRANSPARENCY.md)                 | Fund indicators, charts, ledger and CSV                      |
| [Citizen feedback](modules/CITIZEN_FEEDBACK.md)                   | Testimonial carousel and local feedback form                 |
| [Contact](modules/CONTACT.md)                                     | Office details, contact actions, WhatsApp QR and helplines   |
