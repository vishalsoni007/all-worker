import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { catchError, delay, of, take } from 'rxjs';
import { CivicData } from '../models/civic.models';
import { ACTIVE_PROFILE } from '../config/worker-profiles';

@Injectable({ providedIn: 'root' })
export class CivicDataService {
  private readonly http = inject(HttpClient);
  readonly data = signal<CivicData | null>(null);
  readonly loading = signal(true);
  readonly error = signal('');

  constructor() { this.load(); }

  load(): void {
    this.loading.set(true);
    this.error.set('');
    this.http.get<CivicData>(ACTIVE_PROFILE.civicDataPath).pipe(
      delay(450),
      take(1),
      catchError(() => {
        this.error.set('Data load nahi ho paaya. Kripya page refresh karein.');
        return of(null);
      })
    ).subscribe(data => {
      this.data.set(data);
      this.loading.set(false);
    });
  }
}
