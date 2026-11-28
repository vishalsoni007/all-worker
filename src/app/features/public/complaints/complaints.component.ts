import { ChangeDetectionStrategy, Component, computed, ElementRef, inject, signal, ViewEncapsulation } from '@angular/core';
import { DatePipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { InputTextModule } from 'primeng/inputtext';
import { TextareaModule } from 'primeng/textarea';
import { SelectModule } from 'primeng/select';
import { FileSelectEvent, FileUploadModule } from 'primeng/fileupload';
import { ButtonModule } from 'primeng/button';
import { FloatLabelModule } from 'primeng/floatlabel';
import { ChartModule } from 'primeng/chart';
import { StepperModule } from 'primeng/stepper';
import { TagModule } from 'primeng/tag';
import { ConfirmationService, MessageService } from 'primeng/api';
import confetti from 'canvas-confetti';
import { CivicDataService } from '../../../core/services/civic-data.service';
import { ACTIVE_PROFILE } from '../../../core/config/worker-profiles';
import { ComplaintService } from '../../../core/services/complaint.service';
import { MotionService } from '../../../core/services/motion.service';
import { ThemeService } from '../../../core/services/theme.service';
import { Complaint, ComplaintStatus } from '../../../core/models/civic.models';
import { MOTION } from '../../../shared/animations/motion';
import { SectionHeadingComponent } from '../../../shared/components/section-heading/section-heading.component';
import { RevealDirective } from '../../../shared/directives/reveal.directive';

const CATEGORIES = ['Road / Pothole', 'Paani', 'Street Light', 'Safai', 'Drainage', 'Health', 'Other'] as const;
const STAGE_ORDER: ComplaintStatus[] = ['Received', 'In Progress', 'Resolved'];

/**
 * Samasya Tracker: reactive complaint form (grouped area select, upload, validation), generated ID
 * with toast + confetti, a read-only stepper, local withdrawal and a preview chart.
 */
@Component({
  selector: 'app-complaints', standalone: true,
  imports: [DatePipe, ReactiveFormsModule, TranslatePipe, InputTextModule, TextareaModule, SelectModule, FileUploadModule, ButtonModule, FloatLabelModule, ChartModule, StepperModule, TagModule, SectionHeadingComponent, RevealDirective],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  styleUrl: '../../../../styles/components/complaints.scss',
  template: `
    <section class="section complaints" aria-labelledby="complaints-title">
      <div class="container">
        <app-section-heading headingId="complaints-title" [title]="'complaints.title' | translate" [kicker]="'complaints.kicker' | translate" [description]="'complaints.description' | translate" icon="pi pi-file-edit" [center]="true" appReveal />
        <div class="complaints__grid">
          <article class="complaint-form surface-card" appReveal aria-labelledby="complaint-form-title">
            <div class="card-heading"><span class="card-heading__icon" aria-hidden="true"><i class="pi pi-plus-circle"></i></span><div><span class="eyebrow">{{ 'complaints.newKicker' | translate }}</span><h3 id="complaint-form-title">{{ 'complaints.formTitle' | translate }}</h3></div></div>
            <p>{{ 'complaints.localNotice' | translate }} <a [href]="civicPortalUrl" target="_blank" rel="noopener noreferrer">{{ 'contact.civicPortal' | translate }}</a></p>
            <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
              <div class="form-grid">
                <div class="field">
                  <p-floatlabel variant="on">
                    <input pInputText id="complaint-name" formControlName="name" autocomplete="name" [attr.aria-invalid]="invalid('name')" [attr.aria-describedby]="invalid('name') ? 'complaint-name-error' : null">
                    <label for="complaint-name">{{ 'form.name' | translate }}</label>
                  </p-floatlabel>
                  @if (invalid('name')) { <small class="field__error" id="complaint-name-error"><i class="pi pi-exclamation-circle" aria-hidden="true"></i>{{ 'form.required' | translate }}</small> }
                </div>
                <div class="field">
                  <p-floatlabel variant="on">
                    <input pInputText id="complaint-mobile" formControlName="mobile" inputmode="numeric" autocomplete="tel-national" maxlength="10" [attr.aria-invalid]="invalid('mobile')" [attr.aria-describedby]="invalid('mobile') ? 'complaint-mobile-error' : null">
                    <label for="complaint-mobile">{{ 'form.mobile' | translate }}</label>
                  </p-floatlabel>
                  @if (invalid('mobile')) { <small class="field__error" id="complaint-mobile-error"><i class="pi pi-exclamation-circle" aria-hidden="true"></i>{{ 'form.invalidMobile' | translate }}</small> }
                </div>
                <div class="field">
                  <p-floatlabel variant="on">
                    <p-select inputId="complaint-area" formControlName="area" [options]="areaOptions" [group]="true" optionLabel="label" optionValue="value"
                      optionGroupLabel="label" optionGroupChildren="items" [filter]="true" filterBy="label" appendTo="body" styleClass="w-full" [invalid]="invalid('area')" />
                    <label for="complaint-area">{{ 'form.area' | translate }}</label>
                  </p-floatlabel>
                  @if (invalid('area')) { <small class="field__error"><i class="pi pi-exclamation-circle" aria-hidden="true"></i>{{ 'form.required' | translate }}</small> }
                </div>
                <div class="field">
                  <p-floatlabel variant="on">
                    <p-select inputId="complaint-category" formControlName="category" [options]="categoryOptions()" optionLabel="label" optionValue="value" appendTo="body" styleClass="w-full" [invalid]="invalid('category')" />
                    <label for="complaint-category">{{ 'form.category' | translate }}</label>
                  </p-floatlabel>
                  @if (invalid('category')) { <small class="field__error"><i class="pi pi-exclamation-circle" aria-hidden="true"></i>{{ 'form.required' | translate }}</small> }
                </div>
                <div class="field field--full">
                  <p-floatlabel variant="on">
                    <textarea pTextarea id="complaint-description" formControlName="description" rows="5" maxlength="500" [attr.aria-invalid]="invalid('description')" aria-describedby="complaint-description-hint"></textarea>
                    <label for="complaint-description">{{ 'form.description' | translate }}</label>
                  </p-floatlabel>
                  <div class="field__hint" id="complaint-description-hint">
                    <span>@if (invalid('description')) { <span class="field__error field__error--inline"><i class="pi pi-exclamation-circle" aria-hidden="true"></i>{{ 'form.minDescription' | translate }}</span> }</span>
                    <span>{{ form.controls.description.value.length }}/500</span>
                  </div>
                </div>
                <div class="field field--full upload-row">
                  <p-fileupload mode="basic" name="photo" accept="image/*" [maxFileSize]="5000000" [chooseLabel]="'form.photo' | translate" chooseIcon="pi pi-camera" [auto]="false" (onSelect)="fileSelected($event)" />
                  @if (photoName()) { <span class="upload-row__file"><i class="pi pi-image" aria-hidden="true"></i>{{ photoName() }}</span> }
                  <small>{{ 'complaints.photoHint' | translate }}</small>
                </div>
              </div>
              <button pButton type="submit" class="w-full" size="large" [loading]="submitting()"><i class="pi pi-send" aria-hidden="true"></i><span>{{ 'form.submit' | translate }}</span></button>
              <p class="privacy-note"><i class="pi pi-lock" aria-hidden="true"></i>{{ 'complaints.privacy' | translate }}</p>
            </form>
            @if (created(); as complaint) {
              <div class="complaint-success" role="status" aria-live="polite" [animate.enter]="motion.pop" [animate.leave]="motion.leave">
                <span aria-hidden="true"><i class="pi pi-check"></i></span>
                <div>
                  <strong>{{ 'complaints.successTitle' | translate }}</strong><p>{{ 'complaints.successId' | translate }}</p>
                  <button type="button" (click)="copyId(complaint.id)" [attr.aria-label]="('a11y.copyId' | translate) + ' ' + complaint.id">{{ complaint.id }} <i class="pi pi-copy" aria-hidden="true"></i></button>
                </div>
              </div>
            }
          </article>

          <div class="complaints__side">
            <article class="tracker glass-card" appReveal [revealDelay]=".1" aria-labelledby="tracker-title">
              <div class="card-heading"><span class="card-heading__icon card-heading__icon--green" aria-hidden="true"><i class="pi pi-search"></i></span><div><span class="eyebrow">{{ 'complaints.trackKicker' | translate }}</span><h3 id="tracker-title">{{ 'complaints.trackTitle' | translate }}</h3></div></div>
              <form class="tracker__search" (ngSubmit)="track()">
                <label class="sr-only" for="tracker-id">{{ 'a11y.track' | translate }}</label>
                <input pInputText id="tracker-id" [formControl]="trackControl" [placeholder]="'complaints.trackPlaceholder' | translate" autocomplete="off" spellcheck="false">
                <button pButton type="submit" [attr.aria-label]="'a11y.track' | translate"><i class="pi pi-arrow-right" aria-hidden="true"></i></button>
              </form>
              @if (demoIds().length) {
                <p class="tracker__demo">{{ 'complaints.demoIds' | translate }}
                  @for (id of demoIds(); track id) { <button type="button" class="text-button" (click)="useDemo(id)">{{ id }}</button> }
                </p>
              }
              @if (trackingError()) {
                <p class="tracker__error" role="alert" [animate.enter]="motion.enter" [animate.leave]="motion.leave"><i class="pi pi-exclamation-triangle" aria-hidden="true"></i>{{ 'complaints.notFound' | translate }}</p>
              }
              @if (tracked(); as complaint) {
                <div class="tracker__result" [animate.enter]="motion.enter" [animate.leave]="motion.leave" aria-live="polite">
                  <div class="tracker__summary">
                    <div><span>{{ complaint.id }}</span><strong>{{ categoryLabel(complaint.category) }} · {{ complaint.area }}</strong></div>
                    <p-tag [value]="'status.' + complaint.status | translate" [severity]="statusSeverity(complaint.status)" [icon]="stageIcon(complaint.status)" />
                  </div>
                  <p-stepper [value]="stepValue(complaint.status)" class="tracker__stepper" [style.--tracker-progress]="progress(complaint.status)">
                    <p-step-list>
                      @for (stage of complaint.stages; track stage.label; let i = $index) {
                        <p-step [value]="i + 1">
                          <ng-template #content let-active="active">
                            <div class="tracker__step" [class.tracker__step--done]="isDone(i, complaint.status)" [class.tracker__step--active]="active"
                              [animate.enter]="motion.stagger" [style.--stagger-i]="i">
                              <span class="tracker__marker" aria-hidden="true"><i [class]="isDone(i, complaint.status) ? 'pi pi-check' : stageIcon(stage.label)"></i></span>
                              <span class="tracker__step-label">{{ 'status.' + stage.label | translate }}</span>
                              <small>{{ stage.date ? (stage.date | date: 'dd MMM') : ('complaints.stagePending' | translate) }}</small>
                            </div>
                          </ng-template>
                        </p-step>
                      }
                    </p-step-list>
                    <p-step-panels>
                      @for (stage of complaint.stages; track stage.label; let i = $index) {
                        <p-step-panel [value]="i + 1">
                          <ng-template #content>
                            <div class="tracker__panel" [animate.enter]="motion.enter">
                              <strong>{{ 'status.' + stage.label | translate }}@if (stage.date) { · {{ stage.date | date: 'dd MMM yyyy' }} }</strong>
                              <p>{{ stage.detail | translate }}</p>
                            </div>
                          </ng-template>
                        </p-step-panel>
                      }
                    </p-step-panels>
                  </p-stepper>
                  @if (canWithdraw(complaint.id)) {
                    <button pButton type="button" severity="danger" [outlined]="true" size="small" class="tracker__withdraw" (click)="confirmWithdraw(complaint)">
                      <i class="pi pi-times-circle" aria-hidden="true"></i><span>{{ 'complaints.withdraw' | translate }}</span>
                    </button>
                  }
                </div>
              }
            </article>
            <article class="complaint-chart surface-card" appReveal [revealDelay]=".15" aria-labelledby="complaint-chart-title">
              <div class="card-heading"><span class="card-heading__icon" aria-hidden="true"><i class="pi pi-chart-bar"></i></span><div><span class="eyebrow">{{ 'complaints.chartKicker' | translate }}</span><h3 id="complaint-chart-title">{{ 'complaints.chartTitle' | translate }}</h3></div></div>
              @if (chartData().labels.length) {
                <p-chart type="bar" [data]="chartData()" [options]="chartOptions()" height="280px" [ariaLabel]="'a11y.chartComplaints' | translate" />
              } @else {
                <p>{{ 'complaints.emptyChart' | translate }}</p>
              }
            </article>
          </div>
        </div>
      </div>
    </section>
  `
})
export class ComplaintsComponent {
  private readonly fb = inject(FormBuilder);
  private readonly service = inject(ComplaintService);
  private readonly messages = inject(MessageService);
  private readonly confirmation = inject(ConfirmationService);
  private readonly translate = inject(TranslateService);
  private readonly motionService = inject(MotionService);
  private readonly theme = inject(ThemeService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  readonly data = inject(CivicDataService);
  readonly motion = MOTION;
  readonly civicPortalUrl = ACTIVE_PROFILE.contact.civicPortalUrl;
  readonly demoIds = computed(() => this.data.data()?.complaints.map(item => item.id) ?? []);

  readonly submitting = signal(false);
  readonly photoName = signal('');
  readonly created = signal<Complaint | null>(null);
  readonly trackedId = signal<string | null>(null);
  readonly trackingError = signal(false);
  /** Resolved through the service so a withdrawn complaint disappears from the tracker automatically. */
  readonly tracked = computed(() => { const id = this.trackedId(); return id ? this.service.track(id) ?? null : null; });
  readonly trackControl = new FormControl('', { nonNullable: true });

  /** Translated labels; re-emit on language change. */
  private readonly categoryLabels = toSignal(this.translate.stream('complaintCategory'), { initialValue: {} });
  private readonly chartLabels = toSignal(this.translate.stream(['complaints.resolved', 'complaints.pending']), { initialValue: {} });

  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    mobile: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
    area: ['', Validators.required],
    category: ['', Validators.required],
    description: ['', [Validators.required, Validators.minLength(15), Validators.maxLength(500)]]
  });

  readonly areaOptions = ACTIVE_PROFILE.workingAreas.map(area => ({
    label: area.name,
    items: area.localities.length
      ? area.localities.map(locality => ({ label: locality, value: `${locality}, ${area.name}` }))
      : [{ label: area.name, value: area.name }]
  }));
  readonly categoryOptions = computed(() => CATEGORIES.map(value => ({ value, label: this.categoryLabel(value) })));

  readonly chartData = computed(() => {
    const rows = this.service.chartRows();
    const labels = this.chartLabels() as Record<string, string>;
    return {
      // `labels` is read above, so this recomputes after a language switch.
      labels: rows.map(row => this.t('category.' + row.category)),
      datasets: [
        { label: labels['complaints.resolved'] ?? 'Resolved', data: rows.map(row => row.resolved), backgroundColor: '#138A4B', borderRadius: 7 },
        { label: labels['complaints.pending'] ?? 'Pending', data: rows.map(row => row.pending), backgroundColor: '#E87511', borderRadius: 7 }
      ]
    };
  });
  readonly chartOptions = computed(() => {
    const text = this.theme.dark() ? '#E7EEF7' : '#24364D';
    const grid = this.theme.dark() ? 'rgba(255,255,255,.12)' : 'rgba(11,31,58,.08)';
    return {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { labels: { usePointStyle: true, color: text } } },
      scales: { x: { grid: { display: false }, ticks: { color: text } }, y: { beginAtZero: true, grid: { color: grid }, ticks: { color: text } } }
    };
  });

  invalid(name: keyof typeof this.form.controls): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.dirty || control.touched);
  }
  categoryLabel(category: string): string { return (this.categoryLabels() as Record<string, string>)[category] ?? category; }
  fileSelected(event: FileSelectEvent): void { this.photoName.set(event.files[0]?.name ?? ''); }

  submit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      this.focusFirstInvalid();
      this.messages.add({ severity: 'warn', summary: this.t('complaints.invalidToast'), detail: this.t('complaints.invalidDetail') });
      return;
    }
    this.submitting.set(true);
    this.service.submit({ ...this.form.getRawValue(), photoName: this.photoName() }).subscribe(complaint => {
      this.service.save(complaint);
      this.created.set(complaint);
      this.trackControl.setValue(complaint.id);
      this.trackedId.set(complaint.id);
      this.trackingError.set(false);
      this.submitting.set(false);
      this.messages.add({ severity: 'success', summary: this.t('complaints.registeredToast'), detail: `${this.t('complaints.successId')}: ${complaint.id}`, life: 6000 });
      this.celebrate();
      this.form.reset();
      this.photoName.set('');
    });
  }

  track(): void {
    const match = this.service.track(this.trackControl.value);
    this.trackedId.set(match?.id ?? null);
    this.trackingError.set(!match);
  }
  useDemo(id: string): void { this.trackControl.setValue(id); this.track(); }

  copyId(id: string): void {
    navigator.clipboard?.writeText(id).catch(() => undefined);
    this.messages.add({ severity: 'info', summary: this.t('complaints.copied'), detail: id });
  }

  canWithdraw(id: string): boolean { return this.service.canWithdraw(id); }
  confirmWithdraw(complaint: Complaint): void {
    this.confirmation.confirm({
      header: this.t('complaints.withdrawHeader'),
      message: this.t('complaints.withdrawMessage', { id: complaint.id }),
      icon: 'pi pi-exclamation-triangle',
      defaultFocus: 'reject',
      acceptButtonProps: { label: this.t('complaints.withdraw'), severity: 'danger', icon: 'pi pi-times-circle' },
      rejectButtonProps: { label: this.t('common.cancel'), severity: 'secondary', outlined: true },
      accept: () => {
        if (!this.service.withdraw(complaint.id)) return;
        if (this.created()?.id === complaint.id) this.created.set(null);
        this.trackedId.set(null);
        this.trackControl.setValue('');
        this.messages.add({ severity: 'info', summary: this.t('complaints.withdrawn'), detail: this.t('complaints.withdrawnDetail', { id: complaint.id }) });
      }
    });
  }

  stepValue(status: ComplaintStatus): number { return STAGE_ORDER.indexOf(status) + 1; }
  /** 0, 50 or 100 — drives the animated connector fill between steps. */
  progress(status: ComplaintStatus): string { return `${(STAGE_ORDER.indexOf(status) / (STAGE_ORDER.length - 1)) * 100}%`; }
  isDone(index: number, status: ComplaintStatus): boolean {
    const current = STAGE_ORDER.indexOf(status);
    return index < current || (status === 'Resolved' && index === current);
  }
  stageIcon(label: ComplaintStatus): string { return label === 'Resolved' ? 'pi pi-check-circle' : label === 'In Progress' ? 'pi pi-cog' : 'pi pi-inbox'; }
  statusSeverity(status: ComplaintStatus): 'success' | 'warn' | 'info' { return status === 'Resolved' ? 'success' : status === 'In Progress' ? 'warn' : 'info'; }

  private t(key: string, params?: Record<string, unknown>): string { return String(this.translate.instant(key, params)); }

  private celebrate(): void {
    if (this.motionService.reduced()) return;
    confetti({ particleCount: 110, spread: 75, origin: { y: .65 }, colors: ['#FF9933', '#0B1F3A', '#138A4B', '#ffffff'], disableForReducedMotion: true });
  }

  /** Moves focus to the first invalid control (inputs, textarea, or the focusable element inside p-select). */
  private focusFirstInvalid(): void {
    const invalid = this.host.nativeElement.querySelector<HTMLElement>('.complaint-form .ng-invalid:not(form)');
    if (!invalid) return;
    const target = invalid.matches('input, textarea') ? invalid : invalid.querySelector<HTMLElement>('input, textarea, [tabindex="0"], [role="combobox"]');
    (target ?? invalid).focus();
  }
}
