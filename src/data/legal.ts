export type LegalDocType = 'privacy' | 'terms';

export interface LegalSection {
  heading: string;
  body: string;
}

export interface LegalDocument {
  title: string;
  subtitle: string;
  sections: LegalSection[];
}

export const LEGAL_DOCUMENTS: Record<LegalDocType, LegalDocument> = {
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Clear, minimal information about how this website handles data.',
    sections: [
      {
        heading: 'Static Website Architecture',
        body: 'This website is hosted as a static frontend application. It does not operate advertising trackers, third-party behavioral profiling pixels or automated user accounts.',
      },
      {
        heading: 'Project Inquiry Information',
        body: 'When a live submission endpoint is configured and you choose to submit the project inquiry form, the details you enter (such as name, email address, optional company or phone details and project requirements) are transmitted directly to the configured submission service solely to review and respond to your inquiry. When live submission is not configured, your form data stays strictly inside your browser session and is never transmitted.',
      },
      {
        heading: 'Browser Storage',
        body: 'We use temporary session storage solely to avoid replaying the brief opening brand introduction repeatedly during the same browsing visit. You may clear browser storage at any time.',
      },
      {
        heading: 'External Services',
        body: 'Typography assets may be loaded from Google Fonts, and outbound links such as GitHub follow the respective external platform’s privacy practices.',
      },
      {
        heading: 'Updates & Inquiries',
        body: 'This policy may be updated as TRIVORA introduces official contact channels, analytics or backend services. Official contact information will be published on this website once enabled.',
      },
    ],
  },
  terms: {
    title: 'Terms of Service',
    subtitle: 'General terms governing the use of the TRIVORA website.',
    sections: [
      {
        heading: 'Informational Purpose',
        body: 'Content on this website is provided to introduce TRIVORA’s capabilities, approach and founding team. Descriptions of services, concept explorations and development stages do not constitute a binding offer, guarantee or service contract.',
      },
      {
        heading: 'Concept Explorations',
        body: 'Items explicitly labeled as "Concept Exploration" represent architectural, interface or engineering studies created to illustrate TRIVORA’s approach. They are not presented as delivered client engagements.',
      },
      {
        heading: 'Project Agreements',
        body: 'Any formal software development, design or consulting engagement requires a separate written scope defining deliverables, ownership, timelines, revisions and pricing.',
      },
      {
        heading: 'Intellectual Property',
        body: 'The TRIVORA name, original branding, copy and custom visual assets on this website remain the property of TRIVORA. Referenced technology names belong to their respective owners and are listed strictly to describe tools selected according to project requirements.',
      },
      {
        heading: 'Changes to These Terms',
        body: 'TRIVORA may revise these terms periodically to reflect updates to the website or company operations. Continued use of the site constitutes acceptance of the current version.',
      },
    ],
  },
};
