import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle, Phone } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { HorizontalLogo } from './BrandLogo';
import { AGENCY } from '../data/agency';
import { buildWhatsAppUrl } from '../utils/whatsapp';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navbarWhatsappUrl = buildWhatsAppUrl(
    'Hello MR Studio! I visited your website and would like to inquire about a one-page website for my business.'
  );

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-forest/10 bg-ivory/95 shadow-sm backdrop-blur-md'
          : 'border-b border-forest/5 bg-ivory/90 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" aria-label="MR Studio Home" className="shrink-0">
          <HorizontalLogo variant="light-bg" />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main Navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-forest text-white'
                    : 'text-charcoal hover:bg-forest/5 hover:text-forest'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={AGENCY.phoneHref}
            className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-forest transition-colors hover:bg-forest/5"
            title="Call Meet Rathod"
          >
            <Phone className="h-4 w-4 text-gold-600" />
            <span>{AGENCY.phoneDisplay}</span>
          </a>
          <a
            href={navbarWhatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-forest-700"
          >
            <MessageCircle className="h-4 w-4 text-gold" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-forest/15 bg-white text-forest transition-colors hover:bg-forest/5 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-forest/10 bg-white lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-forest text-white'
                        : 'text-charcoal hover:bg-ivory hover:text-forest'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="mt-3 grid grid-cols-1 gap-2.5 border-t border-forest/10 pt-4 sm:grid-cols-2">
                <a
                  href={AGENCY.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-forest/20 bg-ivory px-4 py-3 text-sm font-semibold text-forest"
                >
                  <Phone className="h-4 w-4 text-gold-600" />
                  <span>Call {AGENCY.phoneDisplay}</span>
                </a>
                <a
                  href={navbarWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-4 py-3 text-sm font-bold text-forest shadow-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Us</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
