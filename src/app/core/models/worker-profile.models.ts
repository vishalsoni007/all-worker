import { ImpactStat, JourneyMilestone, WardArea, WorkCategory } from './civic.models';

export interface PublicSource {
  label: string;
  url: string;
}

export interface PublishedImage {
  path: string;
  alt: string;
  credit: string;
  license: string;
  sourceUrl: string;
}

export interface SocialProfile {
  platform: 'Instagram' | 'X' | 'LinkedIn';
  username: string;
  url: string;
  evidenceUrl: string;
}

export type ActivityCategory = WorkCategory | 'Civic administration';
export type ActivityStatus = 'Completed' | 'Ongoing' | 'Proposed';

export interface CivicActivity {
  id: string;
  title: string;
  description: string;
  kind: 'Public event' | 'Council motion' | 'Project';
  category: ActivityCategory;
  status: ActivityStatus;
  date?: string;
  location?: string;
  image?: PublishedImage;
  comparison?: { before: PublishedImage; after: PublishedImage };
  sources: readonly PublicSource[];
}

export interface WorkerProfile {
  id: string;
  name: string;
  shortName: string;
  location: string;
  ward: { number: number; division: string; locality: string };
  party: string;
  bio: string;
  portrait?: PublishedImage;
  social: readonly SocialProfile[];
  workingAreas: WardArea[];
  activities: readonly CivicActivity[];
  journey: JourneyMilestone[];
  election: { year: number; indicators: ImpactStat[] };
  sources: readonly PublicSource[];
  contact: {
    officeName: string;
    address: string;
    directionsUrl: string;
    email?: string;
    phone?: string;
    hours?: string;
    civicPortalUrl: string;
    civicWhatsAppUrl?: string;
  };
  civicDataPath: string;
}
