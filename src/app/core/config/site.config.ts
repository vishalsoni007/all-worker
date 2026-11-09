export const SITE_CONFIG = {
  name: 'Rajesh “Bhau” Patil',
  shortName: 'Rajesh Bhau',
  ward: 'Ward 45',
  city: 'Mumbai',
  portrait: '/assets/images/rajesh-patil.svg',
  phone: '+91 22 2684 4500',
  whatsapp: '919820045045',
  email: 'seva@ward45mumbai.in',
  address: 'Jan Seva Kendra, Mahakali Caves Road, Andheri East, Mumbai – 400093',
  colors: { saffron: '#FF9933', navy: '#0B1F3A', green: '#138A4B' },
  social: {
    facebook: 'https://facebook.com/',
    instagram: 'https://instagram.com/',
    youtube: 'https://youtube.com/'
  },
  demoNotice: 'Yeh ek fictional demo website hai — sabhi naam aur aankde sample hain.'
} as const;

export const NAV_ITEMS = [
  { labelKey: 'nav.home', fragment: 'home', icon: 'pi pi-home' },
  { labelKey: 'nav.work', fragment: 'kaam', icon: 'pi pi-building' },
  { labelKey: 'nav.complaints', fragment: 'complaints', icon: 'pi pi-file-edit' },
  { labelKey: 'nav.schemes', fragment: 'yojana', icon: 'pi pi-id-card' },
  { labelKey: 'nav.events', fragment: 'events', icon: 'pi pi-calendar' },
  { labelKey: 'nav.funds', fragment: 'funds', icon: 'pi pi-chart-pie' },
  { labelKey: 'nav.contact', fragment: 'sampark', icon: 'pi pi-phone' }
] as const;
