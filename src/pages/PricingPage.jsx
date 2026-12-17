import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Clock, AlertCircle, MessageCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';
import CtaBand from '../components/CtaBand';
import {
  ONE_PAGE_PACKAGE,
  DELIVERY_POLICY,
  PRICING_CONDITIONS,
} from '../data/pricing';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function PricingPage() {
  const packageWhatsappUrl = buildWhatsAppUrl(ONE_PAGE_PACKAGE.whatsappPrefill);

  return (
    <>
      <PageMeta
        title="Pricing | MR Studio — ₹5,999 One-Page Website Package"
        description="Transparent pricing at MR Studio: Professional One-Page Website for ₹5,999 with 7-day delivery. Clear scope, delivery policy, and separate cost disclosures."
      />

      {/* Page Hero */}
      <section className="bg-forest bg-grid-forest py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-gold">
                Simple, Honest Pricing
              </span>
              <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                One Clear Package for Everything Your Business Needs
              </h1>
              <p className="mt-4 text-base leading-relaxed text-forest-100/85 sm:text-lg">
                No confusing tiers or bloated multi-page upsells. MR Studio offers one focused
                package built to get your business online cleanly and affordably.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Primary Package Section */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border-2 border-forest bg-white shadow-editorial">
              {/* Top Package Header */}
              <div className="bg-forest px-6 py-8 text-white sm:px-10 sm:py-10">
                <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                  <div>
                    <span className="inline-block rounded-full bg-gold/20 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider text-gold">
                      Primary Package
                    </span>
                    <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                      {ONE_PAGE_PACKAGE.name}
                    </h2>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-forest-100/85">
                      {ONE_PAGE_PACKAGE.description}
                    </p>
                  </div>

                  <div className="shrink-0 rounded-2xl border border-white/15 bg-forest-800 px-6 py-5 text-left md:text-right">
                    <p className="font-mono text-xs uppercase tracking-wider text-gold">
                      Package Price
                    </p>
                    <p className="mt-1 font-display text-4xl font-extrabold text-white sm:text-5xl">
                      {ONE_PAGE_PACKAGE.price}
                    </p>
                    <p className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
                      <Clock className="h-4 w-4" />
                      <span>Delivery: {ONE_PAGE_PACKAGE.delivery}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Included Features */}
              <div className="p-6 sm:p-10">
                <h3 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-forest">
                  Included Features
                </h3>

                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {ONE_PAGE_PACKAGE.includedFeatures.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-start gap-2.5 rounded-xl border border-forest/10 bg-ivory/60 px-4 py-3 text-sm font-medium text-charcoal"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Primary Package CTAs */}
                <div className="mt-8 flex flex-col gap-3 border-t border-forest/10 pt-8 sm:flex-row sm:items-center">
                  <a
                    href={packageWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-gold px-7 py-4 text-base font-extrabold text-forest shadow-gold transition-transform hover:-translate-y-0.5"
                  >
                    <MessageCircle className="h-5 w-5" />
                    <span>{ONE_PAGE_PACKAGE.ctaLabel}</span>
                  </a>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-forest/20 bg-ivory px-6 py-4 text-sm font-semibold text-forest transition-colors hover:bg-ivory-100"
                  >
                    <span>Fill Inquiry Form</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Delivery Policy & Important Pricing Conditions */}
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Delivery Policy */}
            <Reveal delay={0.05}>
              <div className="h-full rounded-2xl border border-forest/10 bg-white p-6 shadow-card sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest text-gold">
                    <Clock className="h-5 w-5" />
                  </div>
                  <h2 className="font-display text-xl font-bold text-forest">
                    Delivery Policy
                  </h2>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-charcoal-muted sm:text-base">
                  {DELIVERY_POLICY}
                </p>
              </div>
            </Reveal>

            {/* Important Pricing Conditions */}
            <Reveal delay={0.1}>
              <div className="h-full rounded-2xl border border-forest/10 bg-white p-6 shadow-card sm:p-8">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/20 text-forest">
                    <AlertCircle className="h-5 w-5" />
                  </div>
                  <h2 className="font-display text-xl font-bold text-forest">
                    Important Pricing Conditions
                  </h2>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {PRICING_CONDITIONS.map((condition) => (
                    <li
                      key={condition}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-charcoal-muted"
                    >
                      <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                      <span>{condition}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Questions About Scope?"
        heading="Confirm Your Website Scope Before You Start."
        description="Send a message on WhatsApp or call Meet Rathod directly to clarify domain, hosting, or custom requirement questions."
      />
    </>
  );
}
