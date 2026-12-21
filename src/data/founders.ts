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
  interests?: string[];
  linkedinUrl?: string;
  githubUrl?: string;
  portfolioUrl?: string;
}

/**
 * Founding team data.
 * All three co-founders receive identical visual weight, typography and presentation.
 * Update biographies, interests and verified links here.
 */
export const FOUNDERS: Founder[] = [
  {
    id: 'shri-nithish',
    index: '01',
    name: 'Shri Nithish',
    initials: 'SN',
    role: 'Co-Founder',
    company: 'TRIVORA',
    photoUrl: '/images/founder-shri-nithish.jpg',
    photoAlt: 'Portrait of Shri Nithish, Co-Founder of TRIVORA',
    bio: '',
    interests: [],
    linkedinUrl: '',
    githubUrl: '',
    portfolioUrl: '',
  },
  {
    id: 'pavinesh',
    index: '02',
    name: 'Pavinesh',
    initials: 'P',
    role: 'Co-Founder',
    company: 'TRIVORA',
    photoUrl: '/images/founder-pavinesh.jpg',
    photoAlt: 'Portrait of Pavinesh, Co-Founder of TRIVORA',
    bio: '',
    interests: [],
    linkedinUrl: '',
    githubUrl: '',
    portfolioUrl: '',
  },
  {
    id: 'murasoli',
    index: '03',
    name: 'Murasoli',
    initials: 'M',
    role: 'Co-Founder',
    company: 'TRIVORA',
    photoUrl: '/images/founder-murasoli.jpg',
    photoAlt: 'Portrait of Murasoli, Co-Founder of TRIVORA',
    bio: '',
    interests: [],
    linkedinUrl: '',
    githubUrl: '',
    portfolioUrl: '',
  },
];
