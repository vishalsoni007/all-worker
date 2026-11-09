import { AfterViewInit, Directive, ElementRef, inject, Input, OnDestroy } from '@angular/core';
import { MotionService } from '../../core/services/motion.service';

@Directive({ selector: '[appCountUp]', standalone: true })
export class CountUpDirective implements AfterViewInit, OnDestroy {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly motion = inject(MotionService);
  private observer?: IntersectionObserver;
  private frame = 0;
  @Input({ required: true }) appCountUp = 0;
  @Input() countSuffix = '';

  ngAfterViewInit(): void {
    if (this.motion.reduced() || typeof IntersectionObserver === 'undefined') return this.render(this.appCountUp);
    this.observer = new IntersectionObserver(entries => {
      if (!entries[0]?.isIntersecting) return;
      this.animate();
      this.observer?.disconnect();
    }, { threshold: .45 });
    this.observer.observe(this.element.nativeElement);
  }

  ngOnDestroy(): void { this.observer?.disconnect(); cancelAnimationFrame(this.frame); }

  private animate(): void {
    const start = performance.now();
    const duration = 1400;
    const tick = (time: number) => {
      const progress = Math.min((time - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      this.render(Math.round(this.appCountUp * eased));
      if (progress < 1) this.frame = requestAnimationFrame(tick);
    };
    this.frame = requestAnimationFrame(tick);
  }

  private render(value: number): void { this.element.nativeElement.textContent = `${value.toLocaleString('en-IN')}${this.countSuffix}`; }
}
