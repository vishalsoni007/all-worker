import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { MOTION } from '../../animations/motion';
import { HELPLINES } from '../../../core/config/site.config';

@Component({
  selector: 'app-ward-helpline', standalone: true, imports: [TranslatePipe], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <aside class="helpline" [class.helpline--open]="open()" [attr.aria-label]="'a11y.emergency' | translate">
      <button class="helpline__toggle" type="button" (click)="open.update(value => !value)" [attr.aria-expanded]="open()" aria-controls="helpline-body">
        <i class="pi pi-phone" aria-hidden="true"></i><span>{{ 'helpline.title' | translate }}</span>
        <i class="pi" [class.pi-angle-down]="open()" [class.pi-angle-up]="!open()" aria-hidden="true"></i>
      </button>
      @if (open()) {
        <div class="helpline__body" id="helpline-body" [animate.enter]="motion.enter" [animate.leave]="motion.leave">
          @for (item of numbers; track item.number) {
            <a [href]="'tel:' + item.number"><i [class]="item.icon" aria-hidden="true"></i><span>{{ item.labelKey | translate }}</span><strong>{{ item.number }}</strong></a>
          }
          <small>{{ 'helpline.note' | translate }}</small>
        </div>
      }
    </aside>
  `
})
export class WardHelplineComponent {
  readonly open = signal(false);
  readonly motion = MOTION;
  readonly numbers = HELPLINES;
}
