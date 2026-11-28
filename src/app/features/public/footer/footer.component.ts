import { ChangeDetectionStrategy, Component, ViewEncapsulation } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { HELPLINES, NAV_ITEMS } from '../../../core/config/site.config';
import { ACTIVE_PROFILE, WARD_LABEL } from '../../../core/config/worker-profiles';

@Component({
  selector: 'app-footer', standalone: true, imports: [TranslatePipe], changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: '../../../../styles/components/footer.scss',
  template: `
    <footer class="footer">
      <div class="container footer__grid">
        <div class="footer__brand">
          <div><span class="navbar__mark" aria-hidden="true"><i class="pi pi-building-columns"></i></span><div><h2 class="footer__name">{{ profile.name }}</h2><p>{{ wardLabel }} · {{ profile.ward.division }}</p></div></div>
          <p class="footer__areas">{{ profile.location }}</p>
        </div>
        <nav [attr.aria-label]="'a11y.footerLinks' | translate">
          <h3>{{ 'footer.quickLinks' | translate }}</h3>
          @for (item of nav; track item.fragment) { <a [href]="'#' + item.fragment"><i class="pi pi-angle-right" aria-hidden="true"></i>{{ item.labelKey | translate }}</a> }
        </nav>
        <div>
          <h3>{{ 'footer.office' | translate }}</h3>
          <address>{{ profile.contact.address }}</address>
          @if (profile.contact.email; as email) {
            <a [href]="'mailto:' + email"><i class="pi pi-envelope" aria-hidden="true"></i>{{ email }}</a>
          }
        </div>
        <div>
          <h3>{{ 'footer.emergency' | translate }}</h3>
          @for (item of helplines; track item.number) {
            <a [href]="'tel:' + item.number">{{ item.labelKey | translate }} · {{ item.number }}</a>
          }
        </div>
      </div>
      <div class="footer__bottom"><div class="container">
        <p>{{ 'footer.notice' | translate }}</p>
      </div></div>
    </footer>
  `
})
export class FooterComponent {
  readonly profile = ACTIVE_PROFILE;
  readonly wardLabel = WARD_LABEL;
  readonly nav = NAV_ITEMS;
  readonly helplines = HELPLINES;
}
