import { ChangeDetectionStrategy, Component, inject, ViewEncapsulation } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { TimelineModule } from 'primeng/timeline';
import { TagModule } from 'primeng/tag';
import { SkeletonModule } from 'primeng/skeleton';
import { CivicDataService } from '../../../core/services/civic-data.service';
import { SectionHeadingComponent } from '../../../shared/components/section-heading/section-heading.component';
import { RevealDirective } from '../../../shared/directives/reveal.directive';

/** Profile, vision and journey. p-timeline is used only here. */
@Component({
  selector: 'app-about', standalone: true,
  imports: [NgOptimizedImage, TranslatePipe, TimelineModule, TagModule, SkeletonModule, SectionHeadingComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: '../../../../styles/components/about.scss',
  template: `
    <section class="section about" id="about" aria-labelledby="about-title">
      <div class="container">
        @if (data.data(); as civic) {
          <div class="about__grid">
            <div class="about__visual" appReveal>
              <div class="about__photo"><img [ngSrc]="civic.representative.portrait" width="640" height="760" [alt]="'about.photoAlt' | translate"></div>
              <div class="about__experience"><strong>{{ civic.representative.serviceYears }}</strong><span>{{ 'about.years' | translate }}</span></div>
              <div class="about__ward"><i class="pi pi-map-marker" aria-hidden="true"></i>{{ civic.representative.ward }}</div>
            </div>
            <div class="about__content" appReveal [revealDelay]=".1">
              <app-section-heading headingId="about-title" [title]="'about.title' | translate" [kicker]="'about.kicker' | translate" icon="pi pi-heart-fill" />
              <div class="about__tags">
                <p-tag [value]="civic.representative.role" icon="pi pi-verified" severity="success" />
                <p-tag [value]="civic.representative.party" severity="secondary" />
                <p-tag [value]="civic.representative.ward" icon="pi pi-map" severity="info" />
              </div>
              <p class="about__bio">{{ civic.representative.bio }}</p>
              <blockquote><i class="pi pi-quote-left" aria-hidden="true"></i><p>{{ civic.representative.vision }}</p><cite>{{ 'about.visionBy' | translate }}</cite></blockquote>
            </div>
          </div>
          <div class="journey" appReveal>
            <div class="journey__heading"><span class="eyebrow">{{ 'about.journeyKicker' | translate }}</span><h3>{{ 'about.journeyTitle' | translate }}</h3></div>
            <p-timeline [value]="civic.journey" layout="horizontal" align="alternate" styleClass="journey__timeline">
              <ng-template #marker let-event><span class="journey__marker" aria-hidden="true"><i [class]="event.icon"></i></span></ng-template>
              <ng-template #content let-event><article class="journey__item"><strong>{{ event.year }}</strong><h4>{{ event.title }}</h4><p>{{ event.description }}</p></article></ng-template>
            </p-timeline>
          </div>
        } @else {
          <p-skeleton height="35rem" borderRadius="2rem" />
        }
      </div>
    </section>
  `
})
export class AboutComponent { readonly data = inject(CivicDataService); }
