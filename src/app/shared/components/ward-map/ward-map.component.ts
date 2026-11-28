import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { DialogModule } from 'primeng/dialog';
import { ChipModule } from 'primeng/chip';
import { WardArea } from '../../../core/models/civic.models';
import { MOTION } from '../../animations/motion';

/** Schematic working-area selector with keyboard-operable regions. */
@Component({
  selector: 'app-ward-map',
  standalone: true,
  imports: [TranslatePipe, DialogModule, ChipModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="ward-map glass-card" aria-labelledby="ward-map-title">
      <div class="ward-map__copy">
        <span class="eyebrow">{{ 'map.kicker' | translate }}</span>
        <h3 id="ward-map-title">{{ 'map.title' | translate }}</h3>
        <p>{{ 'map.description' | translate }}</p>
        <div class="ward-map__legend"><span aria-hidden="true"></span>{{ 'map.legend' | translate }}</div>
      </div>
      <svg class="ward-map__svg" viewBox="0 0 300 255" role="group" [attr.aria-label]="'a11y.mapGroup' | translate">
        @for (area of areas(); track area.id) {
          <polygon class="ward-map__area" [class.ward-map__area--active]="selected()?.id === area.id"
            [attr.points]="area.points" tabindex="0" role="button" [attr.aria-label]="'a11y.mapArea' | translate: { area: area.name }"
            (click)="open(area)" (keydown.enter)="open(area)" (keydown.space)="$event.preventDefault(); open(area)"></polygon>
          <text class="ward-map__label" [attr.x]="area.labelX" [attr.y]="area.labelY" text-anchor="middle" aria-hidden="true">{{ area.name }}</text>
        }
      </svg>
    </article>

    <p-dialog [header]="selected()?.name ?? ('map.dialog' | translate)" [modal]="true" [draggable]="false" [dismissableMask]="true"
      [visible]="visible()" (visibleChange)="visible.set($event)" [style]="{ width: 'min(92vw, 34rem)' }">
      @if (selected(); as area) {
        <div class="area-dialog" [animate.enter]="motion.pop">
          <h3>{{ area.highlight }}</h3>
          @if (area.localities.length) {
            <p class="area-dialog__subhead">{{ 'map.localities' | translate }}</p>
            <div class="area-dialog__chips">@for (locality of area.localities; track locality) { <p-chip [label]="locality" icon="pi pi-map-marker" /> }</div>
          }
          <p class="muted area-dialog__note">{{ 'map.note' | translate }}</p>
        </div>
      }
    </p-dialog>
  `
})
export class WardMapComponent {
  readonly areas = input.required<WardArea[]>();
  readonly selected = signal<WardArea | null>(null);
  readonly visible = signal(false);
  readonly motion = MOTION;
  open(area: WardArea): void { this.selected.set(area); this.visible.set(true); }
}
