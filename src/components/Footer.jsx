import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import {
  BRAND,
  CONTACT_CONTENT,
  NAV_LINKS,
  SERVICES,
  SOCIAL_LINKS,
} from '../data/content.js';
import roshaniLogo from '../assets/roshani-logo.png';

export function Footer({ onSelectService, onOpenAdmin }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-canvas/15 bg-ink text-canvas">
      <div className="container-site py-16 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="inline-flex items-center rounded-[4px] bg-canvas px-3 py-2"
              aria-label={BRAND.legalName}
            >
              <img
                src={roshaniLogo}
                alt={BRAND.legalName}
                className="h-10 w-auto object-contain"
              />
            </a>

            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-canvas/70">
              Delivering software solutions, CAD/BIM and product design consultancy, hardware compatibility services, and technical training from {BRAND.location}.
            </p>

            {/* Social / External links */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noreferrer noopener' : undefined}
                  className="inline-flex items-center gap-1.5 rounded-[4px] border border-canvas/20 px-3 py-1.5 text-[13px] font-medium text-canvas/80 transition-colors hover:border-cyan-brand hover:text-cyan-brand"
                >
                  <span>{link.label}</span>
                  {link.external && <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="mb-5 font-display text-meta font-bold uppercase tracking-[0.12em] text-canvas">
              Navigation
            </h3>
            <ul className="space-y-3 text-[15px]">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="text-canvas/70 transition-colors hover:text-cyan-brand"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#why-us"
                  className="text-canvas/70 transition-colors hover:text-cyan-brand"
                >
                  Why Choose Us
                </a>
              </li>
            </ul>
          </div>

          {/* Services links */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 font-display text-meta font-bold uppercase tracking-[0.12em] text-canvas">
              Services
            </h3>
            <ul className="space-y-3 text-[15px]">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="text-left text-canvas/70 transition-colors hover:text-cyan-brand"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div className="lg:col-span-3">
            <h3 className="mb-5 font-display text-meta font-bold uppercase tracking-[0.12em] text-canvas">
              Contact
            </h3>
            <ul className="space-y-4 text-[14px] text-canvas/70">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-brand" aria-hidden="true" />
                <span>{CONTACT_CONTENT.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-cyan-brand" aria-hidden="true" />
                <a
                  href={`mailto:${CONTACT_CONTENT.email}`}
                  className="transition-colors hover:text-cyan-brand"
                >
                  {CONTACT_CONTENT.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cyan-brand" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  {CONTACT_CONTENT.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="transition-colors hover:text-cyan-brand"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-canvas/15 pt-8 text-meta text-canvas/55 sm:flex-row sm:items-center">
          <p>
            © {BRAND.copyrightYear} {BRAND.legalName} All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            {onOpenAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="inline-flex items-center rounded-[4px] border border-canvas/20 px-4 py-2 text-[13px] font-medium text-canvas/75 transition-colors hover:border-cyan-brand hover:text-cyan-brand"
              >
                Admin
              </button>
            )}
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-[4px] border border-canvas/20 px-4 py-2 text-[13px] font-medium text-canvas/85 transition-colors hover:border-cyan-brand hover:bg-cyan-brand hover:text-ink"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
