import { Directive, ElementRef, HostListener, inject } from '@angular/core';
import { MotionService } from '../../core/services/motion.service';

@Directive({ selector: '[appTilt]', standalone: true })
export class TiltDirective {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly motion = inject(MotionService);
  @HostListener('pointermove', ['$event']) move(event: PointerEvent): void {
    if (this.motion.reduced() || event.pointerType === 'touch') return;
    const rect = this.host.nativeElement.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - .5) * 7;
    const y = ((event.clientY - rect.top) / rect.height - .5) * -7;
    this.host.nativeElement.style.transform = `perspective(800px) rotateX(${y}deg) rotateY(${x}deg) translateY(-5px)`;
  }
  @HostListener('pointerleave') reset(): void { this.host.nativeElement.style.transform = ''; }
}
