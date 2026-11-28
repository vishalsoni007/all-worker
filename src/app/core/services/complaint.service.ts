import { computed, inject, Injectable, signal } from '@angular/core';
import { delay, of } from 'rxjs';
import { CivicDataService } from './civic-data.service';
import { Complaint, ComplaintChartRow } from '../models/civic.models';
import { ACTIVE_PROFILE } from '../config/worker-profiles';

export interface ComplaintSubmission {
  name: string; mobile: string; area: string; category: string; description: string; photoName?: string;
}

/** Maps complaint form categories onto the chart rows in civic-data.json. */
const CHART_CATEGORY: Record<string, string> = {
  'Road / Pothole': 'Road', 'Paani': 'Paani', 'Street Light': 'Light', 'Safai': 'Safai', 'Drainage': 'Drainage', 'Health': 'Health'
};

@Injectable({ providedIn: 'root' })
export class ComplaintService {
  private readonly civicData = inject(CivicDataService);
  /** Complaints created in this browser session (in memory only — nothing is sent anywhere). */
  private readonly created = signal<Complaint[]>([]);
  readonly all = computed(() => [...this.created(), ...(this.civicData.data()?.complaints ?? [])]);

  /** Seed chart totals plus session complaints counted as pending, so the chart reacts to new submissions. */
  readonly chartRows = computed<ComplaintChartRow[]>(() => {
    const rows = (this.civicData.data()?.complaintChart ?? []).map(row => ({ ...row }));
    for (const complaint of this.created()) {
      const category = CHART_CATEGORY[complaint.category];
      if (!category) continue;
      const row = rows.find(item => item.category === category);
      if (row) row.pending += 1;
      else rows.push({ category, resolved: 0, pending: 1 });
    }
    return rows;
  });

  submit(payload: ComplaintSubmission) {
    const now = new Date();
    const id = `W${ACTIVE_PROFILE.ward.number}-${now.getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const complaint: Complaint = {
      id, ...payload, createdAt: now.toISOString(), status: 'Received',
      stages: [
        { label: 'Received', date: now.toISOString().slice(0, 10), detail: 'complaints.stageLocal' },
        { label: 'In Progress', detail: 'complaints.stageUnavailable' },
        { label: 'Resolved', detail: 'complaints.stageUnavailable' }
      ]
    };
    return of(complaint).pipe(delay(850));
  }

  save(complaint: Complaint): void { this.created.update(items => [complaint, ...items]); }
  track(id: string): Complaint | undefined { return this.all().find(item => item.id.toLowerCase() === id.trim().toLowerCase()); }
  /** Only complaints filed in this session can be withdrawn; seeded demo records cannot. */
  canWithdraw(id: string): boolean { return this.created().some(item => item.id === id); }
  withdraw(id: string): boolean {
    if (!this.canWithdraw(id)) return false;
    this.created.update(items => items.filter(item => item.id !== id));
    return true;
  }
}
