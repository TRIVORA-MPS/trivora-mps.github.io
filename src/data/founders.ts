/**
 * Founding team configuration.
 * All three co-founders receive equal visual prominence and presentation.
 * Add official portrait URLs, short biographies, LinkedIn, and GitHub links as desired.
 * Leave optional fields empty to keep minimalist placeholders and hide unconfigured links.
 */

export interface Founder {
  id: string;
  index: string;
  name: string;
  initials: string;
  role: string;
  company: string;
  photoUrl?: string;
  photoAlt?: string;
  bio?: string;
  linkedinUrl?: string;
  githubUrl?: string;
}

export const FOUNDERS: Founder[] = [
  {
    id: 'shri-nithish',
    index: '01',
    name: 'Shri Nithish',
    initials: 'SN',
    role: 'Co-Founder',
    company: 'TRIVORA',
    photoUrl: '',
    photoAlt: 'Portrait of Shri Nithish, Co-Founder of TRIVORA',
    bio: '',
    linkedinUrl: '',
    githubUrl: '',
  },
  {
    id: 'pavinesh',
    index: '02',
    name: 'Pavinesh',
    initials: 'P',
    role: 'Co-Founder',
    company: 'TRIVORA',
    photoUrl: '',
    photoAlt: 'Portrait of Pavinesh, Co-Founder of TRIVORA',
    bio: '',
    linkedinUrl: '',
    githubUrl: '',
  },
  {
    id: 'murasoli',
    index: '03',
    name: 'Murasoli',
    initials: 'M',
    role: 'Co-Founder',
    company: 'TRIVORA',
    photoUrl: '',
    photoAlt: 'Portrait of Murasoli, Co-Founder of TRIVORA',
    bio: '',
    linkedinUrl: '',
    githubUrl: '',
  },
];
