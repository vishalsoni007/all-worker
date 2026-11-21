# Scheme guidance

The Yojana section at `#yojana` lists sample public schemes and guides residents through example application steps. [`SchemesComponent`](../../src/app/features/public/schemes/schemes.component.ts) renders the cards and PrimeNG dialog, with styling in [`schemes.scss`](../../src/styles/components/schemes.scss).

Each card takes its name, category, summary, icon, eligibility and document list from `CivicDataService.data().schemes`. It previews up to two eligibility items and two documents while displaying the total document count. Opening the guide sets the selected scheme and shows tabs for ordered process steps, all eligibility items and all required documents. Selection and dialog visibility are local signals.

The request-help action closes the guide and posts a local success toast that includes the scheme name. A separate contact affordance is a hard-coded ward office phone link. Guide content and the dialog are implemented on the [civic fixture](../technical/DATA_AND_INTEGRATIONS.md). There is no eligibility computation, submission endpoint, appointment state, file collection or integration with a government portal. Sample guidance has no live verification workflow.
