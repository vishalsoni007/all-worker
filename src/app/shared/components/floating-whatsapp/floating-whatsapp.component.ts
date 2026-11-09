import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { SITE_CONFIG } from '../../../core/config/site.config';

@Component({
  selector: 'app-floating-whatsapp', standalone: true, imports: [TranslatePipe], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<a class="whatsapp-float" [href]="url" target="_blank" rel="noopener noreferrer" [attr.aria-label]="'a11y.whatsapp' | translate"><i class="pi pi-whatsapp" aria-hidden="true"></i><span>{{ 'helpline.whatsappShort' | translate }}</span></a>`
})
export class FloatingWhatsappComponent {
  readonly url = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent('Namaskar, mujhe Ward 45 seva ke baare mein madad chahiye.')}`;
}
