import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal, ViewEncapsulation } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { CarouselModule } from 'primeng/carousel';
import { RatingModule } from 'primeng/rating';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { ButtonModule } from 'primeng/button';
import { FloatLabelModule } from 'primeng/floatlabel';
import { AvatarModule } from 'primeng/avatar';
import { MessageService } from 'primeng/api';
import { CivicDataService } from '../../../core/services/civic-data.service';
import { MotionService } from '../../../core/services/motion.service';
import { Testimonial } from '../../../core/models/civic.models';
import { MOTION } from '../../../shared/animations/motion';
import { SectionHeadingComponent } from '../../../shared/components/section-heading/section-heading.component';
import { RevealDirective } from '../../../shared/directives/reveal.directive';

@Component({
  selector: 'app-voices', standalone: true,
  imports: [ReactiveFormsModule, FormsModule, TranslatePipe, CarouselModule, RatingModule, InputTextModule, TextareaModule, ButtonModule, FloatLabelModule, AvatarModule, SectionHeadingComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: '../../../../styles/components/voices.scss',
  template: `
    <section class="section voices section--alt" aria-labelledby="voices-title">
      <div class="container">
        <app-section-heading headingId="voices-title" [title]="'voices.title' | translate" [kicker]="'voices.kicker' | translate" [description]="'voices.description' | translate" icon="pi pi-comments" [center]="true" appReveal />
        <div class="voices__layout">
          <div class="voices__carousel" appReveal>
            @if (testimonials().length) {
            <p-carousel [value]="testimonials()" [numVisible]="2" [numScroll]="1" [circular]="true" [autoplayInterval]="reduced ? 0 : 6000" [responsiveOptions]="responsiveOptions">
              <ng-template #item let-review>
                <figure class="voice-card surface-card">
                  <i class="pi pi-quote-left voice-card__quote" aria-hidden="true"></i>
                  <blockquote>{{ review.quote }}</blockquote>
                  <p-rating [ngModel]="review.rating" [readonly]="true" [attr.aria-label]="review.rating + ' / 5'" />
                  <figcaption><p-avatar [label]="review.avatar" shape="circle" size="large" aria-hidden="true" /><div><strong>{{ review.name }}</strong><span><i class="pi pi-map-marker" aria-hidden="true"></i>{{ review.area }}</span></div></figcaption>
                </figure>
              </ng-template>
            </p-carousel>
            } @else {
              <p>{{ 'voices.empty' | translate }}</p>
            }
          </div>
          <article class="feedback-card glass-card" appReveal [revealDelay]=".1" aria-labelledby="feedback-title">
            <div class="card-heading"><span class="card-heading__icon" aria-hidden="true"><i class="pi pi-star"></i></span><div><span class="eyebrow">{{ 'voices.formKicker' | translate }}</span><h3 id="feedback-title">{{ 'voices.formTitle' | translate }}</h3></div></div>
            <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
              <div class="feedback-card__rating"><span id="feedback-rating-label">{{ 'form.rating' | translate }}</span><p-rating formControlName="rating" aria-labelledby="feedback-rating-label" /></div>
              <p-floatlabel variant="on"><input pInputText id="feedback-name" formControlName="name" autocomplete="name" [attr.aria-invalid]="invalid('name')"><label for="feedback-name">{{ 'form.feedbackName' | translate }}</label></p-floatlabel>
              <p-floatlabel variant="on"><input pInputText id="feedback-area" formControlName="area" [attr.aria-invalid]="invalid('area')"><label for="feedback-area">{{ 'form.feedbackArea' | translate }}</label></p-floatlabel>
              <p-floatlabel variant="on"><textarea pTextarea id="feedback-message" formControlName="message" rows="4" maxlength="400" [attr.aria-invalid]="invalid('message')"></textarea><label for="feedback-message">{{ 'form.message' | translate }}</label></p-floatlabel>
              <button pButton class="w-full" type="submit"><i class="pi pi-send" aria-hidden="true"></i><span>{{ 'voices.submit' | translate }}</span></button>
            </form>
            @if (justAdded()) {
              <p class="feedback-card__added" role="status" [animate.enter]="motion.pop" [animate.leave]="motion.leave"><i class="pi pi-check-circle" aria-hidden="true"></i>{{ 'voices.added' | translate }}</p>
            }
          </article>
        </div>
      </div>
    </section>
  `
})
export class VoicesComponent {
  private readonly fb = inject(FormBuilder);
  readonly data = inject(CivicDataService);
  private readonly messages = inject(MessageService);
  private readonly translate = inject(TranslateService);
  readonly motion = MOTION;
  readonly reduced = inject(MotionService).reduced();
  readonly added = signal<Testimonial[]>([]);
  readonly justAdded = signal(false);
  private hideTimer?: ReturnType<typeof setTimeout>;
  readonly testimonials = computed(() => [...this.added(), ...(this.data.data()?.testimonials ?? [])]);
  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    area: ['', Validators.required],
    rating: [5, [Validators.required, Validators.min(1)]],
    message: ['', [Validators.required, Validators.minLength(12)]]
  });
  readonly responsiveOptions = [{ breakpoint: '900px', numVisible: 1, numScroll: 1 }];

  constructor() { inject(DestroyRef).onDestroy(() => clearTimeout(this.hideTimer)); }

  invalid(name: keyof typeof this.form.controls): boolean { const c = this.form.controls[name]; return c.invalid && (c.dirty || c.touched); }

  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      this.messages.add({ severity: 'warn', summary: this.t('voices.incomplete'), detail: this.t('voices.incompleteDetail') });
      return;
    }
    const value = this.form.getRawValue();
    const avatar = value.name.split(/\s+/).map(part => part[0] ?? '').join('').slice(0, 2).toUpperCase();
    this.added.update(rows => [{ id: Date.now(), name: value.name, area: value.area, rating: value.rating, quote: value.message, avatar }, ...rows]);
    this.form.reset({ name: '', area: '', rating: 5, message: '' });
    this.messages.add({ severity: 'success', summary: this.t('voices.thanks'), detail: this.t('voices.thanksDetail') });
    this.justAdded.set(true);
    clearTimeout(this.hideTimer);
    this.hideTimer = setTimeout(() => this.justAdded.set(false), 5000);
  }

  private t(key: string): string { return String(this.translate.instant(key)); }
}
