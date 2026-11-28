# Events and notices

[`EventsComponent`](../../src/app/features/public/events/events.component.ts) renders the date picker, event cards and notice board at `#events`. Its sources are the active profile's dated public events and any separate entries in the [civic JSON](../../public/assets/data/civic-data.json). Each source-backed event can link to its coverage. The current calendar includes the dialysis centre opening on 1 November 2026. [Event report](https://www.freepressjournal.in/mumbai/bmc-opens-10-bed-dialysis-centre-at-mulund-hospital-facility-to-serve-up-to-50-patients-daily) [Same-day reporting](https://marathi.bombaysamachar.com/mumbai/mulund-bmc-hospital-dialysis-centre-ashish-shelar/)

| Screen element | Current rule                                                                                                                                                    |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Date filter    | Picker markers and filtering use local `YYYY-MM-DD`. No selection shows all listed dates, including past events. A date with no matches offers a reset.         |
| Event cards    | Titles and dates are required. Time and location appear only when the record supplies them. Council motions remain in [civic activities](DEVELOPMENT_WORKS.md). |
| Notices        | Displayed independently of the selected date. The current notice list is empty.                                                                                 |
| Gallery        | Displays approved image rows when available. It is omitted for the current profile. Reduced motion at initialization disables autoplay.                         |
