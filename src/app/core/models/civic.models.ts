export type WorkCategory = 'Road' | 'Paani' | 'Light' | 'Safai' | 'Garden' | 'School' | 'Health';
export type ProjectStatus = 'Completed' | 'In Progress' | 'Planned';
export type ComplaintStatus = 'Received' | 'In Progress' | 'Resolved';
/** Top-level areas covered by the ward team. Localities belong to one of these. */
export type AreaName = 'Andheri East' | 'Kurla' | 'Ghatkopar' | 'Vikhroli' | 'Chembur';

export interface Representative {
  name: string;
  role: string;
  ward: string;
  party: string;
  serviceYears: number;
  bio: string;
  vision: string;
  portrait: string;
}

export interface JourneyMilestone { year: string; title: string; description: string; icon: string; }
export interface ImpactStat { key: string; label: string; value: number; suffix: string; icon: string; }
export interface DevelopmentWork {
  id: number; title: string; category: WorkCategory; area: AreaName; location: string; date: string;
  cost: number; status: ProjectStatus; beforeImage: string; afterImage: string; description: string;
}
export interface ComplaintStage { label: ComplaintStatus; date?: string; detail: string; }
export interface Complaint {
  id: string; name: string; mobile: string; area: string; category: string;
  description: string; status: ComplaintStatus; createdAt: string; stages: ComplaintStage[];
}
export interface ComplaintChartRow { category: string; resolved: number; pending: number; }
export interface Scheme {
  id: number; name: string; icon: string; category: string; summary: string;
  eligibility: string[]; documents: string[]; steps: string[];
}
export interface CivicEvent {
  id: number; title: string; date: string; time: string; area: AreaName; location: string; category: string; description: string;
}
export interface Notice { id: number; title: string; date: string; category: string; area: AreaName | 'All'; urgent: boolean; }
export interface GalleryImage { itemImageSrc: string; thumbnailImageSrc: string; alt: string; title: string; }
export interface FundSummary { sanctioned: number; utilised: number; available: number; utilisationPercent: number; }
export interface FundProject {
  id: number; name: string; category: WorkCategory; budget: number; spent: number;
  status: ProjectStatus; progress: number; area: AreaName; locality: string;
}
export interface FundChartRow { category: string; allocated: number; utilised: number; }
export interface Testimonial { id: number; name: string; area: string; rating: number; quote: string; avatar: string; }
export interface WardArea {
  id: string; name: AreaName; works: number; solved: number; investment: number; highlight: string;
  /** SVG polygon points inside the 300x255 map viewBox. */
  points: string;
  /** Label anchor (text-anchor: middle) inside the map viewBox. */
  labelX: number; labelY: number;
  localities: string[];
}
export interface ContactDetails {
  address: string; timings: string; phone: string; email: string; whatsapp: string; mapLabel: string;
}
export interface CivicData {
  representative: Representative;
  journey: JourneyMilestone[];
  impacts: ImpactStat[];
  works: DevelopmentWork[];
  complaints: Complaint[];
  complaintChart: ComplaintChartRow[];
  schemes: Scheme[];
  events: CivicEvent[];
  notices: Notice[];
  gallery: GalleryImage[];
  fundSummary: FundSummary;
  fundProjects: FundProject[];
  fundChart: FundChartRow[];
  testimonials: Testimonial[];
  wardAreas: WardArea[];
  contact: ContactDetails;
  ticker: string[];
}
