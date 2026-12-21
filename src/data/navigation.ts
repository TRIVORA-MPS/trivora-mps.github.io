export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'process', label: 'Our Process', href: '#process' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'founders', label: 'Founders', href: '#founders' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const FOOTER_COMPANY_LINKS: NavItem[] = [
  { id: 'about', label: 'About TRIVORA', href: '#about' },
  { id: 'process', label: 'Our Process', href: '#process' },
  { id: 'projects', label: 'Selected Work', href: '#projects' },
  { id: 'founders', label: 'Founders', href: '#founders' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
];

export const FOOTER_SERVICE_LINKS: NavItem[] = [
  { id: 'custom-software', label: 'Custom Software', href: '#services' },
  { id: 'websites', label: 'Websites & Web Apps', href: '#services' },
  { id: 'mobile', label: 'Mobile Applications', href: '#services' },
  { id: 'ai', label: 'AI & Automation', href: '#services' },
  { id: 'uiux', label: 'UI/UX Design', href: '#services' },
];
