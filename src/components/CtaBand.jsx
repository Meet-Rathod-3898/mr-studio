import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Phone, ArrowRight } from 'lucide-react';
import { AGENCY } from '../data/agency';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import Reveal from './Reveal';

export default function CtaBand({
  eyebrow = 'Start Your One-Page Website',
  heading = 'Ready to Bring Your Business Online in 7 Days?',
  description = 'Chat with Meet Rathod on WhatsApp or call directly to confirm your one-page website requirements.',
  whatsappText = 'Hello MR Studio! I am interested in your ₹5,999 one-page website package. Please share more details.',
}) {
  const whatsappUrl = buildWhatsAppUrl(whatsappText);

  return (
    <section className="bg-forest bg-grid-forest py-16 text-white sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="rounded-3xl border border-white/10 bg-forest-800/85 p-8 shadow-2xl sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-gold">
                {eyebrow}
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {heading}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-forest-100/85">
                {description}
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0 lg:flex-col xl:flex-row">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-bold text-forest shadow-gold transition-transform hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={AGENCY.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <Phone className="h-4 w-4 text-gold" />
                <span>Call {AGENCY.phoneDisplay}</span>
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-3.5 text-sm font-semibold text-gold transition-colors hover:text-gold-400"
              >
                <span>Inquiry Form</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
