# Civic complaint help

The `#complaints` section links to the official MyBMC complaint instructions and retains the local complaint preview. The preview creates entries in memory for the current tab. Its ID tracks the preview and is separate from BMC complaint numbers. [Official MyBMC instructions](https://portal.mcgm.gov.in/irj/portal/anonymous/qlChecklistGSp?guest_user=english)

## Form rules

| Field             | Current rule                                                                                                                               |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Name              | Required, minimum two characters.                                                                                                          |
| Mobile            | Required, exactly 10 digits beginning with 6, 7, 8 or 9.                                                                                   |
| Area and category | Both required. The area options come from the active profile's working areas. The category comes from the existing complaint form options. |
| Description       | Required, 15 to 500 characters.                                                                                                            |
| Photo             | Optional image selection with a 5,000,000-byte limit. The preview uses the filename locally.                                               |

## Save, look up and remove

1. [`ComplaintsComponent`](../../src/app/features/public/complaints/complaints.component.ts) focuses the first invalid field on invalid submission. Valid submission calls [`ComplaintService`](../../src/app/core/services/complaint.service.ts), which returns an ID in `W<ward>-YYYY-NNNN` form after 850 ms and adds it to the current tracker.
2. Lookup trims input and compares case-insensitively. The stepper marks the saved preview and points to MyBMC for official status. A missing ID shows the not-found state.
3. Only locally created records can be removed. Confirming clears the tracked result and removes the record's contribution to the local chart. Cancel preserves the entry.
4. The chart creates a pending row when a mapped category is first used. `Road / Pothole` maps to `Road` and `Street Light` to `Light`. `Other` is trackable without adding a chart row. The active dataset has no seeded cases or ward statistics.

The form values and selected filename remain local and are cleared by reload. Preview IDs are generated randomly and may collide. Copy uses the Clipboard API, and a success toast can appear even if copying fails. The ID remains visible for manual copying.
