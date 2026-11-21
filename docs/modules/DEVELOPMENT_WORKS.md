# Development works

The Kaam section at `#kaam` shows example municipal works, their stage and cost, and a schematic view of the five fixture areas.

- [`WorksComponent`](../../src/app/features/public/works/works.component.ts) reads `works` and `wardAreas` through `CivicDataService`. Its category signal starts at `All`. The list filters by exact category among Road, Paani, Light, Safai, Garden, School and Health. Keyboard-operable filter chips and an announced result count reflect the current selection.
- Cards show category, status, location, fixture date and INR cost. The same date field is labeled completed, started or target date according to `Completed`, `In Progress` or `Planned`.
- [`BeforeAfterComponent`](../../src/app/shared/components/before-after/before-after.component.ts) receives the two fixture image paths and translated alt text. A native range control updates the revealed image percentage through local state. Each card owns its own slider position.
- [`WardMapComponent`](../../src/app/shared/components/ward-map/ward-map.component.ts) draws polygons from `WardArea.points` and positions labels using the fixture coordinates. Click, Enter or Space opens a dialog with the area's works, resolved count, investment, highlight and locality list. The SCSS for the cards, comparison and map is in [`works.scss`](../../src/styles/components/works.scss).

The demo is implemented with the [local fixture and artwork](../technical/DATA_AND_INTEGRATIONS.md). Map selection opens details and leaves the work filter unchanged. The polygons are a schematic with no external map tiles or GIS service, and project images are SVG illustrations.
