import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { QRCodeComponent } from 'angularx-qrcode';
import { ACTIVE_PROFILE } from '../../../core/config/worker-profiles';
import { SocialProfile } from '../../../core/models/worker-profile.models';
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
    <section class="section contact" aria-labelledby="contact-title">
      <div class="contact__glow" aria-hidden="true"></div>
      <div class="container">
        <app-section-heading headingId="contact-title" [title]="'contact.title' | translate" [kicker]="'contact.kicker' | translate" [description]="'contact.description' | translate" icon="pi pi-phone" [center]="true" appReveal />
          <div class="contact__grid">
            <article class="contact-card surface-card" [animate.enter]="motion.stagger" [style.--stagger-i]="0">
              <span class="contact-card__icon" aria-hidden="true"><i class="pi pi-map-marker"></i></span><h3>{{ contact.officeName }}</h3>
              <address>{{ contact.address }}</address>
              <a [href]="contact.directionsUrl" target="_blank" rel="noopener noreferrer">{{ 'contact.directions' | translate }} <i class="pi pi-arrow-up-right" aria-hidden="true"></i></a>
            </article>
            <article class="contact-card surface-card" [animate.enter]="motion.stagger" [style.--stagger-i]="1">
              <span class="contact-card__icon" aria-hidden="true"><i class="pi pi-clock"></i></span><h3>{{ 'contact.timings' | translate }}</h3>
              <p>{{ contact.hours ?? ('contact.hoursUnavailable' | translate) }}</p>
            </article>
            <article class="contact-card surface-card" [animate.enter]="motion.stagger" [style.--stagger-i]="2">
              <span class="contact-card__icon" aria-hidden="true"><i class="pi pi-envelope"></i></span><h3>{{ 'contact.office' | translate }}</h3>
              @if (contact.phone; as phone) { <a [href]="tel(phone)">{{ phone }}</a> }
              @if (contact.email; as email) { <a [href]="'mailto:' + email">{{ email }}</a> }
              <a [href]="contact.civicPortalUrl" target="_blank" rel="noopener noreferrer">{{ 'contact.civicPortal' | translate }}</a>
            </article>
          </div>
          <div class="contact__connect glass-card" appReveal>
            <div class="contact__map" role="img" [attr.aria-label]="'a11y.mapPlaceholder' | translate">
              <div class="contact__roads" aria-hidden="true"></div>
              <span class="contact__pin" aria-hidden="true"><i class="pi pi-map-marker"></i></span>
              <div class="contact__map-label" aria-hidden="true"><strong>{{ contact.officeName }}</strong><small>{{ profile.ward.locality }}</small></div>
              <span class="contact__map-note" aria-hidden="true">{{ 'contact.mapNote' | translate }}</span>
            </div>
            <div class="contact__qr">
              @if (contact.civicWhatsAppUrl; as whatsappUrl) {
                <h3>{{ 'contact.qrTitle' | translate }}</h3>
                <p>{{ 'contact.qrText' | translate }}</p>
                <div class="contact__qr-code"><qrcode [qrdata]="whatsappUrl" [width]="180" [margin]="1" colorDark="#0B1F3A" colorLight="#ffffff" elementType="svg" errorCorrectionLevel="M" [alt]="'a11y.qr' | translate" [ariaLabel]="'a11y.qr' | translate" /></div>
                <a pButton [href]="whatsappUrl" target="_blank" rel="noopener noreferrer" severity="success"><i class="pi pi-whatsapp" aria-hidden="true"></i><span>{{ 'contact.whatsapp' | translate }}</span></a>
              }
              <div class="contact__socials" [attr.aria-label]="'contact.socials' | translate" role="group">
                @for (social of profile.social; track social.platform) {
                  <a [href]="social.url" target="_blank" rel="noopener noreferrer">
                    <i [class]="socialIcons[social.platform]" aria-hidden="true"></i>
                    <span>{{ social.platform }} · {{ social.username }}</span>
                  </a>
                }
              </div>
            </div>
          </div>
      </div>
    </section>
  `
})
export class ContactComponent {
  readonly profile = ACTIVE_PROFILE;
  readonly contact = this.profile.contact;
  readonly socialIcons: Record<SocialProfile['platform'], string> = {
    Instagram: 'pi pi-instagram', X: 'pi pi-twitter', LinkedIn: 'pi pi-linkedin'
  };
  readonly motion = MOTION;
  tel(phone: string): string { return `tel:${phone.replace(/\s/g, '')}`; }
}
