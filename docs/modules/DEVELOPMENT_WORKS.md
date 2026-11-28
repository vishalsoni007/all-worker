# Civic activities and working areas

The `#kaam` section presents source-backed activities from [`worker-profiles.ts`](../../src/app/core/config/worker-profiles.ts). [`WorksComponent`](../../src/app/features/public/works/works.component.ts) derives its filters from the active record, preserves the keyboard category chips, and shows each record's category, kind, status and sources. Date and location appear when available.

## Status and attribution

| Status      | Evidence required                                                                                                                            |
| ----------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `Completed` | A source documents an activity that took place, or completion of a project with the responsible agency and the representative's role stated. |
| `Ongoing`   | A source documents active work or implementation at the recorded time.                                                                       |
| `Proposed`  | A source documents a motion, request or proposal. Cite later evidence before changing its status.                                            |

The dialysis centre entry is a completed **public event**. BMC opened the facility and Dr. Somaiya attended. The birth registration audit entry is a **council motion** marked proposed. The sources establish his request for audits. [Dialysis centre opening report](https://www.freepressjournal.in/mumbai/bmc-opens-10-bed-dialysis-centre-at-mulund-hospital-facility-to-serve-up-to-50-patients-daily) [Council motion report](https://www.freepressjournal.in/amp/mumbai/mumbai-bmc-crackdown-on-bogus-birth-certificates-delays-genuine-corrections-corporators-seek-ward-level-powers)

## Media and map

An activity can show a licensed still image or reuse [`BeforeAfterComponent`](../../src/app/shared/components/before-after/before-after.component.ts) when a verified comparison pair is supplied. The native range control starts at 52% and ranges from 5% to 95%. Current records are text and citations because publication rights for associated photographs were not established.

[`WardMapComponent`](../../src/app/shared/components/ward-map/ward-map.component.ts) presents Mulund West as a keyboard-operable schematic. Selecting it opens the ward details and leaves the category filter unchanged. The shapes are illustrative. The same [working-area record](../technical/DATA_AND_INTEGRATIONS.md#profile-and-civic-records) supplies the complaint selector.
