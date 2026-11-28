import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ACTIVE_PROFILE } from '../../../core/config/worker-profiles';

@Component({
  selector: 'app-floating-whatsapp', standalone: true, imports: [TranslatePipe], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `@if (url) { <a class="whatsapp-float" [href]="url" target="_blank" rel="noopener noreferrer" [attr.aria-label]="'a11y.whatsapp' | translate"><i class="pi pi-whatsapp" aria-hidden="true"></i><span>{{ 'helpline.whatsappShort' | translate }}</span></a> }`
})
export class FloatingWhatsappComponent {
  readonly url = ACTIVE_PROFILE.contact.civicWhatsAppUrl;
}
