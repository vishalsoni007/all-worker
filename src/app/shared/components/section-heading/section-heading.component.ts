import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Section kicker + h2 + description. Pass `headingId` to match the section's aria-labelledby. */
@Component({
  selector: 'app-section-heading',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="section-heading" [class.section-heading--center]="center()">
      <span class="section-heading__kicker"><i [class]="icon()" aria-hidden="true"></i>{{ kicker() }}</span>
      <h2 class="section-heading__title" [attr.id]="headingId() || null">{{ title() }}</h2>
      @if (description()) { <p class="section-heading__description">{{ description() }}</p> }
    </header>
  `
})
export class SectionHeadingComponent {
  readonly title = input.required<string>();
  readonly kicker = input('Ward 45 · Mumbai');
  readonly description = input('');
  readonly icon = input('pi pi-sparkles');
  readonly center = input(false);
  readonly headingId = input('');
}
