export type WorkCategory = 'Road' | 'Paani' | 'Light' | 'Safai' | 'Garden' | 'School' | 'Health';
export type ProjectStatus = 'Completed' | 'In Progress' | 'Planned';
export type ComplaintStatus = 'Received' | 'In Progress' | 'Resolved';
/** Top-level areas covered by the ward team. Localities belong to one of these. */
export type AreaName = string;

export interface JourneyMilestone { year: string; title: string; description: string; icon: string; }
export interface ImpactStat { key: string; value: number; suffix: string; icon: string; }
export interface ComplaintStage { label: ComplaintStatus; date?: string; detail: string; }
export interface Complaint {
  id: string; name: string; mobile: string; area: string; category: string;
  description: string; status: ComplaintStatus; createdAt: string; stages: ComplaintStage[];
}
export interface ComplaintChartRow { category: string; resolved: number; pending: number; }
export interface Scheme {
  id: number; name: string; icon: string; category: string; summary: string;
  eligibility: string[]; documents: string[]; steps: string[];
  sourceUrl: string;
}
export interface CivicEvent {
  id: number | string; title: string; date: string; time?: string; area: AreaName; location?: string;
  category: string; description: string; sourceUrl?: string;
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
  id: string; name: AreaName; highlight: string;
  /** Illustrative points in the 300 x 255 viewBox. */
  points: string;
  /** Label anchor (text-anchor: middle) inside the map viewBox. */
  labelX: number; labelY: number;
  localities: string[];
}
export interface CivicData {
  complaints: Complaint[];
  complaintChart: ComplaintChartRow[];
  schemes: Scheme[];
  events: CivicEvent[];
  notices: Notice[];
  gallery: GalleryImage[];
  fundSummary: FundSummary | null;
  fundProjects: FundProject[];
  fundChart: FundChartRow[];
  testimonials: Testimonial[];
}
