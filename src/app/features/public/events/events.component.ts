import { ChangeDetectionStrategy, Component, computed, inject, signal, ViewEncapsulation } from '@angular/core';
import { DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TranslatePipe } from '@ngx-translate/core';
import { DatePickerModule } from 'primeng/datepicker';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { GalleriaModule } from 'primeng/galleria';
import { BadgeModule } from 'primeng/badge';
import { CivicDataService } from '../../../core/services/civic-data.service';
import { ACTIVE_PROFILE } from '../../../core/config/worker-profiles';
import { CivicEvent } from '../../../core/models/civic.models';
import { MotionService } from '../../../core/services/motion.service';
import { MOTION } from '../../../shared/animations/motion';
import { SectionHeadingComponent } from '../../../shared/components/section-heading/section-heading.component';
import { RevealDirective } from '../../../shared/directives/reveal.directive';

/** Local YYYY-MM-DD (toISOString() would shift the day for IST users). */
function localDateKey(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

@Component({
  selector: 'app-events', standalone: true,
  imports: [DatePipe, FormsModule, TranslatePipe, DatePickerModule, TagModule, ButtonModule, CardModule, GalleriaModule, BadgeModule, SectionHeadingComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: '../../../../styles/components/events.scss',
  template: `
    <section class="section events" aria-labelledby="events-title">
      <div class="container">
        <div class="events__heading">
          <app-section-heading headingId="events-title" [title]="'events.title' | translate" [kicker]="'events.kicker' | translate" [description]="'events.description' | translate" icon="pi pi-calendar" appReveal />
          <div class="events__picker" appReveal>
            <label for="event-date">{{ 'events.pickDate' | translate }}</label>
            <p-datepicker inputId="event-date" [ngModel]="selectedDate()" (ngModelChange)="selectedDate.set($event)" [showIcon]="true" dateFormat="dd M yy"
              [placeholder]="'events.choose' | translate" [showButtonBar]="true" appendTo="body">
              <ng-template #date let-date>
                <span class="events__day" [class.events__day--event]="hasEvent(date)">{{ date.day }}</span>
              </ng-template>
            </p-datepicker>
          </div>
        </div>
        @if (data.data(); as civic) {
          <div class="events__layout">
            <div class="event-list">
              @for (event of filteredEvents(); track event.id; let i = $index) {
                <article class="event-card surface-card" [animate.enter]="motion.stagger" [animate.leave]="motion.staggerLeave" [style.--stagger-i]="i">
                  <time [attr.datetime]="event.date"><strong>{{ event.date | date: 'dd' }}</strong><span>{{ event.date | date: 'MMM' }}</span></time>
                  <div class="event-card__content">
                    <div class="event-card__tags">
                      <p-tag [value]="'events.eventCategory.' + event.category | translate" [severity]="event.category === 'Health' ? 'success' : event.category === 'Cleanliness' ? 'info' : 'warn'" />
                      <p-tag [value]="event.area" severity="secondary" icon="pi pi-map-marker" />
                    </div>
                    <h3>{{ event.title }}</h3><p>{{ event.description }}</p>
                    <div class="event-card__meta">
                      @if (event.time; as time) { <span><i class="pi pi-clock" aria-hidden="true"></i>{{ time }}</span> }
                      @if (event.location; as location) { <span><i class="pi pi-building" aria-hidden="true"></i>{{ location }}</span> }
                    </div>
                    @if (event.sourceUrl; as source) {
                      <a [href]="source" target="_blank" rel="noopener noreferrer">{{ 'common.source' | translate }}</a>
                    }
                  </div>
                </article>
              } @empty {
                <div class="empty-state" [animate.enter]="motion.enter" [animate.leave]="motion.leave">
                  <i class="pi pi-calendar-times" aria-hidden="true"></i><h3>{{ 'events.empty' | translate }}</h3>
                  @if (selectedDate()) {
                    <button pButton type="button" [outlined]="true" (click)="selectedDate.set(null)">{{ 'common.showAll' | translate }}</button>
                  }
                </div>
              }
            </div>
            <aside class="notice-board glass-card" appReveal [revealDelay]=".1" aria-labelledby="notice-title">
              <div class="notice-board__title"><span aria-hidden="true"><i class="pi pi-megaphone"></i></span><div><span class="eyebrow">{{ 'events.noticeKicker' | translate }}</span><h3 id="notice-title">{{ 'events.noticeTitle' | translate }}</h3></div></div>
              <div class="notice-board__items">
                @for (notice of civic.notices; track notice.id; let i = $index) {
                  <div class="notice-board__item" [animate.enter]="motion.stagger" [style.--stagger-i]="i">
                  <p-card [styleClass]="notice.urgent ? 'notice-card notice-card--urgent' : 'notice-card'">
                    <div class="notice-card__tags">
                      <p-tag [value]="notice.category" [severity]="notice.urgent ? 'danger' : 'secondary'" />
                      <span class="notice-card__area">{{ notice.area === 'All' ? ('events.allAreas' | translate) : notice.area }}</span>
                      @if (notice.urgent) { <span pBadge [value]="'events.new' | translate" severity="danger"></span> }
                    </div>
                    <h4>{{ notice.title }}</h4>
                    <time [attr.datetime]="notice.date">{{ notice.date | date: 'dd MMM yyyy' }}</time>
                  </p-card>
                  </div>
                } @empty {
                  <p>{{ 'events.noNotices' | translate }}</p>
                }
              </div>
            </aside>
          </div>
          @if (civic.gallery.length) {
          <div class="past-events" appReveal>
            <div class="past-events__heading"><span class="eyebrow">{{ 'events.pastKicker' | translate }}</span><h3>{{ 'events.pastTitle' | translate }}</h3></div>
            <p-galleria [value]="civic.gallery" [responsiveOptions]="galleriaOptions" [numVisible]="3" [showItemNavigators]="true" [showThumbnails]="true" [circular]="true" [autoPlay]="!reduced" [transitionInterval]="4500">
              <ng-template #item let-item><div class="gallery-item"><img [src]="item.itemImageSrc" [alt]="item.alt" loading="lazy" decoding="async" width="900" height="560"><span>{{ item.title }}</span></div></ng-template>
              <ng-template #thumbnail let-item><img [src]="item.thumbnailImageSrc" alt="" loading="lazy" width="90" height="56"></ng-template>
            </p-galleria>
          </div>
          }
        }
      </div>
    </section>
  `
})
export class EventsComponent {
  readonly data = inject(CivicDataService);
  readonly motion = MOTION;
  readonly reduced = inject(MotionService).reduced();
  readonly selectedDate = signal<Date | null>(null);
  private readonly documentedEvents = ACTIVE_PROFILE.activities.flatMap<CivicEvent>(activity => {
    if (activity.kind !== 'Public event' || !activity.date) return [];
    return [{
      id: activity.id,
      title: activity.title,
      description: activity.description,
      category: activity.category,
      date: activity.date,
      area: ACTIVE_PROFILE.ward.locality,
      location: activity.location,
      sourceUrl: activity.sources[0]?.url
    }];
  });
  private readonly events = computed(() => [...(this.data.data()?.events ?? []), ...this.documentedEvents]);
  readonly filteredEvents = computed(() => {
    const events = this.events();
    const date = this.selectedDate();
    if (!date) return events;
    const key = localDateKey(date);
    return events.filter(event => event.date === key);
  });
  /** Event days, used by the date-cell template to mark days that have an event. */
  private readonly eventDays = computed(() => new Set(this.events().map(event => event.date)));
  /** PrimeNG date-cell context: { day, month (0-based), year }. */
  hasEvent(date: { day: number; month: number; year: number }): boolean {
    return this.eventDays().has(localDateKey(new Date(date.year, date.month, date.day)));
  }
  readonly galleriaOptions = [{ breakpoint: '1024px', numVisible: 3 }, { breakpoint: '768px', numVisible: 2 }, { breakpoint: '560px', numVisible: 1 }];
}
