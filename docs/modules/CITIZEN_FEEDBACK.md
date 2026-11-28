# Citizen feedback

[`VoicesComponent`](../../src/app/features/public/voices/voices.component.ts) retains the scroll-only feedback form, PrimeNG ratings and testimonial carousel. The current dataset supplies no testimonials. A saved local entry appears first in the carousel, and the form copy asks for sample details.

Name requires at least two characters, area is free text and required, and the rating widget defaults to five. The message requires at least 12 characters and has a 400-character input limit. Valid submission assigns a local timestamp ID, adds initials, resets the form and restarts a five-second success notice. Invalid submission leaves the entries unchanged. The entries expire on reload and are visible only in the current tab. The portfolio has no feedback submission endpoint.
