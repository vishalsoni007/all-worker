# Product overview

**Ward 45 Jan Seva Portfolio** presents the work and services of a fictional Mumbai municipal representative, Rajesh “Bhau” Patil. The product brings sample development projects, public spending, ward activities and citizen assistance into one public page. The [project README](../../README.md) and [site configuration](../../src/app/core/config/site.config.ts) identify the portfolio as a demo. Treat its people, projects, figures and office contact information as sample material.

## Audience and access

The interface serves visitors looking for ward information and residents trying civic service workflows. Everyone uses the same public page. A visitor can read all published demo content, submit a simulated complaint, look up a sample or locally created ID, add feedback, download the ledger and open contact links. Withdrawal is available for complaints created in the current app instance. It is a local rule based on the in-memory complaint list. The app has no login, account management, staff dashboard, roles, route guards or authenticated access.

## Scope and implementation status

| Capability                                                           | Status in this repository                                                                                                                                           |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Representative and impact](../modules/REPRESENTATIVE_AND_IMPACT.md) | Implemented with sample profile, service history and indicators.                                                                                                    |
| [Development works](../modules/DEVELOPMENT_WORKS.md)                 | Implemented with filters, illustrated before/after comparisons and a schematic area map.                                                                            |
| [Complaints](../modules/COMPLAINTS.md)                               | Implemented as an in-memory demo. Live intake, photo transfer, staff processing and cross-device tracking are missing.                                              |
| [Scheme guidance](../modules/SCHEME_GUIDANCE.md)                     | Guidance and local dialog are implemented. The request action shows a toast. Application processing and appointment booking are missing.                            |
| [Events and notices](../modules/EVENTS_AND_NOTICES.md)               | Implemented with fixture dates, a date filter, notices and a sample gallery. Live updates and registrations are missing.                                            |
| [Fund transparency](../modules/FUND_TRANSPARENCY.md)                 | Implemented with sample indicators, charts, ledger filters and local CSV export. A live financial feed is missing.                                                  |
| [Citizen feedback](../modules/CITIZEN_FEEDBACK.md)                   | Implemented in memory. Persistence, publication and moderation are missing.                                                                                         |
| [Contact](../modules/CONTACT.md)                                     | Implemented as outbound links and a WhatsApp QR. The office map is a visual placeholder. Contact destinations require verification before real use.                 |
| [Language and theme](../modules/PUBLIC_SHELL.md)                     | English, Hindi and Marathi UI dictionaries and persisted light/dark preferences are implemented. Fixture prose and some inline copy stay the same across languages. |

`Planned` in the civic data describes individual projects. No committed product roadmap or specification was present in the audited checkout. The production notes in the original README identify future work for real-world use.

## Resident journeys

1. **Review local work.** Open Kaam, filter by civic category, move a comparison slider, or choose a map area to see its localities and sample statistics.
2. **Try a complaint.** Choose a locality and category, enter sample details, and submit. Use the generated ID in the tracker, or select a seeded example to see a later stage. Confirm withdrawal for a complaint created in the same app instance.
3. **Find a scheme or event.** Open a scheme guide for the process, eligibility and required documents. Select a calendar day to see matching fixture events or clear the date for the full list.
4. **Review fund usage.** Inspect the charts and ledger, narrow the table by search, area or status, or confirm an export of the full demo ledger.
5. **Leave feedback or reach out.** Add a local testimonial, view office details, or open the appropriate outbound contact link.
