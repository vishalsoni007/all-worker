# Events and notices

[`EventsComponent`](../../src/app/features/public/events/events.component.ts) renders the `#events` section with a PrimeNG date picker, event cards, notice board and past-event gallery. [`events.scss`](../../src/styles/components/events.scss) controls its layout and presentation.

| Screen element     | Data and business rule                                                                                                                                                             |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Date picker        | The component derives a set of marked days from `events[].date`. It compares the chosen date as local `YYYY-MM-DD` to avoid losing a day through UTC conversion.                   |
| Event list         | No selection shows all fixture events in fixture order. Choosing a date shows exact matches. The empty state action clears the selected date. There is no current-date comparison. |
| Notice board       | Always uses `notices` independently of the date filter. The `urgent` flag changes card/tag styling and enables a badge.                                                            |
| Past-event gallery | Uses local item and thumbnail paths in `gallery` with alt text from the fixture. Autoplay is disabled if reduced motion is active when the component initializes.                  |

Calendar filtering, notices and gallery use the [static civic fixture](../technical/DATA_AND_INTEGRATIONS.md). The “upcoming” action resets only the day filter, so past fixtures can reappear. A successfully loaded dataset with no events for the selected date shows an empty result. With a missing dataset the date picker remains, but the list, notice board and gallery are all omitted. Registration, live notices, reminders and calendar export are absent.
