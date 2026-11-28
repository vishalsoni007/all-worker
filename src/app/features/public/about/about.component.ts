import { ChangeDetectionStrategy, Component, signal, ViewEncapsulation } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { TimelineModule } from 'primeng/timeline';
import { TagModule } from 'primeng/tag';
import { ACTIVE_PROFILE, PROFILE_FALLBACK_IMAGE, WARD_LABEL } from '../../../core/config/worker-profiles';
import { SectionHeadingComponent } from '../../../shared/components/section-heading/section-heading.component';
import { RevealDirective } from '../../../shared/directives/reveal.directive';

/** Public profile and sourced service history. */
@Component({
  selector: 'app-about', standalone: true,
  imports: [NgOptimizedImage, TranslatePipe, TimelineModule, TagModule, SectionHeadingComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: '../../../../styles/components/about.scss',
  template: `
    <section class="section about" id="about" aria-labelledby="about-title">
      <div class="container">
          <div class="about__grid">
            <div class="about__visual" appReveal>
              <div class="about__photo"><img [ngSrc]="portrait()" width="640" height="760"
                [alt]="portrait() === fallbackImage ? '' : profile.portrait?.alt ?? ''" (error)="portrait.set(fallbackImage)"></div>
              @if (profile.portrait; as photo) {
                @if (portrait() !== fallbackImage) {
                  <small><a [href]="photo.sourceUrl" target="_blank" rel="noopener noreferrer">{{ photo.credit }} · {{ photo.license }}</a></small>
                }
              }
              <div class="about__ward"><i class="pi pi-map-marker" aria-hidden="true"></i>{{ wardLabel }}</div>
            </div>
            <div class="about__content" appReveal [revealDelay]=".1">
              <app-section-heading headingId="about-title" [title]="'about.title' | translate" [kicker]="'about.kicker' | translate" icon="pi pi-heart-fill" />
              <div class="about__tags">
                <p-tag [value]="'hero.role' | translate" icon="pi pi-verified" severity="success" />
                <p-tag [value]="profile.party" severity="secondary" />
                <p-tag [value]="profile.ward.division" icon="pi pi-map" severity="info" />
              </div>
              <p class="about__bio">{{ profile.bio }}</p>
              <ul class="public-sources" [attr.aria-label]="'common.sources' | translate">
                @for (source of profile.sources; track source.url) {
                  <li><a [href]="source.url" target="_blank" rel="noopener noreferrer">{{ source.label }}</a></li>
                }
              </ul>
            </div>
          </div>
          <div class="journey" appReveal>
            <div class="journey__heading"><span class="eyebrow">{{ 'about.journeyKicker' | translate }}</span><h3>{{ 'about.journeyTitle' | translate }}</h3></div>
            <p-timeline [value]="profile.journey" layout="horizontal" align="alternate" styleClass="journey__timeline">
              <ng-template #marker let-event><span class="journey__marker" aria-hidden="true"><i [class]="event.icon"></i></span></ng-template>
              <ng-template #content let-event><article class="journey__item"><strong>{{ event.year }}</strong><h4>{{ event.title }}</h4><p>{{ event.description }}</p></article></ng-template>
            </p-timeline>
          </div>
      </div>
    </section>
  `
})
export class AboutComponent {
  readonly profile = ACTIVE_PROFILE;
  readonly wardLabel = WARD_LABEL;
  readonly fallbackImage = PROFILE_FALLBACK_IMAGE;
  readonly portrait = signal(this.profile.portrait?.path ?? this.fallbackImage);
}
