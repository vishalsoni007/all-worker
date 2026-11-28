// BMC emergency contact directory.
export const HELPLINES = [
  { labelKey: 'helpline.police', number: '112', icon: 'pi pi-shield' },
  { labelKey: 'helpline.fire', number: '101', icon: 'pi pi-bolt' },
  { labelKey: 'helpline.ambulance', number: '108', icon: 'pi pi-heart' },
  { labelKey: 'helpline.bmc', number: '1916', icon: 'pi pi-building' }
] as const;

export const NAV_ITEMS = [
  { labelKey: 'nav.home', fragment: 'home', icon: 'pi pi-home' },
  { labelKey: 'nav.work', fragment: 'kaam', icon: 'pi pi-building' },
  { labelKey: 'nav.complaints', fragment: 'complaints', icon: 'pi pi-file-edit' },
  { labelKey: 'nav.schemes', fragment: 'yojana', icon: 'pi pi-id-card' },
  { labelKey: 'nav.events', fragment: 'events', icon: 'pi pi-calendar' },
  { labelKey: 'nav.funds', fragment: 'funds', icon: 'pi pi-chart-pie' },
  { labelKey: 'nav.contact', fragment: 'sampark', icon: 'pi pi-phone' }
] as const;
