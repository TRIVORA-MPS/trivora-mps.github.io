/**
 * Centralized site configuration for TRIVORA.
 * Update contact details, social URLs, custom domain status, and inquiry endpoint here.
 * Leave optional contact/social fields as empty strings until officially verified —
 * the UI automatically hides unconfigured entries instead of displaying placeholders or fake links.
 */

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
  brandStatement: 'We turn ambitious ideas into exceptional digital experiences.',
  heroLabel: 'INDEPENDENT TECHNOLOGY & DEVELOPMENT STUDIO',
  heroDescription:
    'We design and develop custom digital solutions that transform your requirements into powerful, scalable and meaningful products.',
  footerStatement: 'Designed with purpose. Engineered with ambition.',

  /**
   * Direct contact information (optional).
   * Keep empty until official company channels are ready.
   */
  contact: {
    email: '',
    phone: '',
    location: '',
  },

  /**
   * Social profiles. Add official URLs as they go live.
   * Only entries with a non-empty `href` are rendered in the footer.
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
   * External form submission endpoint (compatible with static GitHub Pages hosting).
   * Supported out of the box: Formspree (e.g. "https://formspree.io/f/yourFormId"),
   * Web3Forms ("https://api.web3forms.com/submit"), or any custom HTTPS endpoint accepting JSON POST.
   *
   * Also configurable via Vite environment variable: VITE_INQUIRY_ENDPOINT
   * When left empty, the inquiry form clearly indicates that live submission is not yet enabled
   * and lets visitors copy a structured summary of their project brief.
   */
  inquiry: {
    endpoint: (import.meta.env.VITE_INQUIRY_ENDPOINT as string | undefined)?.trim() ?? '',
    web3FormsAccessKey: (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined)?.trim() ?? '',
  },
} as const;

export const ACTIVE_SOCIAL_LINKS = SITE_CONFIG.socialLinks.filter(
  (link) => link.href.trim().length > 0
);
