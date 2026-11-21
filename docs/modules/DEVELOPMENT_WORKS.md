# Development works

The Kaam section at `#kaam` shows example municipal works, their stage and cost, and a schematic view of the five fixture areas.

- [`WorksComponent`](../../src/app/features/public/works/works.component.ts) reads `works` and `wardAreas` through `CivicDataService`. Its category signal starts at `All`. The list filters by exact category among Road, Paani, Light, Safai, Garden, School and Health. Keyboard-operable filter chips and an announced result count reflect the current selection.
- Cards show category, status, location, fixture date and INR cost. The same date field is labeled completed, started or target date according to `Completed`, `In Progress` or `Planned`.
- [`BeforeAfterComponent`](../../src/app/shared/components/before-after/before-after.component.ts) receives the two fixture image paths and translated alt text. Each card's native range starts at 52% and changes the reveal from 5% to 95% in one-point steps.
- [`WardMapComponent`](../../src/app/shared/components/ward-map/ward-map.component.ts) draws polygons from `WardArea.points` and positions labels using the fixture coordinates. Click, Enter or Space opens a dialog with the area's works, resolved count, investment, highlight and locality list. The SCSS for the cards, comparison and map is in [`works.scss`](../../src/styles/components/works.scss).

The demo is implemented with the [local fixture and artwork](../technical/DATA_AND_INTEGRATIONS.md). Map selection opens details and leaves the work filter unchanged. The same area rows supply the [complaint locality options](COMPLAINTS.md#form-rules). The polygons are schematic and the project images are SVG illustrations.

Zero matching cards show an empty state with a reset to `All`. The same state can appear while the fixture is unavailable, when the map is also absent. The [shell alert](PUBLIC_SHELL.md#status-and-limitations) is the separate indicator of a load failure.
