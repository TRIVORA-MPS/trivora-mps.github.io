export interface NavRoute {
  id: string;
  label: string;
  to: string;
}

export const PRIMARY_NAV_ROUTES: NavRoute[] = [
  { id: 'home', label: 'Home', to: '/' },
  { id: 'about', label: 'About', to: '/about' },
  { id: 'services', label: 'Services', to: '/services' },
  { id: 'process', label: 'Process', to: '/process' },
  { id: 'projects', label: 'Projects', to: '/projects' },
  { id: 'founders', label: 'Founders', to: '/founders' },
  { id: 'contact', label: 'Contact', to: '/contact' },
];

export const FOOTER_COMPANY_ROUTES: NavRoute[] = [
  { id: 'about', label: 'About TRIVORA', to: '/about' },
  { id: 'process', label: 'Our Process', to: '/process' },
  { id: 'projects', label: 'Selected Work', to: '/projects' },
  { id: 'founders', label: 'Founders', to: '/founders' },
  { id: 'contact', label: 'Contact', to: '/contact' },
];

export const FOOTER_LEGAL_ROUTES: NavRoute[] = [
  { id: 'privacy', label: 'Privacy Policy', to: '/privacy' },
  { id: 'terms', label: 'Terms of Service', to: '/terms' },
];
