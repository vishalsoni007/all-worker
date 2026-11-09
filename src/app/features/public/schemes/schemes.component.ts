import { ChangeDetectionStrategy, Component, inject, signal, ViewEncapsulation } from '@angular/core';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DialogModule } from 'primeng/dialog';
import { TabsModule } from 'primeng/tabs';
import { TagModule } from 'primeng/tag';
import { MessageService } from 'primeng/api';
import { CivicDataService } from '../../../core/services/civic-data.service';
import { Scheme } from '../../../core/models/civic.models';
import { MOTION } from '../../../shared/animations/motion';
import { SectionHeadingComponent } from '../../../shared/components/section-heading/section-heading.component';
import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { TiltDirective } from '../../../shared/directives/tilt.directive';

/** Yojana help: p-card per scheme (eligibility + documents preview), p-dialog guide with p-tabs. */
@Component({
  selector: 'app-schemes', standalone: true,
  imports: [TranslatePipe, ButtonModule, CardModule, DialogModule, TabsModule, TagModule, SectionHeadingComponent, RevealDirective, TiltDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: '../../../../styles/components/schemes.scss',
  template: `
    <section class="section schemes section--alt" id="yojana" aria-labelledby="schemes-title">
      <div class="container">
        <app-section-heading headingId="schemes-title" [title]="'schemes.title' | translate" [kicker]="'schemes.kicker' | translate" [description]="'schemes.description' | translate" icon="pi pi-id-card" [center]="true" appReveal />
        @if (data.data(); as civic) {
          <div class="schemes__grid">
            @for (scheme of civic.schemes; track scheme.id; let i = $index) {
              <div class="schemes__item" [animate.enter]="motion.stagger" [style.--stagger-i]="i">
                <p-card styleClass="scheme-card" appTilt>
                  <div class="scheme-card__top"><span class="scheme-card__icon" aria-hidden="true"><i [class]="scheme.icon"></i></span><p-tag [value]="scheme.category" severity="secondary" /></div>
                  <h3 class="scheme-card__title">{{ scheme.name }}</h3>
                  <p class="scheme-card__summary">{{ scheme.summary }}</p>
                  <div class="scheme-card__block">
                    <h4><i class="pi pi-check-circle" aria-hidden="true"></i>{{ 'schemes.eligibility' | translate }}</h4>
                    <ul>@for (item of scheme.eligibility.slice(0, 2); track item) { <li>{{ item }}</li> }</ul>
                  </div>
                  <div class="scheme-card__block">
                    <h4><i class="pi pi-paperclip" aria-hidden="true"></i>{{ 'schemes.documents' | translate }}</h4>
                    <p class="scheme-card__count">{{ 'schemes.docCount' | translate: { count: scheme.documents.length } }} · {{ scheme.documents.slice(0, 2).join(', ') }}…</p>
                  </div>
                  <ng-template #footer>
                    <button pButton type="button" class="w-full" (click)="openGuide(scheme)" [attr.aria-label]="('common.applyHelp' | translate) + ': ' + scheme.name">
                      <i class="pi pi-question-circle" aria-hidden="true"></i><span>{{ 'common.applyHelp' | translate }}</span>
                    </button>
                  </ng-template>
                </p-card>
              </div>
            }
          </div>
          <div class="scheme-help glass-card" appReveal>
            <span class="scheme-help__icon" aria-hidden="true"><i class="pi pi-headphones"></i></span>
            <div><strong>{{ 'schemes.helpTitle' | translate }}</strong><p>{{ 'schemes.helpText' | translate }}</p></div>
            <a pButton href="tel:+912226844500"><i class="pi pi-phone" aria-hidden="true"></i><span>{{ 'schemes.helpCall' | translate }}</span></a>
          </div>
        }
      </div>
    </section>

    <p-dialog [visible]="guideVisible()" (visibleChange)="guideVisible.set($event)" [modal]="true" [draggable]="false" [dismissableMask]="true"
      [style]="{ width: 'min(94vw, 46rem)' }" [header]="selected()?.name ?? ''">
      @if (selected(); as scheme) {
        <div class="guide-dialog" [animate.enter]="motion.pop">
          <div class="guide-dialog__intro"><span class="scheme-card__icon" aria-hidden="true"><i [class]="scheme.icon"></i></span><div><p-tag [value]="scheme.category" /><p>{{ scheme.summary }}</p></div></div>
          <p-tabs value="process">
            <p-tablist>
              <p-tab value="process">{{ 'schemes.process' | translate }}</p-tab>
              <p-tab value="eligibility">{{ 'schemes.eligibility' | translate }}</p-tab>
              <p-tab value="documents">{{ 'schemes.documents' | translate }}</p-tab>
            </p-tablist>
            <p-tabpanels>
              <p-tabpanel value="process"><ol class="process-list">@for (item of scheme.steps; track item; let n = $index) { <li><span aria-hidden="true">{{ n + 1 }}</span><p>{{ item }}</p></li> }</ol></p-tabpanel>
              <p-tabpanel value="eligibility"><ul class="check-list">@for (item of scheme.eligibility; track item) { <li><i class="pi pi-check-circle" aria-hidden="true"></i>{{ item }}</li> }</ul></p-tabpanel>
              <p-tabpanel value="documents"><ul class="check-list">@for (item of scheme.documents; track item) { <li><i class="pi pi-paperclip" aria-hidden="true"></i>{{ item }}</li> }</ul></p-tabpanel>
            </p-tabpanels>
          </p-tabs>
          <div class="guide-dialog__help"><i class="pi pi-map-marker" aria-hidden="true"></i><div><strong>{{ 'schemes.desk' | translate }}</strong><p>{{ 'schemes.deskTiming' | translate }}</p></div></div>
          <button pButton type="button" class="w-full" size="large" (click)="requestHelp(scheme)"><i class="pi pi-calendar-plus" aria-hidden="true"></i><span>{{ 'common.applyHelp' | translate }}</span></button>
        </div>
      }
    </p-dialog>
  `
})
export class SchemesComponent {
  readonly data = inject(CivicDataService);
  private readonly messages = inject(MessageService);
  private readonly translate = inject(TranslateService);
  readonly motion = MOTION;
  readonly selected = signal<Scheme | null>(null);
  readonly guideVisible = signal(false);

  openGuide(scheme: Scheme): void { this.selected.set(scheme); this.guideVisible.set(true); }
  requestHelp(scheme: Scheme): void {
    this.guideVisible.set(false);
    this.messages.add({ severity: 'success', summary: String(this.translate.instant('schemes.requested')), detail: String(this.translate.instant('schemes.requestedDetail', { name: scheme.name })) });
  }
}
