/**
 * Reusable animation class names for Angular's native `animate.enter` / `animate.leave`.
 * Keyframes live in src/styles/base/_motion.scss and are disabled under prefers-reduced-motion.
 *
 * Usage:
 *   <div [animate.enter]="motion.enter" [animate.leave]="motion.leave">…</div>
 *
 * Stagger (the replacement for `query(':enter', stagger(...))`): put the stagger class on each
 * item of an @for list and pass its index as `--stagger-i`; the CSS delays each item by index.
 *   @for (item of items(); track item.id; let i = $index) {
 *     <div [animate.enter]="motion.stagger" [animate.leave]="motion.staggerLeave" [style.--stagger-i]="i">…</div>
 *   }
 * Items added later (e.g. after a filter change) get the same animation automatically.
 */
export const MOTION = {
  /** Fade for the routed shell (route transition). */
  route: 'motion-route-enter',
  /** Fade + rise for panels/results entering. */
  enter: 'motion-enter',
  /** Fade + sink for panels/results leaving. */
  leave: 'motion-leave',
  /** Scale pop for dialog content. */
  pop: 'motion-pop',
  /** Staggered card entrance; requires `--stagger-i`. */
  stagger: 'motion-stagger',
  /** Card exit used with filtered lists. */
  staggerLeave: 'motion-stagger-leave'
} as const;
