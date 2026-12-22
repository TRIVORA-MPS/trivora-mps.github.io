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
    photoUrl: '/images/founder-shri-nithish-20261222.webp',
    photoAlt: 'Portrait of Shri Nithish, Co-Founder of TRIVORA',
    bio: 'Co-founder of TRIVORA whose public work includes e-commerce experiences and a React-based movie discovery app.',
    interests: [],
    linkedinUrl: 'https://www.linkedin.com/in/shri-nithish-9b3754406',
    githubUrl: 'https://github.com/ShriNithish-art',
    portfolioUrl: '',
  },
  {
    id: 'pavinesh',
    index: '02',
    name: 'Pavinesh',
    initials: 'P',
    role: 'Co-Founder',
    company: 'TRIVORA',
    photoUrl: '/images/founder-pavinesh.webp',
    photoAlt: 'Portrait of Pavinesh, Co-Founder of TRIVORA',
    bio: 'A Computer Engineering student exploring software development, AI, and cybersecurity.',
    interests: [],
    linkedinUrl: 'https://www.linkedin.com/in/pavineshdp/',
    githubUrl: 'https://github.com/Pavinesh24',
    portfolioUrl: 'https://pavinesh-portfolio.vercel.app/',
  },
  {
    id: 'murasoli',
    index: '03',
    name: 'Murasoli',
    initials: 'M',
    role: 'Co-Founder',
    company: 'TRIVORA',
    photoUrl: '/images/founder-murasoli.webp',
    photoAlt: 'Portrait of Murasoli, Co-Founder of TRIVORA',
    bio: 'An IT undergraduate, full-stack developer, and AI enthusiast whose projects span software engineering and web applications.',
    interests: [],
    linkedinUrl: 'https://linkedin.com/in/murasoli-balaji',
    githubUrl: 'https://github.com/MurasoliB',
    portfolioUrl: 'https://murasolib.github.io/',
  },
];
