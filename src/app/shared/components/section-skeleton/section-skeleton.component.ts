import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { SkeletonModule } from 'primeng/skeleton';

/** Placeholder shown by each @defer block until its section scrolls near the viewport. */
@Component({
  selector: 'app-section-skeleton', standalone: true, imports: [SkeletonModule, TranslatePipe], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="section section-skeleton" [attr.aria-label]="'a11y.loadingSection' | translate" aria-busy="true">
      <div class="container">
        <p-skeleton width="10rem" height="1.2rem" />
        <p-skeleton width="min(28rem, 80%)" height="3rem" styleClass="section-skeleton__title" />
        <div class="section-skeleton__grid">@for (i of [1, 2, 3]; track i) { <p-skeleton height="15rem" borderRadius="1.25rem" /> }</div>
      </div>
    </section>
  `
})
export class SectionSkeletonComponent {}
