import { ChangeDetectionStrategy, Component, inject, ViewEncapsulation } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { CivicDataService } from '../../../core/services/civic-data.service';
import { MOTION } from '../../../shared/animations/motion';
import { CountUpDirective } from '../../../shared/directives/count-up.directive';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { TiltDirective } from '../../../shared/directives/tilt.directive';
import { SectionHeadingComponent } from '../../../shared/components/section-heading/section-heading.component';

@Component({
  selector: 'app-impact', standalone: true,
  imports: [TranslatePipe, CountUpDirective, RevealDirective, TiltDirective, SectionHeadingComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: '../../../../styles/components/impact.scss',
  template: `
    <section class="section impact section--navy" aria-labelledby="impact-title">
      <div class="impact__pattern" aria-hidden="true"></div>
      <div class="container">
        <app-section-heading headingId="impact-title" [title]="'impact.title' | translate" [kicker]="'impact.kicker' | translate" [description]="'impact.description' | translate" icon="pi pi-chart-line" [center]="true" appReveal />
        @if (data.data(); as civic) {
          <ul class="impact__grid">
            @for (stat of civic.impacts; track stat.key; let i = $index) {
              <li class="impact__card" appTilt [animate.enter]="motion.stagger" [style.--stagger-i]="i">
                <span class="impact__icon" aria-hidden="true"><i [class]="stat.icon"></i></span>
                <strong [appCountUp]="stat.value" [countSuffix]="stat.suffix">0</strong>
                <span>{{ 'impact.' + stat.key | translate }}</span>
              </li>
            }
          </ul>
          <p class="impact__note"><i class="pi pi-info-circle" aria-hidden="true"></i>{{ 'impact.note' | translate }}</p>
        }
      </div>
    </section>
  `
})
export class ImpactComponent { readonly data = inject(CivicDataService); readonly motion = MOTION; }
