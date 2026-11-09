import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Accessible before/after comparison. A native range input (full-size, transparent) drives the clip,
 * so pointer drag, touch, and keyboard arrows/Home/End all work and screen readers announce the value.
 */
@Component({
  selector: 'app-before-after',
  standalone: true,
  imports: [TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'comparison' },
  template: `
    <div class="comparison__stage">
      <img class="comparison__image" [src]="beforeImage()" [alt]="beforeAlt()" loading="lazy" decoding="async" width="800" height="520">
      <div class="comparison__after" [style.width.%]="position()">
        <img class="comparison__image comparison__image--after" [src]="afterImage()" [alt]="afterAlt()" loading="lazy" decoding="async" width="800" height="520">
      </div>
      <span class="comparison__label comparison__label--before" aria-hidden="true">{{ 'works.before' | translate }}</span>
      <span class="comparison__label comparison__label--after" aria-hidden="true">{{ 'works.after' | translate }}</span>
      <span class="comparison__handle" [style.left.%]="position()" aria-hidden="true"><i class="pi pi-arrows-h"></i></span>
      <input class="comparison__range" type="range" min="5" max="95" step="1" [value]="position()"
        (input)="move($event)" [attr.aria-valuetext]="position() + '%'" [attr.aria-label]="'a11y.compare' | translate: { title: title() }">
    </div>
  `
})
export class BeforeAfterComponent {
  readonly beforeImage = input.required<string>();
  readonly afterImage = input.required<string>();
  readonly title = input('development work');
  readonly beforeAlt = input('Condition before development work');
  readonly afterAlt = input('Condition after development work');
  /** Percentage of the "after" image revealed from the left. */
  readonly position = signal(52);
  move(event: Event): void { this.position.set(Number((event.target as HTMLInputElement).value)); }
}
