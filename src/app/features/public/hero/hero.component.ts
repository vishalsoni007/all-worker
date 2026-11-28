import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, inject, OnDestroy, signal, ViewEncapsulation } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ACTIVE_PROFILE, PROFILE_FALLBACK_IMAGE, WARD_LABEL } from '../../../core/config/worker-profiles';
import { MotionService } from '../../../core/services/motion.service';
import { letterCount, splitLetters } from '../../../shared/utils/split-text';

/**
 * Full-screen hero. The headline is split into letters (Devanagari-safe) and animated with a GSAP
 * stagger. The h1 carries the full headline as aria-label and the letter spans are aria-hidden, so
 * screen readers read it once, normally. Under prefers-reduced-motion no GSAP animation runs.
 */
@Component({
  selector: 'app-hero', standalone: true,
  imports: [NgOptimizedImage, TranslatePipe, ButtonModule],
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
          <h1 id="hero-title" class="hero__title" [attr.aria-label]="headline">
            <span class="hero__line" aria-hidden="true">
              @for (word of line1; track $index) {
                <span class="hero__word">@for (letter of word.chars; track letter.index) {<span class="hero__char">{{ letter.char }}</span>}</span>
              }
            </span>
            <span class="hero__line hero__line--accent" aria-hidden="true">
              @for (word of line2; track $index) {
                <span class="hero__word">@for (letter of word.chars; track letter.index) {<span class="hero__char" [style.--p]="position(letter.index)">{{ letter.char }}</span>}</span>
              }
            </span>
          </h1>
          <p class="hero__subtitle">{{ 'hero.subtitle' | translate }}</p>
          <div class="hero__actions">
            <a pButton href="#complaints" class="hero__primary"><i class="pi pi-file-edit" aria-hidden="true"></i><span>{{ 'hero.complaint' | translate }}</span></a>
            <a pButton href="#kaam" severity="secondary" [outlined]="true" class="hero__secondary"><i class="pi pi-arrow-down" aria-hidden="true"></i><span>{{ 'hero.work' | translate }}</span></a>
          </div>
          <ul class="hero__trust" [attr.aria-label]="'a11y.profileDetails' | translate">
            <li><i class="pi pi-map-marker" aria-hidden="true"></i>{{ profile.location }}</li>
            <li><i class="pi pi-building" aria-hidden="true"></i>{{ profile.ward.division }}</li>
            <li><i class="pi pi-id-card" aria-hidden="true"></i>{{ profile.party }}</li>
          </ul>
        </div>
        <div class="hero__visual">
          <div class="hero__orbit" aria-hidden="true"><span></span><span></span><span></span></div>
          <div class="hero__portrait-ring">
            <img [ngSrc]="portrait()" width="640" height="760" priority
              [alt]="portrait() === fallbackImage ? '' : profile.portrait?.alt ?? ''"
              (error)="portrait.set(fallbackImage)">
          </div>
          <div class="hero__identity glass-card">
            <span class="hero__status"><i class="pi pi-map-marker" aria-hidden="true"></i>{{ profile.ward.locality }}</span>
            <strong>{{ profile.name }}</strong><small>{{ 'hero.role' | translate }}</small>
          </div>
        </div>
      </div>
      <a class="hero__scroll" href="#about" [attr.aria-label]="'a11y.scrollAbout' | translate"><span>{{ 'hero.scroll' | translate }}</span><i class="pi pi-angle-down" aria-hidden="true"></i></a>
    </section>
  `
})
export class HeroComponent implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly motion = inject(MotionService);
  private context?: gsap.Context;
  private letterTween?: gsap.core.Tween;
  readonly profile = ACTIVE_PROFILE;
  readonly fallbackImage = PROFILE_FALLBACK_IMAGE;
  readonly portrait = signal(this.profile.portrait?.path ?? this.fallbackImage);
  readonly headline = `${this.profile.name} · ${WARD_LABEL}`;
  readonly line1 = splitLetters(this.profile.name);
  private readonly accentStart = letterCount(this.line1);
  readonly line2 = splitLetters(WARD_LABEL, this.accentStart);
  private readonly accentLength = Math.max(letterCount(this.line2) - 1, 1);

  /** 0..1 position of a letter across the accent line, used for the per-letter colour gradient. */
  position(index: number): number {
    return Math.min(Math.max((index - this.accentStart) / this.accentLength, 0), 1);
  }

  ngAfterViewInit(): void {
    if (this.motion.reduced()) return;
    this.animateLetters();
    gsap.registerPlugin(ScrollTrigger);
    this.context = gsap.context(() => {
      const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
      timeline.from('.hero__eyebrow', { opacity: 0, y: 18, duration: .55 })
        .from('.hero__subtitle, .hero__actions, .hero__trust', { opacity: 0, y: 24, stagger: .12, duration: .65 }, '+=.35')
        .from('.hero__portrait-ring', { opacity: 0, scale: .82, duration: .9 }, '-=.9')
        .from('.hero__identity', { opacity: 0, scale: .8, duration: .5 }, '-=.45');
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
