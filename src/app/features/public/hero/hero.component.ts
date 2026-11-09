import { afterNextRender, AfterViewInit, ChangeDetectionStrategy, Component, computed, effect, ElementRef, inject, Injector, OnDestroy, signal, untracked, ViewEncapsulation } from '@angular/core';
import { DecimalPipe, NgOptimizedImage } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_CONFIG } from '../../../core/config/site.config';
import { CivicDataService } from '../../../core/services/civic-data.service';
import { MotionService } from '../../../core/services/motion.service';
import { letterCount, splitLetters } from '../../../shared/utils/split-text';

/**
 * Full-screen hero. The headline is split into letters (Devanagari-safe) and animated with a GSAP
 * stagger. The h1 carries the full headline as aria-label and the letter spans are aria-hidden, so
 * screen readers read it once, normally. Under prefers-reduced-motion no GSAP animation runs.
 * The split re-renders from the translate stream, so switching language replays the letters.
 */
@Component({
  selector: 'app-hero', standalone: true,
  imports: [NgOptimizedImage, DecimalPipe, TranslatePipe, ButtonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: '../../../../styles/components/hero.scss',
  template: `
    <section class="hero" id="home" aria-labelledby="hero-title">
      <div class="hero__glow hero__glow--one" aria-hidden="true"></div><div class="hero__glow hero__glow--two" aria-hidden="true"></div>
      <div class="hero__skyline" aria-hidden="true">
        <svg viewBox="0 0 1440 360" preserveAspectRatio="none"><path class="hero__skyline-far" d="M0 360V288h140v-60h100v60h155v-86h100v86h160v-48h130v48h100v-78h150v78h110v-54h185v126Z"/><path d="M0 360V240h70v-80h38v80h55V120h32v120h45V190h70v50h36v-94h68v94h30V80h22V36h15v44h22v160h53v-58h95v58h44V132h60v108h45v-70h90v70h40V108h44v132h56v-92h90v92h52v-55h80v175Z"/></svg>
      </div>
      <div class="container hero__grid">
        <div class="hero__content">
          <div class="hero__eyebrow"><span class="hero__live-dot" aria-hidden="true"></span>{{ 'hero.eyebrow' | translate }}</div>
          <h1 id="hero-title" class="hero__title" [attr.aria-label]="headline()">
            <span class="hero__line" aria-hidden="true">
              @for (word of line1(); track $index) {
                <span class="hero__word">@for (letter of word.chars; track letter.index) {<span class="hero__char">{{ letter.char }}</span>}</span>
              }
            </span>
            <span class="hero__line hero__line--accent" aria-hidden="true">
              @for (word of line2(); track $index) {
                <span class="hero__word">@for (letter of word.chars; track letter.index) {<span class="hero__char" [style.--p]="position(letter.index)">{{ letter.char }}</span>}</span>
              }
            </span>
          </h1>
          <p class="hero__subtitle">{{ 'hero.subtitle' | translate }}</p>
          <div class="hero__actions">
            <a pButton href="#complaints" class="hero__primary"><i class="pi pi-file-edit" aria-hidden="true"></i><span>{{ 'hero.complaint' | translate }}</span></a>
            <a pButton href="#kaam" severity="secondary" [outlined]="true" class="hero__secondary"><i class="pi pi-arrow-down" aria-hidden="true"></i><span>{{ 'hero.work' | translate }}</span></a>
          </div>
          <ul class="hero__trust" [attr.aria-label]="'a11y.commitments' | translate">
            <li><i class="pi pi-verified" aria-hidden="true"></i>{{ 'hero.trust1' | translate }}</li>
            <li><i class="pi pi-clock" aria-hidden="true"></i>{{ 'hero.trust2' | translate }}</li>
            <li><i class="pi pi-map-marker" aria-hidden="true"></i>{{ 'hero.trust3' | translate }}</li>
          </ul>
        </div>
        <div class="hero__visual">
          <div class="hero__orbit" aria-hidden="true"><span></span><span></span><span></span></div>
          <div class="hero__portrait-ring">
            <img [ngSrc]="config.portrait" width="640" height="760" priority [alt]="'hero.portraitAlt' | translate: { name: config.name }">
          </div>
          <div class="hero__identity glass-card">
            <span class="hero__status"><i class="pi pi-circle-fill" aria-hidden="true"></i>{{ 'hero.available' | translate }}</span>
            <strong>{{ config.name }}</strong><small>{{ 'hero.role' | translate }}</small>
          </div>
          @if (stats(); as s) {
            <div class="hero__badge hero__badge--fund"><i class="pi pi-chart-pie" aria-hidden="true"></i><span><strong>{{ s.fund }}%</strong>{{ 'hero.fundBadge' | translate }}</span></div>
            <div class="hero__badge hero__badge--people"><i class="pi pi-users" aria-hidden="true"></i><span><strong>{{ s.families | number }}+</strong>{{ 'hero.familiesBadge' | translate }}</span></div>
          }
        </div>
      </div>
      <a class="hero__scroll" href="#about" [attr.aria-label]="'a11y.scrollAbout' | translate"><span>{{ 'hero.scroll' | translate }}</span><i class="pi pi-angle-down" aria-hidden="true"></i></a>
    </section>
  `
})
export class HeroComponent implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly motion = inject(MotionService);
  private readonly injector = inject(Injector);
  private readonly translate = inject(TranslateService);
  private readonly civic = inject(CivicDataService);
  private context?: gsap.Context;
  private letterTween?: gsap.core.Tween;
  private readonly viewReady = signal(false);
  readonly config = SITE_CONFIG;

  private readonly title1 = toSignal(this.translate.stream('hero.title1'), { initialValue: '' });
  private readonly title2 = toSignal(this.translate.stream('hero.title2'), { initialValue: '' });
  readonly line1 = computed(() => splitLetters(String(this.title1())));
  readonly line2 = computed(() => splitLetters(String(this.title2()), letterCount(this.line1())));
  readonly headline = computed(() => `${this.title1()} ${this.title2()}`.trim());
  private readonly line2Range = computed(() => {
    const start = letterCount(this.line1());
    return { start, length: Math.max(letterCount(this.line2()) - 1, 1) };
  });
  readonly stats = computed(() => {
    const data = this.civic.data();
    if (!data) return null;
    return { fund: data.fundSummary.utilisationPercent, families: data.impacts.find(item => item.key === 'families')?.value ?? 0 };
  });

  constructor() {
    // Replay the letter animation whenever the split headline changes (first load or language switch).
    effect(() => {
      this.line1(); this.line2();
      if (!this.viewReady()) return;
      untracked(() => afterNextRender(() => this.animateLetters(), { injector: this.injector }));
    });
  }

  /** 0..1 position of a letter across the accent line, used for the per-letter colour gradient. */
  position(index: number): number {
    const { start, length } = this.line2Range();
    return Math.min(Math.max((index - start) / length, 0), 1);
  }

  ngAfterViewInit(): void {
    this.viewReady.set(true);
    if (this.motion.reduced()) return;
    gsap.registerPlugin(ScrollTrigger);
    this.context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
      timeline.from('.hero__eyebrow', { opacity: 0, y: 18, duration: .55 })
        .from('.hero__subtitle, .hero__actions, .hero__trust', { opacity: 0, y: 24, stagger: .12, duration: .65 }, '+=.35')
        .from('.hero__portrait-ring', { opacity: 0, scale: .82, duration: .9 }, '-=.9')
        .from('.hero__identity, .hero__badge', { opacity: 0, scale: .8, stagger: .12, duration: .5 }, '-=.45');
      gsap.to('.hero__skyline', { yPercent: 20, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: .8 } });
      gsap.to('.hero__orbit', { rotation: 360, duration: 24, repeat: -1, ease: 'none' });
    }, this.host.nativeElement);
  }

  ngOnDestroy(): void { this.letterTween?.kill(); this.context?.revert(); }

  private animateLetters(): void {
    if (this.motion.reduced()) return;
    const letters = this.host.nativeElement.querySelectorAll<HTMLElement>('.hero__char');
    if (!letters.length) return;
    this.letterTween?.kill();
    this.letterTween = gsap.fromTo(letters,
      { opacity: 0, yPercent: 85, rotateX: -75 },
      { opacity: 1, yPercent: 0, rotateX: 0, duration: .7, ease: 'power3.out', stagger: .028, clearProps: 'transform,opacity' });
  }
}
