import { ChangeDetectionStrategy, Component, computed, signal, ViewEncapsulation } from '@angular/core';
import { DatePipe } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ChipModule } from 'primeng/chip';
import { TagModule } from 'primeng/tag';
import { ACTIVE_PROFILE } from '../../../core/config/worker-profiles';
import { ActivityCategory, ActivityStatus } from '../../../core/models/worker-profile.models';
import { MOTION } from '../../../shared/animations/motion';
import { SectionHeadingComponent } from '../../../shared/components/section-heading/section-heading.component';
import { BeforeAfterComponent } from '../../../shared/components/before-after/before-after.component';
import { WardMapComponent } from '../../../shared/components/ward-map/ward-map.component';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { TiltDirective } from '../../../shared/directives/tilt.directive';

type Filter = 'All' | ActivityCategory;
type TagSeverity = 'secondary' | 'info' | 'success' | 'warn' | 'contrast';

/** Source-backed activities with category filtering and an optional image comparison. */
@Component({
  selector: 'app-works', standalone: true,
  imports: [DatePipe, TranslatePipe, ButtonModule, CardModule, ChipModule, TagModule, SectionHeadingComponent, BeforeAfterComponent, WardMapComponent, RevealDirective, TiltDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: '../../../../styles/components/works.scss',
  template: `
    <section class="section works section--alt" aria-labelledby="works-title">
      <div class="container">
        <div class="works__head">
          <app-section-heading headingId="works-title" [title]="'works.title' | translate" [kicker]="'works.kicker' | translate" [description]="'works.description' | translate" icon="pi pi-building" appReveal />
          <div class="works__filters" role="group" [attr.aria-label]="'a11y.filterWorks' | translate" appReveal>
            @for (category of categories; track category) {
              <p-chip [label]="'category.' + category | translate" [icon]="icons[category]" role="button" tabindex="0"
                [attr.aria-pressed]="selected() === category" [styleClass]="selected() === category ? 'works__chip works__chip--active' : 'works__chip'"
                (click)="select(category)" (keydown.enter)="select(category)" (keydown.space)="$event.preventDefault(); select(category)" />
            }
          </div>
        </div>
        <p class="sr-only" aria-live="polite">{{ 'works.count' | translate: { count: filtered().length } }}</p>

        @if (filtered().length) {
          <div class="works__grid">
            @for (work of filtered(); track work.id; let i = $index) {
              <div class="works__item" [animate.enter]="motion.stagger" [animate.leave]="motion.staggerLeave" [style.--stagger-i]="i">
                <p-card styleClass="work-card" appTilt>
                  <ng-template #header>
                    @if (work.comparison; as comparison) {
                      <app-before-after [beforeImage]="comparison.before.path" [afterImage]="comparison.after.path"
                        [title]="work.title" [beforeAlt]="comparison.before.alt" [afterAlt]="comparison.after.alt" />
                    } @else {
                      @if (work.image; as photo) {
                        <img class="work-card__image" [src]="photo.path" [alt]="photo.alt" loading="lazy" decoding="async">
                      }
                    }
                  </ng-template>
                  <div class="work-card__meta">
                    <p-tag [value]="'works.kind.' + work.kind | translate" severity="secondary" />
                    <p-tag [value]="'category.' + work.category | translate" [severity]="categorySeverity[work.category]" />
                    <p-tag [value]="'status.' + work.status | translate" [severity]="statusSeverity(work.status)" [icon]="statusIcon(work.status)" />
                  </div>
                  <h3 class="work-card__title">{{ work.title }}</h3>
                  <p class="work-card__text">{{ work.description }}</p>
                  @if (work.location || work.date) {
                    <dl class="work-card__facts">
                      @if (work.location; as location) {
                        <div><dt><i class="pi pi-map-marker" aria-hidden="true"></i>{{ 'works.location' | translate }}</dt><dd>{{ location }}</dd></div>
                      }
                      @if (work.date; as date) {
                        <div><dt><i class="pi pi-calendar" aria-hidden="true"></i>{{ 'works.documentedDate' | translate }}</dt><dd><time [attr.datetime]="date">{{ date | date: 'dd MMM yyyy' }}</time></dd></div>
                      }
                    </dl>
                  }
                  <ul class="public-sources" [attr.aria-label]="'common.sources' | translate">
                    @for (source of work.sources; track source.url) {
                      <li><a [href]="source.url" target="_blank" rel="noopener noreferrer">{{ source.label }}</a></li>
                    }
                    @if (work.comparison; as comparison) {
                      <li><a [href]="comparison.before.sourceUrl" target="_blank" rel="noopener noreferrer">{{ comparison.before.credit }} · {{ comparison.before.license }}</a></li>
                      <li><a [href]="comparison.after.sourceUrl" target="_blank" rel="noopener noreferrer">{{ comparison.after.credit }} · {{ comparison.after.license }}</a></li>
                    } @else {
                      @if (work.image; as photo) {
                        <li><a [href]="photo.sourceUrl" target="_blank" rel="noopener noreferrer">{{ photo.credit }} · {{ photo.license }}</a></li>
                      }
                    }
                  </ul>
                </p-card>
              </div>
            }
          </div>
        } @else {
          <div class="empty-state" [animate.enter]="motion.enter" [animate.leave]="motion.leave">
            <i class="pi pi-search" aria-hidden="true"></i><h3>{{ 'works.empty' | translate }}</h3>
            @if (selected() !== 'All') {
              <button pButton type="button" (click)="select('All')">{{ 'common.showAll' | translate }}</button>
            }
          </div>
        }
        @if (areas.length) { <app-ward-map [areas]="areas" appReveal /> }
      </div>
    </section>
  `
})
export class WorksComponent {
  readonly areas = ACTIVE_PROFILE.workingAreas;
  readonly motion = MOTION;
  readonly categories: Filter[] = ['All', ...new Set(ACTIVE_PROFILE.activities.map(activity => activity.category))];
  readonly icons: Record<Filter, string> = {
    All: 'pi pi-th-large', Road: 'pi pi-car', Paani: 'pi pi-cloud', Light: 'pi pi-lightbulb', Safai: 'pi pi-trash',
    Garden: 'pi pi-sun', School: 'pi pi-book', Health: 'pi pi-heart', 'Civic administration': 'pi pi-building'
  };
  readonly categorySeverity: Record<ActivityCategory, TagSeverity> = {
    Road: 'contrast', Paani: 'info', Light: 'warn', Safai: 'secondary', Garden: 'success', School: 'info', Health: 'success', 'Civic administration': 'info'
  };
  readonly selected = signal<Filter>('All');
  readonly filtered = computed(() => {
    const works = ACTIVE_PROFILE.activities;
    const selected = this.selected();
    return selected === 'All' ? works : works.filter(work => work.category === selected);
  });

  select(category: Filter): void { this.selected.set(category); }
  statusSeverity(status: ActivityStatus): 'success' | 'warn' | 'info' { return status === 'Completed' ? 'success' : status === 'Ongoing' ? 'warn' : 'info'; }
  statusIcon(status: ActivityStatus): string { return status === 'Completed' ? 'pi pi-check' : status === 'Ongoing' ? 'pi pi-spinner' : 'pi pi-calendar'; }
}
