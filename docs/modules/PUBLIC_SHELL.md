# Public shell

[`PublicShellComponent`](../../src/app/features/public/shell/public-shell.component.ts) composes the public page at `/`. It owns the skip link, loading placeholders and civic-data error banner. It hosts shared PrimeNG toast, confirmation and scroll-to-top controls for the feature sections. [`NavbarComponent`](../../src/app/features/public/navbar/navbar.component.ts) and [`FooterComponent`](../../src/app/features/public/footer/footer.component.ts) share the `NAV_ITEMS` list in [`site.config.ts`](../../src/app/core/config/site.config.ts).

## Navigation

| Anchor          | Section                       | Rendering               |
| --------------- | ----------------------------- | ----------------------- |
| `#main-content` | Skip link target              | Shell                   |
| `#home`         | Hero                          | Eager                   |
| `#about`        | Profile and journey           | Eager, linked from hero |
| `#kaam`         | Development works             | Deferred                |
| `#complaints`   | Complaint intake and tracking | Deferred                |
| `#yojana`       | Scheme guidance               | Deferred                |
| `#events`       | Calendar and notices          | Deferred                |
| `#funds`        | Fund transparency             | Deferred                |
| `#sampark`      | Contact                       | Deferred                |

Impact and feedback are scroll-only sections. The menu items use same-page fragment URLs. The navbar uses the PrimeNG Menubar and moves language and theme controls into an overflow menu at narrow widths. The footer gives quick links, office contact shortcuts and a demo notice.

## State and shared components

- [`LanguageService`](../../src/app/core/services/language.service.ts) reads the saved locale, selects the active dictionary, and sets document language. Navbar labels use a translation stream so the menu updates with the locale.
- [`ThemeService`](../../src/app/core/services/theme.service.ts) applies the theme class and color scheme to the root document and persists the selected theme. The lazy Aura preset uses that class as its dark-mode selector.
- [`LiveTickerComponent`](../../src/app/shared/components/live-ticker/live-ticker.component.ts) receives `ticker` from the civic fixture. The CSS marquee renders each item twice for the animation loop, with the duplicate hidden from assistive technology. Hover and keyboard focus pause it, and reduced motion switches it to a scrollable row.
- [`SectionSkeletonComponent`](../../src/app/shared/components/section-skeleton/section-skeleton.component.ts) provides viewport-defer placeholders. [`SectionHeadingComponent`](../../src/app/shared/components/section-heading/section-heading.component.ts) renders common section headings and their labeling IDs. [`shell.scss`](../../src/styles/components/shell.scss) styles both the shell widgets and shared markup.

## Status and limitations

On a civic data error the shell shows a translated alert and continues rendering its layout. The ticker receives an empty item list when the data is absent. Phone and WhatsApp widgets in the shell use config or inline values independently of the civic read. Section skeletons are tied to deferred rendering. They do not report fixture load status.

Deferred section IDs live inside their component templates, so direct or early fragment navigation needs a browser check. See the [failure handling table](../technical/DATA_AND_INTEGRATIONS.md#failure-handling) for preference, resource and lazy-load behavior.
