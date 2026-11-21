# Product overview

**Ward 45 Jan Seva Portfolio** presents the work and services of a fictional Mumbai municipal representative, Rajesh “Bhau” Patil. The product brings sample development projects, public spending, ward activities and citizen assistance into one public page. The [project README](../../README.md) and [site configuration](../../src/app/core/config/site.config.ts) identify the portfolio as a demo. Treat its people, projects, figures and office contact information as sample material.

## Audience and access

The interface serves visitors looking for ward information and residents trying civic service workflows. Everyone uses the same public page. A visitor can read all published demo content, submit a simulated complaint, look up a sample or locally created ID, add feedback, download the ledger and open contact links. Withdrawal is available for complaints created in the current app instance. It is a local rule based on the in-memory complaint list. The app has no login, account management, staff dashboard, roles, route guards or authenticated access.

## Product roadmap

### Implemented in the demo

- **Public information.** [Representative profile and impact](../modules/REPRESENTATIVE_AND_IMPACT.md), [development works](../modules/DEVELOPMENT_WORKS.md), [events and notices](../modules/EVENTS_AND_NOTICES.md), and [fund KPIs, ledger and CSV](../modules/FUND_TRANSPARENCY.md) use the public fixture. These features use sample content by design.
- **Public page controls.** [Navigation and preferences](../modules/PUBLIC_SHELL.md) provide one page, section links, and persistent light/dark and language choices when storage is available. See the [deferred-navigation finding](../maintenance/ARCHITECTURE_FINDINGS.md) for cold links.
- **Guidance and handoffs.** [Scheme guides](../modules/SCHEME_GUIDANCE.md) show steps, eligibility and documents. [Contact](../modules/CONTACT.md) provides office information, outbound links and a locally generated WhatsApp QR.

### Partially implemented for real-world use

| Capability                                         | Working demo behavior                                              | Current boundary                                                                                                                              |
| -------------------------------------------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| [Complaints](../modules/COMPLAINTS.md)             | Intake, tracking, local withdrawal and a reactive pending chart.   | Records reset on reload. The photo picker supplies a filename. Live intake, staff processing, upload and tracking across sessions are absent. |
| [Citizen feedback](../modules/CITIZEN_FEEDBACK.md) | A submitted rating and comment appear in the same page's carousel. | Feedback has no persistence, review queue or public publication.                                                                              |
| [Scheme help](../modules/SCHEME_GUIDANCE.md)       | The guide closes and shows a confirmation toast.                   | The action creates no callback or appointment.                                                                                                |
| [Localization](../modules/PUBLIC_SHELL.md)         | English, Hindi and Marathi dictionaries translate the app UI.      | Fixture prose, inline copy and some widget strings remain outside the dictionaries.                                                           |

### Planned production work recorded in the README

The [production notes](../../README.md#production-notes) describe prerequisites for a real public-service site. The sequence below groups those prerequisites by dependency. The repository records no committed release, owner or target date for them.

1. **Verify public content and destinations.** Replace demo content, verify ward-office destinations and validate translations with native speakers.
2. **Define data handling before connecting forms.** Agree on consent and retention, review authentication and privacy for the API, and define secure file handling before accepting uploads.
3. **Validate the release.** Run accessibility and security audits before publishing a real service.

`Planned` in the civic fixture is a project status for works and ledger records. The product roadmap above concerns the website.

## Resident journeys

1. **Review local work.** Open Kaam, filter by civic category, move a comparison slider, or choose a map area to see its localities and sample statistics.
2. **Try a complaint.** Choose a locality and category, enter sample details, and submit. Use the generated ID in the tracker, or select a seeded example to see a later stage. Confirm withdrawal for a complaint created in the same app instance.
3. **Find a scheme or event.** Open a scheme guide for the process, eligibility and required documents. Select a calendar day to see matching fixture events or clear the date for the full list.
4. **Review fund usage.** Inspect the charts and ledger, narrow the table by search, area or status, or confirm an export of the full demo ledger.
5. **Leave feedback or reach out.** Add a local testimonial, view office details, or open the appropriate outbound contact link.
