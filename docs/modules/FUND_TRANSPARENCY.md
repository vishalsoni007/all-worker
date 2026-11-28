# Ward fund information

The `#funds` section displays an unavailable-data message for Ward 107. Its [civic dataset](../../public/assets/data/civic-data.json) has a null summary and empty project and chart collections. The previous fictional figures were removed.

[`TransparencyComponent`](../../src/app/features/public/transparency/transparency.component.ts) retains the existing indicators, charts, searchable ledger and confirmed local CSV export for a profile with sourced finance records. Each view renders only when its respective collection is present. The search combines a trimmed case-insensitive query with area and project status. The ledger starts at six rows. Export includes all available ledger rows in fixture order and disregards table filters, pagination and sort. It uses a UTF-8 BOM, quoted cells and amounts in rupees. No export action appears while project records are unavailable.
