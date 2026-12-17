import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  MessageCircle,
  MapPin,
  Check,
  Monitor,
  Smartphone,
  LayoutTemplate,
  ShieldCheck,
  Sparkles,
  Clock,
} from 'lucide-react';
import { motion } from 'framer-motion';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';
import ProjectCard from '../components/ProjectCard';
import CtaBand from '../components/CtaBand';
import { AGENCY, WHY_CHOOSE_MR_STUDIO, WORKING_PROCESS } from '../data/agency';
import { PRIMARY_SERVICE, TARGET_CUSTOMERS } from '../data/services';
import { PORTFOLIO_PROJECTS } from '../data/portfolio';
import { ONE_PAGE_PACKAGE, DELIVERY_POLICY } from '../data/pricing';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function HomePage() {
  const heroWhatsappUrl = buildWhatsAppUrl(
    'Hello MR Studio! I saw your website and want to chat on WhatsApp about a one-page website for my business.'
  );
  const pricingWhatsappUrl = buildWhatsAppUrl(ONE_PAGE_PACKAGE.whatsappPrefill);

  return (
    <>
      <PageMeta
        title={AGENCY.defaultTitle}
        description={AGENCY.defaultDescription}
      />

      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-forest bg-grid-forest text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Copy */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-3.5 py-1.5 text-xs font-semibold text-gold">
                <MapPin className="h-3.5 w-3.5" />
                <span>{AGENCY.location} • {AGENCY.category}</span>
              </div>

              <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl">
                Your Business Deserves a Powerful Online Presence.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-forest-100/85 sm:text-lg">
                We design modern, responsive and professional one-page websites that help
                businesses build trust and attract more customers.
              </p>

              {/* 3 Required CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/pricing"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold px-6 py-3.5 text-sm font-bold text-forest shadow-gold transition-transform hover:-translate-y-0.5"
                >
                  <span>Get Your Website</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <span>Explore Our Work</span>
                </Link>
                <a
                  href={heroWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-gold/40 bg-forest-800 px-5 py-3.5 text-sm font-semibold text-gold transition-colors hover:bg-forest-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <p className="mt-6 text-xs font-medium text-forest-100/75">
                “{AGENCY.tagline}” — Founded by {AGENCY.founder}
              </p>
            </motion.div>

            {/* Right Attractive One-Page Website Mockup */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-3xl border border-white/15 bg-forest-800/80 p-4 shadow-2xl sm:p-6">
                <div className="mb-3 flex items-center justify-between text-xs text-forest-100/75">
                  <span className="font-mono uppercase tracking-wider text-gold">
                    One-Page Website Preview
                  </span>
                  <div className="flex items-center gap-2">
                    <Monitor className="h-4 w-4 text-gold" />
                    <Smartphone className="h-4 w-4 text-gold" />
                  </div>
                </div>

                {/* Desktop + Mobile Visual Mockup */}
                <div className="grid grid-cols-12 items-end gap-3">
                  {/* Desktop Browser Frame */}
                  <div className="col-span-8 overflow-hidden rounded-2xl border border-white/10 bg-ivory shadow-lg">
                    <div className="flex items-center justify-between border-b border-forest/10 bg-white px-3.5 py-2">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2.5 w-2.5 rounded-full bg-forest/25" />
                        <span className="h-2.5 w-2.5 rounded-full bg-forest/25" />
                        <span className="h-2.5 w-2.5 rounded-full bg-forest/25" />
                      </div>
                      <span className="font-mono text-[10px] text-charcoal-subtle">
                        yourbusiness.in
                      </span>
                    </div>
                    <div className="p-4">
                      <div className="rounded-xl bg-forest p-4 text-white">
                        <span className="font-mono text-[9px] uppercase tracking-wider text-gold">
                          Hero Section
                        </span>
                        <p className="mt-1 font-display text-sm font-bold leading-snug">
                          Trusted Local Service, One Clear Scroll Away
                        </p>
                        <div className="mt-3 inline-flex rounded-md bg-gold px-2.5 py-1 text-[10px] font-bold text-forest">
                          WhatsApp Inquiry
                        </div>
                      </div>
                      <div className="mt-3 grid grid-cols-3 gap-2">
                        {['About', 'Services', 'Gallery'].map((sec) => (
                          <div
                            key={sec}
                            className="rounded-lg border border-forest/10 bg-white p-2 text-center"
                          >
                            <p className="text-[10px] font-bold text-forest">{sec}</p>
                            <div className="mx-auto mt-1 h-1 w-8 rounded bg-gold/60" />
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 flex items-center justify-between rounded-lg border border-forest/10 bg-white px-3 py-2">
                        <span className="text-[10px] font-semibold text-charcoal">
                          Contact &amp; Inquiry Form
                        </span>
                        <span className="rounded bg-forest px-2 py-0.5 text-[9px] font-semibold text-white">
                          Send
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Mobile Frame */}
                  <div className="col-span-4 overflow-hidden rounded-2xl border-2 border-white/20 bg-ivory shadow-xl">
                    <div className="flex justify-center bg-forest py-1.5">
                      <span className="h-1 w-8 rounded-full bg-white/30" />
                    </div>
                    <div className="p-2.5">
                      <div className="rounded-lg bg-forest p-2.5 text-white">
                        <p className="font-mono text-[7.5px] uppercase text-gold">Mobile Ready</p>
                        <p className="mt-0.5 font-display text-[10px] font-bold leading-tight">
                          Clean Responsive Flow
                        </p>
                      </div>
                      <div className="mt-2 space-y-1.5">
                        {['About Business', 'Key Services', 'Location & Hours'].map((row) => (
                          <div
                            key={row}
                            className="rounded border border-forest/10 bg-white px-2 py-1 text-[8px] font-semibold text-forest"
                          >
                            {row}
                          </div>
                        ))}
                      </div>
                      <div className="mt-2 rounded-md bg-gold py-1.5 text-center text-[8px] font-bold text-forest">
                        Chat on WhatsApp
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. SERVICES OVERVIEW (ONE-PAGE SPECIALIZATION) */}
      <section className="bg-ivory bg-grid-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                  Our Core Service
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-forest sm:text-4xl">
                  {PRIMARY_SERVICE.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
                  {PRIMARY_SERVICE.note}
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-forest/20 bg-white px-5 py-3 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-white md:self-auto"
              >
                <span>See All Included Sections</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TARGET_CUSTOMERS.map((item, idx) => (
              <Reveal key={item.name} delay={idx * 0.04}>
                <div className="flex h-full flex-col rounded-2xl border border-forest/10 bg-white p-5 shadow-card">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-forest/10 text-forest">
                      <LayoutTemplate className="h-4 w-4 text-gold-600" />
                    </span>
                    <h3 className="font-display text-base font-bold text-forest">
                      {item.name}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal-muted">
                    {item.detail}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED DEMO PROJECTS */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                  Demo &amp; Concept Projects
                </span>
                <h2 className="mt-2 font-display text-3xl font-extrabold text-forest sm:text-4xl">
                  Explore Our Concept Websites
                </h2>
                <p className="mt-2 text-base text-charcoal-muted">
                  Preview our two demonstration projects built for coaching institutes and dental
                  clinics.
                </p>
              </div>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 self-start rounded-xl border border-forest/20 bg-ivory px-5 py-3 text-sm font-semibold text-forest transition-colors hover:bg-forest hover:text-white md:self-auto"
              >
                <span>Visit Portfolio</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {PORTFOLIO_PROJECTS.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.08}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE MR STUDIO */}
      <section className="bg-forest py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-gold">
                Why Choose MR Studio
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-white sm:text-4xl">
                Straightforward One-Page Websites Built for Local Trust
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_MR_STUDIO.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-white/10 bg-forest-800/75 p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold/15 text-gold">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-forest-100/80">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. WORKING PROCESS */}
      <section className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                Working Process
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-forest sm:text-4xl">
                How We Take Your Website Live
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WORKING_PROCESS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-forest/10 bg-white p-6 shadow-card">
                  <span className="font-mono text-3xl font-bold text-gold">{item.step}</span>
                  <h3 className="mt-4 font-display text-lg font-bold text-forest">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. PRICING PREVIEW */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-forest/15 bg-ivory p-8 shadow-editorial sm:p-12">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-forest px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-gold">
                    <Sparkles className="h-3 w-3" />
                    Transparent Package
                  </span>
                  <h2 className="mt-4 font-display text-3xl font-extrabold text-forest sm:text-4xl">
                    {ONE_PAGE_PACKAGE.name}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-charcoal-muted">
                    {ONE_PAGE_PACKAGE.description}
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {ONE_PAGE_PACKAGE.includedFeatures.slice(0, 6).map((feat) => (
                      <div key={feat} className="flex items-center gap-2 text-sm text-charcoal">
                        <Check className="h-4 w-4 shrink-0 text-gold-600" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-forest/10 bg-white p-6 text-center shadow-card lg:col-span-5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-charcoal-subtle">
                    Complete Package
                  </p>
                  <p className="mt-2 font-display text-5xl font-extrabold text-forest">
                    {ONE_PAGE_PACKAGE.price}
                  </p>
                  <p className="mt-2 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-gold-600">
                    <Clock className="h-4 w-4" />
                    <span>Delivery: {ONE_PAGE_PACKAGE.delivery}</span>
                  </p>

                  <div className="mt-6 space-y-2.5">
                    <a
                      href={pricingWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-forest-700"
                    >
                      <MessageCircle className="h-4 w-4 text-gold" />
                      <span>{ONE_PAGE_PACKAGE.ctaLabel}</span>
                    </a>
                    <Link
                      to="/pricing"
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-forest/20 bg-ivory px-4 py-2.5 text-xs font-semibold text-forest hover:bg-ivory-100"
                    >
                      <span>View Full Features &amp; Terms</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <p className="mt-4 text-[11px] leading-relaxed text-charcoal-subtle">
                    {DELIVERY_POLICY}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 7. CUSTOMER INQUIRY CTA */}
      <CtaBand />
    </>
  );
}
