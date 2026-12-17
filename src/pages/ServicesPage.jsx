import React from 'react';
import { Link } from 'react-router-dom';
import { Check, MessageCircle, ArrowRight, Layers, Users } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';
import CtaBand from '../components/CtaBand';
import {
  PRIMARY_SERVICE,
  ONE_PAGE_FEATURES,
  TARGET_CUSTOMERS,
} from '../data/services';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function ServicesPage() {
  const serviceOverviewWhatsapp = buildWhatsAppUrl(
    'Hello MR Studio! I reviewed your One-Page Website Design & Development service and would like to discuss my website.'
  );

  return (
    <>
      <PageMeta
        title="Services | MR Studio — One-Page Website Design & Development"
        description="MR Studio specializes exclusively in Professional One-Page Website Design & Development for small businesses, local shops, coaching institutes, clinics, restaurants, and service providers."
      />

      {/* Page Hero */}
      <section className="bg-forest bg-grid-forest py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-gold">
                Our Exclusive Client Service
              </span>
              <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                {PRIMARY_SERVICE.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-forest-100/85 sm:text-lg">
                {PRIMARY_SERVICE.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={serviceOverviewWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-bold text-forest shadow-gold transition-transform hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Inquire on WhatsApp</span>
                </a>
                <Link
                  to="/pricing"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <span>View ₹5,999 Package</span>
                  <ArrowRight className="h-4 w-4 text-gold" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Single Scrolling Webpage Explanation */}
      <section className="border-b border-forest/10 bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col gap-5 rounded-2xl border border-gold/40 bg-gold-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forest text-gold">
                  <Layers className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-xl font-bold text-forest">
                    All Sections Organized in One Smooth Scrolling Webpage
                  </h2>
                  <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-charcoal-muted">
                    {PRIMARY_SERVICE.note}
                  </p>
                </div>
              </div>
              <a
                href={serviceOverviewWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-forest px-5 py-3 text-sm font-semibold text-white hover:bg-forest-700"
              >
                <MessageCircle className="h-4 w-4 text-gold" />
                <span>Discuss Your Page</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Included Sections & Features */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                What’s Included Inside Your One-Page Website
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-forest sm:text-4xl">
                Every Essential Section &amp; Integration
              </h2>
              <p className="mt-2 text-base text-charcoal-muted">
                All of the following sections and capabilities are brought together cleanly on one
                scrolling page.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {ONE_PAGE_FEATURES.map((feature, idx) => (
              <Reveal key={feature.id} delay={idx * 0.03}>
                <div className="flex h-full flex-col rounded-2xl border border-forest/10 bg-white p-6 shadow-card">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-forest text-gold">
                      <Check className="h-4 w-4" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-forest">
                      {feature.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                    {feature.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Target Customers */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                  Who We Build For
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-forest sm:text-4xl">
                  Built for Businesses &amp; Professionals Ready to Grow
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 text-sm font-medium text-charcoal-muted">
                <Users className="h-4 w-4 text-gold-600" />
                <span>One-page websites tailored to your industry</span>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TARGET_CUSTOMERS.map((customer, idx) => {
              const industryWhatsapp = buildWhatsAppUrl(
                `Hello MR Studio! I run a ${customer.name.replace(/s$/, '')} and I am interested in a ₹5,999 one-page website.`
              );
              return (
                <Reveal key={customer.name} delay={idx * 0.04}>
                  <div className="flex h-full flex-col justify-between rounded-2xl border border-forest/10 bg-ivory/70 p-6">
                    <div>
                      <h3 className="font-display text-lg font-bold text-forest">
                        {customer.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                        {customer.detail}
                      </p>
                    </div>
                    <a
                      href={industryWhatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-forest hover:text-gold-600"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-gold-600" />
                      <span>Inquire on WhatsApp</span>
                    </a>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="One-Page Website Package"
        heading="Everything Above Included in Our ₹5,999 Package."
        description="Get a custom, responsive one-page website delivered within 7 days after receiving your content and advance payment."
      />
    </>
  );
}
