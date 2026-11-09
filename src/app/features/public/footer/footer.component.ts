import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { NAV_ITEMS, SITE_CONFIG } from '../../../core/config/site.config';

@Component({
  selector: 'app-footer', standalone: true, imports: [TranslatePipe], changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: '../../../../styles/components/footer.scss',
  template: `
    <footer class="footer">
      <div class="container footer__grid">
        <div class="footer__brand">
          <div><span class="navbar__mark" aria-hidden="true"><i class="pi pi-building-columns"></i></span><div><h2 class="footer__name">{{ config.name }}</h2><p>Nagarsevak · {{ config.ward }} · Mumbai</p></div></div>
          <p>{{ 'footer.tagline' | translate }}</p>
          <p class="footer__areas">Andheri East · Kurla · Ghatkopar · Vikhroli · Chembur</p>
        </div>
        <nav [attr.aria-label]="'a11y.footerLinks' | translate">
          <h3>{{ 'footer.quickLinks' | translate }}</h3>
          @for (item of nav; track item.fragment) { <a [href]="'#' + item.fragment"><i class="pi pi-angle-right" aria-hidden="true"></i>{{ item.labelKey | translate }}</a> }
        </nav>
        <div>
          <h3>{{ 'footer.office' | translate }}</h3>
          <address>{{ config.address }}</address>
          <a [href]="phoneHref"><i class="pi pi-phone" aria-hidden="true"></i>{{ config.phone }}</a>
          <a [href]="'mailto:' + config.email"><i class="pi pi-envelope" aria-hidden="true"></i>{{ config.email }}</a>
        </div>
        <div>
          <h3>{{ 'footer.emergency' | translate }}</h3>
          <a href="tel:100">{{ 'helpline.police' | translate }} · 100</a><a href="tel:101">{{ 'helpline.fire' | translate }} · 101</a>
          <a href="tel:108">{{ 'helpline.ambulance' | translate }} · 108</a><a href="tel:1916">{{ 'helpline.bmc' | translate }} · 1916</a>
        </div>
      </div>
      <div class="footer__bottom"><div class="container">
        <p>© {{ year }} {{ config.name }} · {{ config.ward }}. {{ 'footer.rights' | translate }}</p>
        <p>{{ 'footer.made' | translate }}</p>
        <p>{{ 'common.demo' | translate }}</p>
      </div></div>
    </footer>
  `
})
export class FooterComponent {
  readonly config = SITE_CONFIG;
  readonly nav = NAV_ITEMS;
  readonly year = new Date().getFullYear();
  readonly phoneHref = `tel:${SITE_CONFIG.phone.replace(/\s/g, '')}`;
}
