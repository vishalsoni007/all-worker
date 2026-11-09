import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class MotionService {
  readonly reduced = signal(typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches);
  constructor() {
    if (typeof matchMedia !== 'function') return;
    const query = matchMedia('(prefers-reduced-motion: reduce)');
    query.addEventListener?.('change', event => this.reduced.set(event.matches));
  }
}
