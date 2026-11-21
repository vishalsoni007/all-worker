# Citizen feedback

[`VoicesComponent`](../../src/app/features/public/voices/voices.component.ts) renders the scroll-only feedback section with a PrimeNG testimonial carousel, star ratings and a reactive form. The styles live in [`voices.scss`](../../src/styles/components/voices.scss).

The carousel combines `CivicDataService` testimonials with an in-memory list of new feedback, newest local entry first. It starts without seed entries while civic data is unavailable. Autoplay uses a six-second interval unless reduced motion was active on initialization. The form requires a name of at least two characters, a free-text area, a rating of at least one and a message of at least 12 characters. The rating widget offers up to five stars and defaults to five. The textarea sets a 400-character limit.

On valid submission, the component uses the timestamp as a local ID, derives up to two initials for the avatar, adds the entry to the carousel, resets the form and shows success feedback. Invalid submission marks all controls touched, leaves the entries unchanged and shows a warning toast. Each successful submission restarts the five-second inline notice timer, which is also cleared when the component is destroyed.

Feedback is implemented for the current component instance. Entries disappear on reload and are visible only to the current visitor. There is no feedback API, database, moderation queue or public publishing flow.
