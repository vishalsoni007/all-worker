# Complaints

The complaint section at `#complaints` contains an intake form, lookup by complaint ID, status stepper and resolved-versus-pending chart. [`ComplaintsComponent`](../../src/app/features/public/complaints/complaints.component.ts) owns the reactive form, selected filename, pending state and current lookup. [`ComplaintService`](../../src/app/core/services/complaint.service.ts) owns in-memory additions, lookup and withdrawal. [`complaints.scss`](../../src/styles/components/complaints.scss) styles the section.

## Form rules

| Field       | Current rule                                                                                                                              |
| ----------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| Name        | Required, minimum two characters.                                                                                                         |
| Mobile      | Required, exactly 10 digits beginning with 6, 7, 8 or 9.                                                                                  |
| Locality    | Required. Grouped options come from `wardAreas.localities` and store the locality and area name together.                                 |
| Category    | Required. Road / Pothole, Paani, Street Light, Safai, Drainage, Health or Other.                                                          |
| Description | Required, 15 to 500 characters.                                                                                                           |
| Photo       | Optional image selection with a 5,000,000-byte limit in the PrimeNG picker. The form passes the filename to the local submission payload. |

## Submit, track and withdraw

1. Submit marks inputs touched. If invalid, the component focuses the first invalid field and shows a warning. For valid input, the service creates a record with `Received` status and a `W45-YYYY-NNNN` ID, using the current year and a random four-digit suffix. It returns the record after an 850 ms simulated delay.
2. The component saves the returned record in the service, fills the tracker with the new ID, shows the ID and a success toast, resets form values and filename, and fires confetti when motion is enabled.
3. Lookup trims input and compares case-insensitively against current and seeded records. The stepper reflects `Received → In Progress → Resolved` and displays detail from the selected record. For example, the fixture includes `W45-2026-1045` as resolved and `W45-2026-1251` as received.
4. A record created during the current app instance can be withdrawn after confirmation. Withdrawal removes the in-memory record and clears the active lookup UI. Seeded examples have no withdrawal action.
5. The bar chart copies seed aggregates and adds pending counts for matching categories on local submissions. Removing a local record removes its contribution. `Other` has no chart category mapping.

## Data and limitations

The flow is implemented as a demo using the [civic fixture](../technical/DATA_AND_INTEGRATIONS.md). The component uses the PrimeNG picker to select files locally. It has no upload destination and sends no form values over HTTP. It uses the Clipboard API for the copy action. New records reset on reload, status does not advance automatically, and the ID generator does not enforce uniqueness. Live processing, ownership verification and persistent tracking are absent.
