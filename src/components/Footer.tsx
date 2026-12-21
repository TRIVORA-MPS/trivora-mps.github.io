import { ArrowUpRight } from 'lucide-react';
import { ACTIVE_SOCIAL_LINKS, SITE_CONFIG } from '../config/site';
import { FOOTER_COMPANY_LINKS, FOOTER_SERVICE_LINKS } from '../data/navigation';
import type { LegalDocType } from '../data/legal';

interface FooterProps {
  onOpenLegal: (docType: LegalDocType) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const hasContactDetails =
    Boolean(SITE_CONFIG.contact.email) ||
    Boolean(SITE_CONFIG.contact.phone) ||
    Boolean(SITE_CONFIG.contact.location);

  return (
    <footer className="border-t border-[#1E1E1E] bg-[#080808] pt-16 pb-10">
      <div className="section-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#1E1E1E]">
          {/* Brand column */}
          <div className="lg:col-span-5 space-y-5">
            <a
              href="#home"
              className="inline-block font-display text-xl font-bold tracking-[0.28em] uppercase text-white"
            >
              {SITE_CONFIG.name}
            </a>
            <p className="font-display text-lg text-[#E4E4E7]">{SITE_CONFIG.primaryTagline}</p>
            <p className="text-sm text-[#71717A] max-w-sm leading-relaxed">
              {SITE_CONFIG.brandStatement}
            </p>
          </div>

          {/* Company navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#71717A] mb-5">
              Company
            </h3>
            <ul className="space-y-3">
              {FOOTER_COMPANY_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-sm text-[#A1A1AA] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#71717A] mb-5">
              Capabilities
            </h3>
            <ul className="space-y-3">
              {FOOTER_SERVICE_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-sm text-[#A1A1AA] hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Contact */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#71717A] mb-5">
                Connect
              </h3>
              <ul className="space-y-3">
                <li>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 text-sm text-[#A1A1AA] hover:text-white transition-colors"
                  >
                    <span>Project Inquiry</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </li>
                {ACTIVE_SOCIAL_LINKS.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 text-sm text-[#A1A1AA] hover:text-white transition-colors"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {hasContactDetails && (
              <div className="pt-2 space-y-2 text-sm text-[#A1A1AA]">
                {SITE_CONFIG.contact.email && (
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="block hover:text-white transition-colors"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                )}
                {SITE_CONFIG.contact.phone && (
                  <a
                    href={`tel:${SITE_CONFIG.contact.phone}`}
                    className="block hover:text-white transition-colors"
                  >
                    {SITE_CONFIG.contact.phone}
                  </a>
                )}
                {SITE_CONFIG.contact.location && (
                  <p className="text-[#71717A]">{SITE_CONFIG.contact.location}</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Bottom meta bar */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#71717A]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>
              &copy; {currentYear} {SITE_CONFIG.name}. All rights reserved.
            </span>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Terms of Service
            </button>
          </div>

          <p className="font-mono text-[11px] tracking-[0.06em] text-[#71717A]">
            {SITE_CONFIG.footerStatement}
          </p>
        </div>
      </div>
    </footer>
  );
}
