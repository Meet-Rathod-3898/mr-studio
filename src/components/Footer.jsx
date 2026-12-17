import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, MessageCircle, Mail, ArrowUpRight } from 'lucide-react';
import { HorizontalLogo } from './BrandLogo';
import { AGENCY } from '../data/agency';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function Footer() {
  const year = new Date().getFullYear();
  const footerWhatsappUrl = buildWhatsAppUrl(
    'Hello MR Studio! I am reaching out from your website footer to discuss a one-page website.'
  );

  return (
    <footer className="bg-forest text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="MR Studio Home">
              <HorizontalLogo variant="dark-bg" />
            </Link>
            <p className="mt-4 text-base font-semibold text-gold">
              "{AGENCY.tagline}"
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-forest-100/80">
              Founded by {AGENCY.founder} in {AGENCY.location}. Specializing exclusively in
              affordable, responsive, and professional one-page website design &amp; development
              for growing businesses.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={footerWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gold px-4 py-2.5 text-sm font-bold text-forest transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Us</span>
              </a>
              <a
                href={AGENCY.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-gold" />
                <span>Call Now</span>
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-gold">
              Agency Pages
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'Services', to: '/services' },
                { label: 'Portfolio', to: '/portfolio' },
                { label: 'Pricing', to: '/pricing' },
                { label: 'About Us', to: '/about' },
                { label: 'Contact', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-forest-100/85 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Focus Column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-gold">
              Client Service
            </h3>
            <p className="mt-4 text-sm font-semibold text-white">
              One-Page Website Design &amp; Development
            </p>
            <p className="mt-2 text-xs leading-relaxed text-forest-100/75">
              Built for small businesses, local shops, coaching institutes, clinics, restaurants,
              freelancers, personal brands, and local service providers.
            </p>
            <div className="mt-4 rounded-xl border border-white/10 bg-forest-800/70 p-3.5 text-xs">
              <p className="font-semibold text-gold">Standard Package: ₹5,999</p>
              <p className="mt-0.5 text-forest-100/75">7-day delivery after content &amp; advance</p>
            </div>
          </div>

          {/* Direct Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-gold">
              Direct Contact
            </h3>
            <ul className="mt-4 space-y-4 text-sm text-forest-100/85">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <div>
                  <p className="font-semibold text-white">{AGENCY.location}</p>
                  <p className="text-xs text-forest-100/70">Founder: {AGENCY.founder}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <div>
                  <a
                    href={footerWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-white hover:text-gold"
                  >
                    <span>WhatsApp: {AGENCY.whatsappDisplay}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <p className="text-xs text-forest-100/70">wa.me/{AGENCY.whatsappNumber}</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <div>
                  <a
                    href={AGENCY.phoneHref}
                    className="font-semibold text-white hover:text-gold"
                  >
                    Call: {AGENCY.phoneDisplay}
                  </a>
                  <p className="text-xs text-forest-100/70">Direct phone inquiries</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <div className="min-w-0">
                  <a
                    href={AGENCY.emailHref}
                    className="break-all font-semibold text-white hover:text-gold"
                  >
                    {AGENCY.email}
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-forest-100/70 sm:flex-row sm:items-center">
          <p>
            © {year} {AGENCY.legalName}. Founded by {AGENCY.founder}. All rights reserved.
          </p>
          <p>{AGENCY.location} • {AGENCY.category}</p>
        </div>
      </div>
    </footer>
  );
}
