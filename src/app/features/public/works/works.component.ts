import { ChangeDetectionStrategy, Component, computed, inject, signal, ViewEncapsulation } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { ChipModule } from 'primeng/chip';
import { TagModule } from 'primeng/tag';
import { CivicDataService } from '../../../core/services/civic-data.service';
import { ProjectStatus, WorkCategory } from '../../../core/models/civic.models';
import { MOTION } from '../../../shared/animations/motion';
import { SectionHeadingComponent } from '../../../shared/components/section-heading/section-heading.component';
import { BeforeAfterComponent } from '../../../shared/components/before-after/before-after.component';
import { WardMapComponent } from '../../../shared/components/ward-map/ward-map.component';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { TiltDirective } from '../../../shared/directives/tilt.directive';

type Filter = 'All' | WorkCategory;
type TagSeverity = 'secondary' | 'info' | 'success' | 'warn' | 'contrast';

/** Vikas Kaam: p-chip category filters, p-card per project with a before/after slider, and the ward map. */
@Component({
  selector: 'app-works', standalone: true,
  imports: [CurrencyPipe, DatePipe, TranslatePipe, ButtonModule, CardModule, ChipModule, TagModule, SectionHeadingComponent, BeforeAfterComponent, WardMapComponent, RevealDirective, TiltDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: '../../../../styles/components/works.scss',
  template: `
    <section class="section works section--alt" id="kaam" aria-labelledby="works-title">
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
                    <app-before-after [beforeImage]="work.beforeImage" [afterImage]="work.afterImage" [title]="work.title"
                      [beforeAlt]="'works.beforeAlt' | translate: { place: work.location }" [afterAlt]="'works.afterAlt' | translate: { place: work.location }" />
                  </ng-template>
                  <div class="work-card__meta">
                    <p-tag [value]="'category.' + work.category | translate" [severity]="categorySeverity[work.category]" />
                    <p-tag [value]="'status.' + work.status | translate" [severity]="statusSeverity(work.status)" [icon]="statusIcon(work.status)" />
                  </div>
                  <h3 class="work-card__title">{{ work.title }}</h3>
                  <p class="work-card__text">{{ work.description }}</p>
                  <dl class="work-card__facts">
                    <div><dt><i class="pi pi-map-marker" aria-hidden="true"></i>{{ 'works.location' | translate }}</dt><dd>{{ work.location }}</dd></div>
                    <div><dt><i class="pi pi-calendar" aria-hidden="true"></i>{{ dateLabel(work.status) | translate }}</dt><dd><time [attr.datetime]="work.date">{{ work.date | date: 'dd MMM yyyy' }}</time></dd></div>
                    <div><dt><i class="pi pi-indian-rupee" aria-hidden="true"></i>{{ 'works.cost' | translate }}</dt><dd>{{ work.cost | currency: 'INR' : 'symbol' : '1.0-0' : 'en-IN' }}</dd></div>
                  </dl>
                </p-card>
              </div>
            }
          </div>
        } @else {
          <div class="empty-state" [animate.enter]="motion.enter" [animate.leave]="motion.leave">
            <i class="pi pi-search" aria-hidden="true"></i><h3>{{ 'works.empty' | translate }}</h3>
            <button pButton type="button" (click)="select('All')">{{ 'common.showAll' | translate }}</button>
          </div>
        }
        @if (data.data(); as civic) { <app-ward-map [areas]="civic.wardAreas" appReveal /> }
      </div>
    </section>
  `
})
export class WorksComponent {
  readonly data = inject(CivicDataService);
  readonly motion = MOTION;
  readonly categories: Filter[] = ['All', 'Road', 'Paani', 'Light', 'Safai', 'Garden', 'School', 'Health'];
  readonly icons: Record<Filter, string> = {
    All: 'pi pi-th-large', Road: 'pi pi-car', Paani: 'pi pi-cloud', Light: 'pi pi-lightbulb', Safai: 'pi pi-trash',
    Garden: 'pi pi-sun', School: 'pi pi-book', Health: 'pi pi-heart'
  };
  readonly categorySeverity: Record<WorkCategory, TagSeverity> = {
    Road: 'contrast', Paani: 'info', Light: 'warn', Safai: 'secondary', Garden: 'success', School: 'info', Health: 'success'
  };
  readonly selected = signal<Filter>('All');
  readonly filtered = computed(() => {
    const works = this.data.data()?.works ?? [];
    const selected = this.selected();
    return selected === 'All' ? works : works.filter(work => work.category === selected);
  });

  select(category: Filter): void { this.selected.set(category); }
  statusSeverity(status: ProjectStatus): 'success' | 'warn' | 'info' { return status === 'Completed' ? 'success' : status === 'In Progress' ? 'warn' : 'info'; }
  statusIcon(status: ProjectStatus): string { return status === 'Completed' ? 'pi pi-check' : status === 'In Progress' ? 'pi pi-spinner' : 'pi pi-calendar'; }
  dateLabel(status: ProjectStatus): string { return status === 'Completed' ? 'works.completedOn' : status === 'In Progress' ? 'works.startedOn' : 'works.targetDate'; }
}
