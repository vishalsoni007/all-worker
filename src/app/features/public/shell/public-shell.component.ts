import { ChangeDetectionStrategy, Component, inject, ViewEncapsulation } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ScrollTopModule } from 'primeng/scrolltop';
import { CivicDataService } from '../../../core/services/civic-data.service';
import { ACTIVE_PROFILE } from '../../../core/config/worker-profiles';
import { MOTION } from '../../../shared/animations/motion';
import { NavbarComponent } from '../navbar/navbar.component';
import { HeroComponent } from '../hero/hero.component';
import { AboutComponent } from '../about/about.component';
import { ImpactComponent } from '../impact/impact.component';
import { WorksComponent } from '../works/works.component';
import { ComplaintsComponent } from '../complaints/complaints.component';
import { SchemesComponent } from '../schemes/schemes.component';
import { EventsComponent } from '../events/events.component';
import { TransparencyComponent } from '../transparency/transparency.component';
import { VoicesComponent } from '../voices/voices.component';
import { ContactComponent } from '../contact/contact.component';
import { FooterComponent } from '../footer/footer.component';
import { LiveTickerComponent } from '../../../shared/components/live-ticker/live-ticker.component';
import { WardHelplineComponent } from '../../../shared/components/ward-helpline/ward-helpline.component';
import { FloatingWhatsappComponent } from '../../../shared/components/floating-whatsapp/floating-whatsapp.component';
import { SectionSkeletonComponent } from '../../../shared/components/section-skeleton/section-skeleton.component';

/**
 * Single-page composition. Navbar, hero and about render immediately; every later section is an
 * `@defer (on viewport)` block with a p-skeleton placeholder, so its code, styles and libraries
 * (Chart.js, qrcode, confetti…) load only when the visitor scrolls near it.
 * Native `animate.enter` / `animate.leave` classes are switched off by the prefers-reduced-motion rule in base/_motion.scss.
 */
@Component({
  selector: 'app-public-shell', standalone: true,
  imports: [TranslatePipe, ToastModule, ConfirmDialogModule, ScrollTopModule, NavbarComponent, HeroComponent, AboutComponent, ImpactComponent, WorksComponent, ComplaintsComponent, SchemesComponent, EventsComponent, TransparencyComponent, VoicesComponent, ContactComponent, FooterComponent, LiveTickerComponent, WardHelplineComponent, FloatingWhatsappComponent, SectionSkeletonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: '../../../../styles/components/shell.scss',
  template: `
    <div class="shell" [animate.enter]="motion.route">
      <a class="skip-link" href="#main-content">{{ 'a11y.skip' | translate }}</a>
      <app-navbar />
      @if (updates.length) { <app-live-ticker [items]="updates" /> }
      @if (data.error()) { <p class="shell__error container" role="alert"><i class="pi pi-exclamation-triangle" aria-hidden="true"></i>{{ 'common.loadError' | translate }}</p> }
      <main id="main-content" tabindex="-1">
        <app-hero />
        <app-about />
        @defer (on viewport; prefetch on idle) { <app-impact /> } @placeholder { <app-section-skeleton /> }
        <div id="kaam">
          @defer (on viewport; prefetch on idle) { <app-works /> } @placeholder { <app-section-skeleton /> }
        </div>
        <div id="complaints">
          @defer (on viewport; prefetch on idle) { <app-complaints /> } @placeholder { <app-section-skeleton /> }
        </div>
        <div id="yojana">
          @defer (on viewport; prefetch on idle) { <app-schemes /> } @placeholder { <app-section-skeleton /> }
        </div>
        <div id="events">
          @defer (on viewport; prefetch on idle) { <app-events /> } @placeholder { <app-section-skeleton /> }
        </div>
        <div id="funds">
          @defer (on viewport; prefetch on idle) { <app-transparency /> } @placeholder { <app-section-skeleton /> }
        </div>
        @defer (on viewport; prefetch on idle) { <app-voices /> } @placeholder { <app-section-skeleton /> }
        <div id="sampark">
          @defer (on viewport; prefetch on idle) { <app-contact /> } @placeholder { <app-section-skeleton /> }
        </div>
      </main>
      @defer (on viewport; prefetch on idle) { <app-footer /> } @placeholder { <div class="footer-placeholder" aria-hidden="true"></div> }
      <app-ward-helpline />
      <app-floating-whatsapp />
      <p-toast position="top-right" />
      <p-confirmdialog styleClass="confirm-dialog" [style]="{ width: 'min(92vw, 28rem)' }" />
      <p-scrolltop [threshold]="500" icon="pi pi-arrow-up" [buttonAriaLabel]="'a11y.scrollTop' | translate" />
    </div>
  `
})
export class PublicShellComponent {
  readonly data = inject(CivicDataService);
  readonly updates = ACTIVE_PROFILE.activities.map(activity => activity.title);
  readonly motion = MOTION;
}
