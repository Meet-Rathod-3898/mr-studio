import React from 'react';
import { Phone, MessageCircle, Mail, MapPin, ArrowUpRight, User } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';
import InquiryForm from '../components/InquiryForm';
import { AGENCY } from '../data/agency';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function ContactPage() {
  const contactWhatsappUrl = buildWhatsAppUrl(
    'Hello MR Studio! I am reaching out from your Contact page to inquire about a one-page website.'
  );

  return (
    <>
      <PageMeta
        title="Contact | MR Studio — Bhavnagar, Gujarat"
        description="Contact Meet Rathod at MR Studio in Bhavnagar, Gujarat. Chat on WhatsApp (8758068393), call 9998528511, or email mrstudio.officialcontact@gmail.com."
      />

      {/* Page Hero */}
      <section className="bg-forest bg-grid-forest py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-gold">
                Contact MR Studio
              </span>
              <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Let’s Discuss Your One-Page Website
              </h1>
              <p className="mt-4 text-base leading-relaxed text-forest-100/85 sm:text-lg">
                Reach out directly via WhatsApp, phone call, or email, or submit your project
                details using the inquiry form below.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Separate Contact Cards: WhatsApp Us, Call Now, Email Us */}
      <section className="border-b border-forest/10 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* WhatsApp Us */}
            <Reveal delay={0.02}>
              <a
                href={contactWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between rounded-2xl border border-forest/15 bg-forest p-6 text-white shadow-card transition-transform hover:-translate-y-1"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold text-forest">
                    <MessageCircle className="h-6 w-6" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div className="mt-6">
                  <p className="font-mono text-xs uppercase tracking-wider text-gold">
                    WhatsApp Us
                  </p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-white">
                    {AGENCY.whatsappDisplay}
                  </p>
                  <p className="mt-1 text-xs text-forest-100/80">
                    Chat directly on WhatsApp (wa.me/{AGENCY.whatsappNumber})
                  </p>
                </div>
              </a>
            </Reveal>

            {/* Call Now */}
            <Reveal delay={0.06}>
              <a
                href={AGENCY.phoneHref}
                className="group flex h-full flex-col justify-between rounded-2xl border border-forest/15 bg-ivory p-6 text-forest shadow-card transition-transform hover:-translate-y-1"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest text-gold">
                    <Phone className="h-6 w-6" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-forest transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div className="mt-6">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-gold-600">
                    Call Now
                  </p>
                  <p className="mt-1 font-display text-2xl font-extrabold text-forest">
                    {AGENCY.phoneDisplay}
                  </p>
                  <p className="mt-1 text-xs text-charcoal-muted">
                    Direct calling number ({AGENCY.phoneFormatted})
                  </p>
                </div>
              </a>
            </Reveal>

            {/* Email Us */}
            <Reveal delay={0.1}>
              <a
                href={AGENCY.emailHref}
                className="group flex h-full flex-col justify-between rounded-2xl border border-forest/15 bg-ivory p-6 text-forest shadow-card transition-transform hover:-translate-y-1"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-forest text-gold">
                    <Mail className="h-6 w-6" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-forest transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div className="mt-6">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-gold-600">
                    Email Us
                  </p>
                  <p className="mt-1 break-all font-display text-lg font-extrabold text-forest">
                    {AGENCY.email}
                  </p>
                  <p className="mt-1 text-xs text-charcoal-muted">
                    Click to open your email application
                  </p>
                </div>
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Business Details Sidebar */}
            <Reveal className="space-y-6 lg:col-span-4">
              <div className="rounded-2xl border border-forest/10 bg-white p-7 shadow-card">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
                  Business Information
                </span>
                <h2 className="mt-2 font-display text-2xl font-extrabold text-forest">
                  {AGENCY.legalName}
                </h2>
                <p className="mt-1 text-sm font-medium text-charcoal-muted">
                  {AGENCY.category}
                </p>

                <ul className="mt-6 space-y-4 border-t border-forest/10 pt-6 text-sm">
                  <li className="flex items-start gap-3">
                    <User className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-subtle">
                        Founder
                      </p>
                      <p className="font-bold text-forest">{AGENCY.founder}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-subtle">
                        Location
                      </p>
                      <p className="font-bold text-forest">{AGENCY.location}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-subtle">
                        WhatsApp
                      </p>
                      <a
                        href={contactWhatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-forest hover:text-gold-600"
                      >
                        {AGENCY.whatsappDisplay}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-subtle">
                        Phone
                      </p>
                      <a
                        href={AGENCY.phoneHref}
                        className="font-bold text-forest hover:text-gold-600"
                      >
                        {AGENCY.phoneDisplay}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-charcoal-subtle">
                        Email
                      </p>
                      <a
                        href={AGENCY.emailHref}
                        className="break-all font-bold text-forest hover:text-gold-600"
                      >
                        {AGENCY.email}
                      </a>
                    </div>
                  </li>
                </ul>
              </div>
            </Reveal>

            {/* Inquiry Form */}
            <Reveal delay={0.08} className="lg:col-span-8">
              <InquiryForm />
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
