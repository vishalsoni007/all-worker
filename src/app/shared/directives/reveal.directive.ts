import { AfterViewInit, Directive, ElementRef, inject, Input, OnDestroy } from '@angular/core';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionService } from '../../core/services/motion.service';

@Directive({ selector: '[appReveal]', standalone: true })
export class RevealDirective implements AfterViewInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly motion = inject(MotionService);
  private tween?: gsap.core.Tween;
  @Input() revealDelay = 0;

  ngAfterViewInit(): void {
    if (this.motion.reduced()) return;
    gsap.registerPlugin(ScrollTrigger);
    this.tween = gsap.fromTo(this.host.nativeElement,
      { autoAlpha: 0, y: 42 },
      { autoAlpha: 1, y: 0, duration: .75, delay: this.revealDelay, ease: 'power3.out', scrollTrigger: { trigger: this.host.nativeElement, start: 'top 88%', once: true } }
    );
  }
  ngOnDestroy(): void { this.tween?.scrollTrigger?.kill(); this.tween?.kill(); }
}
