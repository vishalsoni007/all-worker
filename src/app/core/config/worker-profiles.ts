import { WorkerProfile } from '../models/worker-profile.models';

const civicDiary =
  'https://portal.mcgm.gov.in/irj/go/km/docs/documents/HomePage%20Data/BMC%20Diary/BMC_English%20Diary_2026.pdf';
const electionReport =
  'https://www.moneycontrol.com/news/india/bmc-election-results-first-winners-out-as-bjp-shiv-sena-jump-ahead-in-early-trends-see-who-s-winning-where-13775408.html/amp';
const publicProfile = 'https://lnk.bio/NeilSomaiya';
const linkedIn = 'https://in.linkedin.com/in/neil-somaiya-022548a0';

export const PROFILE_FALLBACK_IMAGE = '/assets/images/profile-placeholder.svg';

export const WORKER_PROFILES: Readonly<Record<string, WorkerProfile>> = {
  'neil-somaiya': {
    id: 'neil-somaiya',
    name: 'Dr. Neil Somaiya',
    shortName: 'Dr. Neil Somaiya',
    location: 'Mulund, Mumbai, Maharashtra',
    ward: { number: 107, division: 'T Ward', locality: 'Mulund West' },
    party: 'Bharatiya Janata Party (BJP)',
    bio: 'Dr. Neil Somaiya represents Ward 107 in the Brihanmumbai Municipal Corporation. He was elected from Mulund West in January 2026 as a Bharatiya Janata Party candidate. He previously served as a councillor for Ward 108.',
    social: [
      { platform: 'Instagram', username: '@neilsomaiya', url: 'https://www.instagram.com/neilsomaiya/', evidenceUrl: publicProfile },
      { platform: 'X', username: '@NeilSomaiya', url: 'https://x.com/NeilSomaiya', evidenceUrl: 'https://w.twstalker.com/NeilSomaiya' },
      { platform: 'LinkedIn', username: 'neil-somaiya-022548a0', url: linkedIn, evidenceUrl: linkedIn }
    ],
    workingAreas: [
      {
        id: 'mulund-west',
        name: 'Mulund West',
        highlight: 'Ward 107 · T Ward · Brihanmumbai Municipal Corporation',
        points: '35,68 265,68 265,187 35,187',
        labelX: 150,
        labelY: 132,
        localities: []
      }
    ],
    activities: [
      {
        id: 'mulund-dialysis-centre-opening',
        title: 'Dialysis centre opening at M. T. Agarwal Hospital',
        description: 'Dr. Somaiya attended the opening of the BMC dialysis centre at Shrimati Mansadevi Tulsiram Agarwal General Hospital. Maharashtra minister Ashish Shelar inaugurated the facility.',
        kind: 'Public event',
        category: 'Health',
        status: 'Completed',
        date: '2026-11-01',
        location: 'M. T. Agarwal General Hospital, Mulund, Mumbai',
        sources: [
          { label: 'Free Press Journal event report', url: 'https://www.freepressjournal.in/mumbai/bmc-opens-10-bed-dialysis-centre-at-mulund-hospital-facility-to-serve-up-to-50-patients-daily' },
          { label: 'Loksatta coverage', url: 'https://www.loksatta.com/mumbai/mulund-mt-agarwal-hospital-dialysis-center-mumbai-print-news-amy-95-6226742/' }
        ]
      },
      {
        id: 'birth-registration-audit-motion',
        title: 'Motion for periodic audits of birth registration',
        description: 'Dr. Somaiya moved a notice of motion in the BMC general body seeking periodic audits of birth registration and certificate issuance. The available reporting documents the motion.',
        kind: 'Council motion',
        category: 'Civic administration',
        status: 'Proposed',
        date: '2026-07-20',
        location: 'BMC general body, Mumbai',
        sources: [
          { label: 'Free Press Journal meeting report', url: 'https://www.freepressjournal.in/amp/mumbai/mumbai-bmc-crackdown-on-bogus-birth-certificates-delays-genuine-corrections-corporators-seek-ward-level-powers' },
          { label: 'Indian Express report on the proposal', url: 'https://indianexpress.com/article/mumbai/fake-birth-certificate-bmc-real-time-audit-birth-records-10623797/' }
        ]
      }
    ],
    journey: [
      { year: '2017', title: 'Elected to Ward 108', description: 'Served as a BMC councillor in the previous ward term.', icon: 'pi pi-building-columns' },
      { year: '2026', title: 'Elected to Ward 107', description: 'Returned to the BMC as councillor for Mulund West.', icon: 'pi pi-map-marker' }
    ],
    election: {
      year: 2026,
      indicators: [
        { key: 'votes', value: 21229, suffix: '', icon: 'pi pi-check-square' },
        { key: 'margin', value: 15005, suffix: '', icon: 'pi pi-chart-bar' }
      ]
    },
    sources: [
      { label: 'BMC Civic Diary 2026', url: civicDiary },
      { label: 'BMC previous-term councillor directory', url: 'https://portal.mcgm.gov.in/irj/go/km/docs/documents/MCGM%20Department%20List/Municiple%20Secretory/Deliberative%20Wing/Councillors%20list.pdf' },
      { label: '2026 Ward 107 election results', url: electionReport },
      { label: 'Dr. Somaiya’s public profile and office listing', url: publicProfile }
    ],
    contact: {
      officeName: 'Seva Samvad Office',
      address: 'Shop 7, Mooldeep Society, Sewaram Lalwani Road, Mulund West, Mumbai 400080',
      directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Seva+Samvad+Office+Mooldeep+Society+Sewaram+Lalwani+Road+Mulund+West',
      email: 'councillor107@mcgm.gov.in',
      civicPortalUrl: 'https://portal.mcgm.gov.in/irj/portal/anonymous/qlChecklistGSp?guest_user=english',
      civicWhatsAppUrl: 'https://wa.me/919892993368'
    },
    civicDataPath: '/assets/data/civic-data.json'
  }
};

export const ACTIVE_PROFILE = WORKER_PROFILES['neil-somaiya'];
export const WARD_LABEL = `Ward ${ACTIVE_PROFILE.ward.number}`;
