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
3. Lookup trims input and compares case-insensitively, searching newer local records before seeded ones. An unmatched or empty ID clears the result and shows the not-found alert. The stepper selects one of `Received → In Progress → Resolved` from the record and displays that stage's detail. The fixture includes `W45-2026-1045` as resolved and `W45-2026-1251` as received.
4. Withdrawal eligibility is an exact ID check against the locally created records. The dialog defaults to cancel. Confirming removes the local record, clears the active lookup and clears the success card if it shows the same record. Cancelling preserves the record. Seeded records ordinarily have no withdrawal action. A generated ID collision can make lookup and withdrawal ambiguous.
5. The bar chart copies seed aggregates and adds pending counts for mapped local submissions. `Road / Pothole` maps to `Road`, `Street Light` maps to `Light`, and `Paani`, `Safai`, `Drainage` and `Health` map to matching rows. `Other` and missing chart rows contribute nothing. Withdrawal removes the local contribution. Resolved totals come from the fixture.

## Data and limitations

The [civic fixture](../technical/DATA_AND_INTEGRATIONS.md) supplies locality options, seed records and chart totals. New records reset on reload. The generated ID uses the browser's local year, while `createdAt` and the initial stage date derive from UTC ISO timestamps. Later stages of a new record contain explanatory text and can only be seen as pending in this demo. Selections and form values stay in the browser.

The missing-fixture state leaves the locality options and seed lookup empty. The local submission observable has a success callback and no error callback. If it is replaced with a fallible API, the form will need a failure path that clears the pending state and preserves input for retry. The copy button shows a toast even when the Clipboard API is unavailable or the write rejects. The ID remains in the success card for manual copying. See [regression checks](../setup/DEVELOPMENT.md#automated-regression-checks).
