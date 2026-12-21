export interface SocialLink {
  id: string;
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  name: 'TRIVORA',
  domain: 'trivora.company',
  hostingUrl: 'https://trivora-mps.github.io/',
  githubRepoUrl: 'https://github.com/TRIVORA-MPS/trivora-mps.github.io',
  primaryTagline: 'Your Vision. Our Engineering.',
  secondaryTagline: 'Innovation Begins Here.',
  foundersTagline: 'Three Minds. One Vision.',
  brandStatement: 'We transform your requirements into thoughtfully designed, precisely engineered digital products.',
  heroLabel: 'INDEPENDENT TECHNOLOGY & DEVELOPMENT STUDIO',
  footerStatement: 'Designed with purpose. Engineered with ambition.',

  /**
   * Optional direct contact details.
   * Keep empty until official company channels are ready — empty fields remain hidden.
   */
  contact: {
    email: '',
    phone: '',
    location: '',
  },

  /**
   * Official social profiles (only entries with a non-empty URL are rendered).
   */
  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      href: 'https://github.com/TRIVORA-MPS',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      href: '',
    },
    {
      id: 'x',
      label: 'X',
      href: '',
    },
    {
      id: 'instagram',
      label: 'Instagram',
      href: '',
    },
  ] satisfies SocialLink[],

  /**
   * Supabase external backend configuration (public anon key only — NEVER put service_role keys here!).
   * Set via Vite environment variables:
   * - VITE_SUPABASE_URL
   * - VITE_SUPABASE_ANON_KEY
   * - VITE_INQUIRY_FUNCTION_NAME (defaults to 'submit-inquiry')
   * - VITE_ENABLE_ATTACHMENTS ('true' once private bucket 'inquiry-attachments' is configured)
   */
  supabase: {
    url: (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.trim() ?? '',
    anonKey: (import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined)?.trim() ?? '',
    inquiryFunctionName:
      (import.meta.env.VITE_INQUIRY_FUNCTION_NAME as string | undefined)?.trim() || 'submit-inquiry',
    enableAttachments: import.meta.env.VITE_ENABLE_ATTACHMENTS === 'true',
  },
} as const;

export const ACTIVE_SOCIAL_LINKS = SITE_CONFIG.socialLinks.filter(
  (link) => link.href.trim().length > 0
);
