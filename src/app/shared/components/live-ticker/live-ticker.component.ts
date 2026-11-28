import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';

/** CSS infinite marquee. The item list is rendered twice for a seamless loop; the copy is hidden from screen readers. */
@Component({
  selector: 'app-live-ticker', standalone: true, imports: [TranslatePipe], changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <aside class="ticker" [attr.aria-label]="'a11y.liveUpdates' | translate">
      <div class="ticker__label"><span class="ticker__dot" aria-hidden="true"></span>{{ 'common.updates' | translate }}</div>
      <div class="ticker__window" role="marquee" tabindex="0" [attr.aria-label]="'a11y.liveUpdates' | translate"><div class="ticker__track">
        @for (set of [0, 1]; track set) {
          <div class="ticker__set" [attr.aria-hidden]="set === 1 ? 'true' : null">
            @for (item of items(); track $index) { <span><i class="pi pi-megaphone" aria-hidden="true"></i>{{ item }}</span> }
          </div>
        }
      </div></div>
    </aside>
  `
})
export class LiveTickerComponent { readonly items = input<string[]>([]); }
