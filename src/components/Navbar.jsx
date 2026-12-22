import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Settings, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/content.js';
import roshaniLogo from '../assets/roshani-logo.png';

export function Navbar({ activeSection, onOpenAdmin }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const handleLinkClick = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled || menuOpen
          ? 'border-b border-ink/15 bg-canvas/95 backdrop-blur-md'
          : 'border-b border-transparent bg-canvas/85 backdrop-blur-sm'
      }`}
    >
      <nav className="container-site flex h-20 items-center justify-between gap-4" aria-label="Main navigation">
        {/* Brand */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="group inline-flex shrink-0 items-center rounded-[4px] py-1"
          aria-label={BRAND.legalName}
        >
          <img
            src={roshaniLogo}
            alt={BRAND.legalName}
            className="h-10 w-auto object-contain sm:h-11"
          />
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-[4px] px-4 py-2 text-[15px] font-medium transition-colors duration-200 ${
                  isActive ? 'text-ink' : 'text-ink/65 hover:text-ink'
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-4 bottom-0.5 h-[2px] bg-cyan-brand transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>

        {/* Desktop CTA + Admin + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-1.5 rounded-[4px] bg-ink px-5 py-2.5 text-[14px] font-bold text-canvas transition-all duration-200 hover:bg-cyan-brand hover:text-ink lg:inline-flex"
          >
            <span>Get in Touch</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          {onOpenAdmin && (
            <button
              type="button"
              onClick={onOpenAdmin}
              className="hidden items-center gap-1.5 rounded-[4px] border border-ink/20 px-4 py-2.5 text-[13px] font-bold text-ink/60 transition-all duration-200 hover:border-ink hover:bg-ink hover:text-canvas lg:inline-flex"
              aria-label="Open admin panel"
            >
              <Settings className="h-4 w-4" />
              <span>Admin</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-ink/15 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-ink/10 bg-canvas transition-all duration-300 lg:hidden ${
          menuOpen ? 'max-h-[calc(100vh-80px)] opacity-100' : 'pointer-events-none max-h-0 border-t-0 opacity-0'
        }`}
      >
        <div className="container-site flex flex-col gap-1 py-6">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                onClick={handleLinkClick}
                aria-current={isActive ? 'page' : undefined}
                className={`flex items-center justify-between rounded-[4px] px-4 py-3.5 text-[16px] font-medium transition-colors ${
                  isActive
                    ? 'bg-ink text-canvas'
                    : 'text-ink/80 hover:bg-ink/[0.04] hover:text-ink'
                }`}
              >
                <span>{link.label}</span>
                {isActive && <span className="h-2 w-2 bg-cyan-brand" aria-hidden="true" />}
              </a>
            );
          })}

          <a
            href="#contact"
            onClick={handleLinkClick}
            className="btn-primary mt-4 w-full py-3.5"
          >
            <span>Get in Touch</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>

          {onOpenAdmin && (
            <button
              type="button"
              onClick={() => { handleLinkClick(); onOpenAdmin(); }}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-[4px] border border-ink/20 px-4 py-3.5 text-[15px] font-bold text-ink/70 transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
            >
              <Settings className="h-4 w-4" />
              <span>Admin Panel</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
