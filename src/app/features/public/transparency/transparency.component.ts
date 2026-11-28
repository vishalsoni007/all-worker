import { ChangeDetectionStrategy, Component, computed, inject, signal, ViewEncapsulation } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { ChartModule } from 'primeng/chart';
import { TableModule } from 'primeng/table';
import { TagModule } from 'primeng/tag';
import { ProgressBarModule } from 'primeng/progressbar';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { SelectModule } from 'primeng/select';
import { ConfirmationService, MessageService } from 'primeng/api';
import { CivicDataService } from '../../../core/services/civic-data.service';
import { AreaName, FundProject, ProjectStatus } from '../../../core/models/civic.models';
import { MOTION } from '../../../shared/animations/motion';
import { SectionHeadingComponent } from '../../../shared/components/section-heading/section-heading.component';
import { RevealDirective } from '../../../shared/directives/reveal.directive';

const STATUSES: ProjectStatus[] = ['Completed', 'In Progress', 'Planned'];
const SECTOR_COLORS = ['#E87511', '#2F86C9', '#F2B705', '#138A4B', '#6BBF59', '#7E57C2', '#D64545'];

/** Fund Hisaab: KPIs, doughnut + bar charts, filterable p-table, and a confirmed (p-confirmdialog) CSV export. */
@Component({
  selector: 'app-transparency', standalone: true,
  imports: [CurrencyPipe, FormsModule, TranslatePipe, ChartModule, TableModule, TagModule, ProgressBarModule, ButtonModule, InputTextModule, IconFieldModule, InputIconModule, SelectModule, SectionHeadingComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: '../../../../styles/components/funds.scss',
  template: `
    <section class="section transparency section--navy" aria-labelledby="funds-title">
      <div class="container">
        <div class="transparency__heading">
          <app-section-heading headingId="funds-title" [title]="'funds.title' | translate" [kicker]="'funds.kicker' | translate" [description]="'funds.description' | translate" icon="pi pi-chart-pie" appReveal />
          @if (data.data()?.fundProjects?.length) {
            <button pButton type="button" severity="contrast" class="transparency__download" (click)="confirmDownload()"><i class="pi pi-download" aria-hidden="true"></i><span>{{ 'funds.download' | translate }}</span></button>
          }
        </div>
        @if (data.data(); as civic) {
          @if (civic.fundSummary; as summary) {
            <ul class="fund-kpis">
              <li [animate.enter]="motion.stagger" [style.--stagger-i]="0"><span>{{ 'funds.sanctioned' | translate }}</span><strong>{{ summary.sanctioned | currency: 'INR' : 'symbol' : '1.0-0' : 'en-IN' }}</strong></li>
              <li [animate.enter]="motion.stagger" [style.--stagger-i]="1"><span>{{ 'funds.utilised' | translate }}</span><strong>{{ summary.utilised | currency: 'INR' : 'symbol' : '1.0-0' : 'en-IN' }}</strong><small>{{ 'funds.deployed' | translate: { value: summary.utilisationPercent } }}</small></li>
              <li [animate.enter]="motion.stagger" [style.--stagger-i]="2"><span>{{ 'funds.available' | translate }}</span><strong>{{ summary.available | currency: 'INR' : 'symbol' : '1.0-0' : 'en-IN' }}</strong></li>
            </ul>
          }
          @if (civic.fundChart.length) {
          <div class="fund-charts">
            <article class="fund-chart" appReveal aria-labelledby="fund-allocation-title">
              <div><span class="eyebrow">{{ 'funds.allocationKicker' | translate }}</span><h3 id="fund-allocation-title">{{ 'funds.allocationTitle' | translate }}</h3></div>
              <p-chart type="doughnut" [data]="pieData()" [options]="pieOptions" height="300px" [ariaLabel]="'a11y.chartAllocation' | translate" />
            </article>
            <article class="fund-chart" appReveal [revealDelay]=".1" aria-labelledby="fund-util-title">
              <div><span class="eyebrow">{{ 'funds.utilKicker' | translate }}</span><h3 id="fund-util-title">{{ 'funds.utilTitle' | translate }}</h3></div>
              <p-chart type="bar" [data]="barData()" [options]="barOptions" height="300px" [ariaLabel]="'a11y.chartUtilisation' | translate" />
            </article>
          </div>
          }
          @if (civic.fundProjects.length) {
          <article class="fund-table" appReveal aria-labelledby="fund-ledger-title">
            <div class="fund-table__toolbar">
              <div><span class="eyebrow">{{ 'funds.ledgerKicker' | translate }}</span><h3 id="fund-ledger-title">{{ 'funds.ledgerTitle' | translate }}</h3></div>
              <div class="fund-table__filters" role="search">
                <p-iconfield iconPosition="left">
                  <p-inputicon styleClass="pi pi-search" />
                  <input pInputText type="search" [ngModel]="query()" (ngModelChange)="query.set($event)" [placeholder]="'funds.search' | translate" [attr.aria-label]="'a11y.filterProjects' | translate">
                </p-iconfield>
                <p-select [options]="areaOptions()" [ngModel]="area()" (ngModelChange)="area.set($event)" optionLabel="label" optionValue="value" [ariaLabel]="'funds.colArea' | translate" appendTo="body" />
                <p-select [options]="statusOptions()" [ngModel]="status()" (ngModelChange)="status.set($event)" optionLabel="label" optionValue="value" [ariaLabel]="'funds.colStatus' | translate" appendTo="body" />
              </div>
            </div>
            <p-table [value]="filteredProjects()" [paginator]="true" [rows]="6" [rowsPerPageOptions]="[6, 10, 15]" styleClass="p-datatable-sm" [tableStyle]="{ 'min-width': '52rem' }" dataKey="id">
              <ng-template #header>
                <tr>
                  <th pSortableColumn="name" scope="col">{{ 'funds.colProject' | translate }} <p-sortIcon field="name" /></th>
                  <th pSortableColumn="area" scope="col">{{ 'funds.colArea' | translate }} <p-sortIcon field="area" /></th>
                  <th pSortableColumn="budget" scope="col">{{ 'funds.colBudget' | translate }} <p-sortIcon field="budget" /></th>
                  <th pSortableColumn="spent" scope="col">{{ 'funds.colSpent' | translate }} <p-sortIcon field="spent" /></th>
                  <th scope="col">{{ 'funds.colStatus' | translate }}</th>
                  <th pSortableColumn="progress" scope="col">{{ 'funds.colProgress' | translate }} <p-sortIcon field="progress" /></th>
                </tr>
              </ng-template>
              <ng-template #body let-project>
                <tr>
                  <td><strong>{{ project.name }}</strong><small>{{ 'category.' + project.category | translate }}</small></td>
                  <td>{{ project.area }}<small>{{ project.locality }}</small></td>
                  <td>{{ project.budget | currency: 'INR' : 'symbol' : '1.0-0' : 'en-IN' }}</td>
                  <td>{{ project.spent | currency: 'INR' : 'symbol' : '1.0-0' : 'en-IN' }}</td>
                  <td><p-tag [value]="'status.' + project.status | translate" [severity]="severity(project.status)" /></td>
                  <td><p-progressbar [value]="project.progress" [showValue]="true" [attr.aria-label]="'a11y.progress' | translate: { value: project.progress }" /></td>
                </tr>
              </ng-template>
              <ng-template #emptymessage><tr><td colspan="6">{{ 'funds.empty' | translate }}</td></tr></ng-template>
            </p-table>
            <p class="fund-table__note"><i class="pi pi-shield" aria-hidden="true"></i>{{ 'funds.note' | translate }}</p>
          </article>
          } @else if (!civic.fundSummary && !civic.fundChart.length) {
            <p>{{ 'funds.noPublishedData' | translate }}</p>
          }
        }
      </div>
    </section>
  `
})
export class TransparencyComponent {
  readonly data = inject(CivicDataService);
  private readonly messages = inject(MessageService);
  private readonly confirmation = inject(ConfirmationService);
  private readonly translate = inject(TranslateService);
  readonly motion = MOTION;

  readonly query = signal('');
  readonly area = signal<AreaName | 'All'>('All');
  readonly status = signal<ProjectStatus | 'All'>('All');
  /** Re-emits on language change so filter option labels stay translated. */
  private readonly labels = toSignal(this.translate.stream(['funds.allAreas', 'funds.allStatus', 'funds.allocated', 'funds.utilised', ...STATUSES.map(s => 'status.' + s)]), { initialValue: {} });
  private label(key: string): string { return (this.labels() as Record<string, string>)[key] ?? key; }

  readonly areaOptions = computed(() => [
    { label: this.label('funds.allAreas'), value: 'All' },
    ...Array.from(new Set((this.data.data()?.fundProjects ?? []).map(project => project.area)), area => ({ label: area, value: area }))
  ]);
  readonly statusOptions = computed(() => [{ label: this.label('funds.allStatus'), value: 'All' }, ...STATUSES.map(status => ({ label: this.label('status.' + status), value: status }))]);

  readonly filteredProjects = computed<FundProject[]>(() => {
    const query = this.query().toLowerCase().trim();
    const area = this.area();
    const status = this.status();
    return (this.data.data()?.fundProjects ?? []).filter(row =>
      (area === 'All' || row.area === area) &&
      (status === 'All' || row.status === status) &&
      (!query || `${row.name} ${row.area} ${row.locality} ${row.category}`.toLowerCase().includes(query)));
  });

  readonly pieData = computed(() => {
    const rows = this.data.data()?.fundChart ?? [];
    return { labels: rows.map(r => r.category), datasets: [{ data: rows.map(r => r.allocated), backgroundColor: SECTOR_COLORS, borderColor: '#0B1F3A', borderWidth: 2 }] };
  });
  readonly barData = computed(() => {
    const rows = this.data.data()?.fundChart ?? [];
    return {
      labels: rows.map(r => r.category),
      datasets: [
        { label: this.label('funds.allocated'), data: rows.map(r => r.allocated), backgroundColor: '#7FA6D6', borderRadius: 6 },
        { label: this.label('funds.utilised'), data: rows.map(r => r.utilised), backgroundColor: '#FF9933', borderRadius: 6 }
      ]
    };
  });
  // The charts sit on the navy section in both themes, so light text is always correct here.
  readonly pieOptions = { responsive: true, maintainAspectRatio: false, cutout: '64%', plugins: { legend: { position: 'bottom', labels: { color: '#F1F5F9', usePointStyle: true, padding: 16 } } } };
  readonly barOptions = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { labels: { color: '#F1F5F9', usePointStyle: true } } },
    scales: { x: { ticks: { color: '#D7E0EA' }, grid: { display: false } }, y: { ticks: { color: '#D7E0EA' }, grid: { color: 'rgba(255,255,255,.12)' } } }
  };

  severity(status: ProjectStatus): 'success' | 'warn' | 'info' { return status === 'Completed' ? 'success' : status === 'In Progress' ? 'warn' : 'info'; }

  confirmDownload(): void {
    const count = this.data.data()?.fundProjects.length ?? 0;
    this.confirmation.confirm({
      header: this.t('funds.confirmHeader'),
      message: this.t('funds.confirmMessage', { count }),
      icon: 'pi pi-file-export',
      acceptButtonProps: { label: this.t('funds.confirmAccept'), icon: 'pi pi-download' },
      rejectButtonProps: { label: this.t('common.cancel'), severity: 'secondary', outlined: true },
      accept: () => this.download()
    });
  }

  private download(): void {
    const rows = this.data.data()?.fundProjects ?? [];
    const csv = ['Project,Area,Locality,Category,Budget (INR),Spent (INR),Status,Progress',
      ...rows.map(r => [r.name, r.area, r.locality, r.category, r.budget, r.spent, r.status, `${r.progress}%`].map(value => `"${String(value).replace(/"/g, '""')}"`).join(','))].join('\n');
    const url = URL.createObjectURL(new Blob([`\uFEFF${csv}`], { type: 'text/csv;charset=utf-8' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'ward-fund-report.csv';
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 0);
    this.messages.add({ severity: 'info', summary: this.t('funds.downloaded'), detail: this.t('funds.downloadedDetail') });
  }

  private t(key: string, params?: Record<string, unknown>): string { return String(this.translate.instant(key, params)); }
}
