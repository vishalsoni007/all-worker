import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';
import { ACTIVE_PROFILE } from '../config/worker-profiles';
import { CivicDataService } from './civic-data.service';
import { ComplaintService } from './complaint.service';

describe('ComplaintService local preview', () => {
  let service: ComplaintService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        { provide: CivicDataService, useValue: { data: signal({ complaints: [], complaintChart: [] }) } }
      ]
    });
    service = TestBed.inject(ComplaintService);
    vi.useFakeTimers();
  });

  afterEach(() => vi.useRealTimers());

  async function savePreview(category: string) {
    const pending = firstValueFrom(service.submit({
      name: 'Sample Resident',
      mobile: '6000000000',
      area: ACTIVE_PROFILE.ward.locality,
      category,
      description: 'Sample details for the preview.'
    }));
    await vi.advanceTimersByTimeAsync(850);
    const record = await pending;
    service.save(record);
    return record;
  }

  it('uses the active ward and creates a local chart row without a published baseline', async () => {
    expect(service.chartRows()).toEqual([]);
    const record = await savePreview('Road / Pothole');
    expect(record.id).toMatch(new RegExp(`^W${ACTIVE_PROFILE.ward.number}-\\d{4}-\\d{4}$`));
    expect(service.track(` ${record.id.toLowerCase()} `)).toEqual(record);
    expect(service.chartRows()).toEqual([{ category: 'Road', pending: 1, resolved: 0 }]);
    expect(service.withdraw(record.id)).toBe(true);
    expect(service.track(record.id)).toBeUndefined();
    expect(service.chartRows()).toEqual([]);
  });

  it('keeps Other entries trackable without adding a chart category', async () => {
    const record = await savePreview('Other');
    expect(service.track(record.id)).toEqual(record);
    expect(service.chartRows()).toEqual([]);
  });
});
