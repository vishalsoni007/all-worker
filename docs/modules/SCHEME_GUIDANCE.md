# Scheme guidance

[`SchemesComponent`](../../src/app/features/public/schemes/schemes.component.ts) uses the existing cards and guide dialog at `#yojana`. Each card previews eligibility and documents. The dialog retains the process, eligibility and document tabs and links to the relevant government source through `Scheme.sourceUrl`.

The [civic JSON](../../public/assets/data/civic-data.json) includes two government guides. Current instructions and document requirements come from the linked official services. The portfolio collects no scheme applications or documents. [MahaDBT scheme finder](https://mahadbt.maharashtra.gov.in/FindEligibleSchemes/FindEligibleSchemes) [National Health Mission Maharashtra](https://nhm.maharashtra.gov.in/en/publication/mahatma-jyotirao-phule-jan-arogya-yojana/)
