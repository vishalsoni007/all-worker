# Scheme guidance

The Yojana section at `#yojana` lists sample public schemes and guides residents through example application steps. [`SchemesComponent`](../../src/app/features/public/schemes/schemes.component.ts) renders the cards and PrimeNG dialog, with styling in [`schemes.scss`](../../src/styles/components/schemes.scss).

Each card takes its name, category, summary, icon, eligibility and document list from `CivicDataService.data().schemes`. It previews up to two eligibility items and two documents while displaying the total document count. Opening the guide sets the selected scheme and shows tabs for ordered process steps, all eligibility items and all required documents. Selection and dialog visibility are local signals.

The request-help action closes the guide and posts a local success toast with the scheme name. The demo callback text corresponds to no saved or sent request. A separate contact action is a hard-coded ward office phone link. Both the cards and that link depend on the [civic fixture](../technical/DATA_AND_INTEGRATIONS.md) being available. Eligibility and document lists are informational. No eligibility computation, submission endpoint, appointment state or file collection is implemented.
