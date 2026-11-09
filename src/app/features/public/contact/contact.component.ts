import { ChangeDetectionStrategy, Component, inject, ViewEncapsulation } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { QRCodeComponent } from 'angularx-qrcode';
import { CivicDataService } from '../../../core/services/civic-data.service';
import { SITE_CONFIG } from '../../../core/config/site.config';
import { MOTION } from '../../../shared/animations/motion';
import { SectionHeadingComponent } from '../../../shared/components/section-heading/section-heading.component';
import { RevealDirective } from '../../../shared/directives/reveal.directive';

@Component({
  selector: 'app-contact', standalone: true,
  imports: [TranslatePipe, ButtonModule, QRCodeComponent, SectionHeadingComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: '../../../../styles/components/contact.scss',
  template: `
    <section class="section contact" id="sampark" aria-labelledby="contact-title">
      <div class="contact__glow" aria-hidden="true"></div>
      <div class="container">
        <app-section-heading headingId="contact-title" [title]="'contact.title' | translate" [kicker]="'contact.kicker' | translate" [description]="'contact.description' | translate" icon="pi pi-phone" [center]="true" appReveal />
        @if (data.data(); as civic) {
          <div class="contact__grid">
            <article class="contact-card surface-card" [animate.enter]="motion.stagger" [style.--stagger-i]="0">
              <span class="contact-card__icon" aria-hidden="true"><i class="pi pi-map-marker"></i></span><h3>{{ 'contact.office' | translate }}</h3>
              <address>{{ civic.contact.address }}</address>
              <a href="https://maps.google.com/?q=Mahakali+Caves+Road+Andheri+East+Mumbai" target="_blank" rel="noopener noreferrer">{{ 'contact.directions' | translate }} <i class="pi pi-arrow-up-right" aria-hidden="true"></i></a>
            </article>
            <article class="contact-card surface-card" [animate.enter]="motion.stagger" [style.--stagger-i]="1">
              <span class="contact-card__icon" aria-hidden="true"><i class="pi pi-clock"></i></span><h3>{{ 'contact.timings' | translate }}</h3>
              <p>{{ civic.contact.timings }}</p><span class="contact-card__open"><i class="pi pi-circle-fill" aria-hidden="true"></i>{{ 'contact.openToday' | translate }}</span>
            </article>
            <article class="contact-card surface-card" [animate.enter]="motion.stagger" [style.--stagger-i]="2">
              <span class="contact-card__icon" aria-hidden="true"><i class="pi pi-phone"></i></span><h3>{{ 'contact.phoneEmail' | translate }}</h3>
              <a [href]="tel(civic.contact.phone)">{{ civic.contact.phone }}</a><a [href]="'mailto:' + civic.contact.email">{{ civic.contact.email }}</a>
            </article>
          </div>
          <div class="contact__connect glass-card" appReveal>
            <div class="contact__map" role="img" [attr.aria-label]="'a11y.mapPlaceholder' | translate">
              <div class="contact__roads" aria-hidden="true"></div>
              <span class="contact__pin" aria-hidden="true"><i class="pi pi-map-marker"></i></span>
              <div class="contact__map-label" aria-hidden="true"><strong>{{ civic.contact.mapLabel }}</strong><small>Mahakali Caves Road · Andheri East</small></div>
              <span class="contact__map-note" aria-hidden="true">{{ 'contact.mapNote' | translate }}</span>
            </div>
            <div class="contact__qr">
              <span class="eyebrow">{{ 'contact.qrKicker' | translate }}</span><h3>{{ 'contact.qrTitle' | translate }}</h3><p>{{ 'contact.qrText' | translate }}</p>
              <div class="contact__qr-code"><qrcode [qrdata]="whatsappUrl" [width]="180" [margin]="1" colorDark="#0B1F3A" colorLight="#ffffff" elementType="svg" errorCorrectionLevel="M" [alt]="'a11y.qr' | translate" [ariaLabel]="'a11y.qr' | translate" /></div>
              <a pButton [href]="whatsappUrl" target="_blank" rel="noopener noreferrer" severity="success"><i class="pi pi-whatsapp" aria-hidden="true"></i><span>{{ 'contact.whatsapp' | translate }}</span></a>
              <div class="contact__socials">
                <a [href]="config.social.facebook" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="pi pi-facebook" aria-hidden="true"></i></a>
                <a [href]="config.social.instagram" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="pi pi-instagram" aria-hidden="true"></i></a>
                <a [href]="config.social.youtube" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><i class="pi pi-youtube" aria-hidden="true"></i></a>
              </div>
            </div>
          </div>
        }
      </div>
    </section>
  `
})
export class ContactComponent {
  readonly data = inject(CivicDataService);
  readonly config = SITE_CONFIG;
  readonly motion = MOTION;
  readonly whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsapp}?text=${encodeURIComponent('Namaskar, mujhe Ward 45 seva mein madad chahiye.')}`;
  tel(phone: string): string { return `tel:${phone.replace(/\s/g, '')}`; }
}
