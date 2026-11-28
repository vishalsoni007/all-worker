# Public shell

[`PublicShellComponent`](../../src/app/features/public/shell/public-shell.component.ts) composes the public page and hosts the skip link, toast and confirm overlays, civic error alert, and floating municipal controls. The navbar and footer share the fragment configuration in [`site.config.ts`](../../src/app/core/config/site.config.ts).

## Navigation

| Anchor          | Section                                   | Rendering |
| --------------- | ----------------------------------------- | --------- |
| `#main-content` | Skip link target                          | Shell     |
| `#home`         | Dr. Neil Somaiya?s profile hero           | Eager     |
| `#about`        | Profile and service history               | Eager     |
| `#kaam`         | Civic activities and area selector        | Deferred  |
| `#complaints`   | MyBMC handoff and local complaint preview | Deferred  |
| `#yojana`       | Public scheme guides                      | Deferred  |
| `#events`       | Calendar and notices                      | Deferred  |
| `#funds`        | Ward fund information                     | Deferred  |
| `#sampark`      | Contact and municipal services            | Deferred  |

The shell keeps each fragment ID on a container that stays mounted while the placeholder is replaced. Election figures and feedback remain scroll-only. The [navbar](../../src/app/features/public/navbar/navbar.component.ts) uses a responsive menu with an overflow for language and theme controls on narrow screens.

## State and shared components

The [active profile](../../src/app/core/config/worker-profiles.ts) supplies the navbar identity and activity titles used by the ticker. The ticker lists published records and its animation pauses on hover or focus. Reduced motion provides a scrollable row. Language and theme preferences are saved in browser storage when available. The Google Fonts and civic JSON error paths are described in [data and integrations](../technical/DATA_AND_INTEGRATIONS.md#failure-handling).
