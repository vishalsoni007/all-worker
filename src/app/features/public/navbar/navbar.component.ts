import { ChangeDetectionStrategy, Component, computed, inject, ViewEncapsulation } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { MenubarModule } from 'primeng/menubar';
import { MenuModule } from 'primeng/menu';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { MenuItem } from 'primeng/api';
import { LanguageCode, LanguageService } from '../../../core/services/language.service';
import { ThemeService } from '../../../core/services/theme.service';
import { NAV_ITEMS } from '../../../core/config/site.config';
import { ACTIVE_PROFILE, WARD_LABEL } from '../../../core/config/worker-profiles';

const NAV_KEYS = [...NAV_ITEMS.map(item => item.labelKey), 'a11y.language', 'theme.light', 'theme.dark'];

/**
 * Sticky glass navbar: p-menubar (built-in hamburger below 1100px) for section links,
 * a p-menu popup for language, and — on narrow phones — a p-menu overflow holding language and theme.
 * Labels come from a translate stream, so the menu model rebuilds when the language changes.
 */
@Component({
  selector: 'app-navbar', standalone: true,
  imports: [FormsModule, MenubarModule, MenuModule, ToggleSwitchModule, TranslatePipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: '../../../../styles/components/navbar.scss',
  template: `
    <header class="navbar">
      <div class="container">
        <p-menubar [model]="items()" styleClass="navbar__menubar" breakpoint="1100px" [ariaLabel]="'nav.label' | translate">
          <ng-template #start>
            <a class="navbar__brand" href="#home" [attr.aria-label]="'a11y.home' | translate">
              <span class="navbar__mark" aria-hidden="true"><i class="pi pi-building-columns"></i></span>
              <span class="navbar__name"><strong>{{ profile.shortName }}</strong><small>{{ wardLabel }} · {{ profile.ward.locality }}</small></span>
            </a>
          </ng-template>
          <ng-template #end>
            <div class="navbar__controls">
              <button type="button" class="navbar__lang" (click)="languageMenu.toggle($event)" aria-haspopup="menu"
                [attr.aria-label]="('a11y.language' | translate) + ': ' + language.option().nativeLabel">
                <i class="pi pi-language" aria-hidden="true"></i><span>{{ language.option().short }}</span><i class="pi pi-angle-down" aria-hidden="true"></i>
              </button>
              <p-menu #languageMenu [model]="languageItems()" [popup]="true" appendTo="body" styleClass="navbar__popup" [ariaLabel]="'a11y.language' | translate" />
              <div class="navbar__theme">
                <i class="pi pi-sun" aria-hidden="true"></i>
                <p-toggleswitch [ngModel]="theme.dark()" (ngModelChange)="theme.setDark($event)" [ariaLabel]="'a11y.theme' | translate" />
                <i class="pi pi-moon" aria-hidden="true"></i>
              </div>
              <button type="button" class="navbar__more" (click)="overflowMenu.toggle($event)" aria-haspopup="menu" [attr.aria-label]="'a11y.more' | translate">
                <i class="pi pi-ellipsis-v" aria-hidden="true"></i>
              </button>
              <p-menu #overflowMenu [model]="overflowItems()" [popup]="true" appendTo="body" styleClass="navbar__popup" [ariaLabel]="'a11y.more' | translate" />
            </div>
          </ng-template>
        </p-menubar>
      </div>
    </header>
  `
})
export class NavbarComponent {
  readonly language = inject(LanguageService);
  readonly theme = inject(ThemeService);
  private readonly translate = inject(TranslateService);
  readonly profile = ACTIVE_PROFILE;
  readonly wardLabel = WARD_LABEL;
  /** Re-emits whenever the active language (or its loaded file) changes. */
  private readonly labels = toSignal(this.translate.stream(NAV_KEYS), { initialValue: {} as Record<string, string> });

  private label(key: string): string { return (this.labels() as Record<string, string>)[key] ?? key; }

  readonly items = computed<MenuItem[]>(() => NAV_ITEMS.map(item => ({
    label: this.label(item.labelKey), icon: item.icon, url: `#${item.fragment}`, target: '_self'
  })));

  readonly languageItems = computed<MenuItem[]>(() => this.language.options.map(option => ({
    label: option.nativeLabel,
    icon: option.code === this.language.current() ? 'pi pi-check' : 'pi pi-globe',
    styleClass: option.code === this.language.current() ? 'navbar__popup-item--active' : undefined,
    command: () => this.setLanguage(option.code)
  })));

  readonly overflowItems = computed<MenuItem[]>(() => [
    { label: this.label('a11y.language'), items: this.languageItems() },
    { separator: true },
    {
      label: this.theme.dark() ? this.label('theme.light') : this.label('theme.dark'),
      icon: this.theme.dark() ? 'pi pi-sun' : 'pi pi-moon',
      command: () => this.theme.toggle()
    }
  ]);

  setLanguage(code: LanguageCode): void { this.language.use(code); }
}
