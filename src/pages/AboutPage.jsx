import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, ArrowRight, Code2, Target } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';
import CtaBand from '../components/CtaBand';
import { SquareLogo } from '../components/BrandLogo';
import { AGENCY, TECH_STACK, WORKING_PROCESS } from '../data/agency';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function AboutPage() {
  const aboutWhatsappUrl = buildWhatsAppUrl(
    'Hello Meet! I read about MR Studio on your About Us page and would like to discuss a one-page website.'
  );

  return (
    <>
      <PageMeta
        title="About Us | MR Studio — Meet Rathod, Bhavnagar"
        description="Meet the founder behind MR Studio: Meet Rathod in Bhavnagar, Gujarat. Creating modern, responsive, and affordable one-page websites for small businesses."
      />

      {/* Page Hero */}
      <section className="bg-forest bg-grid-forest py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-gold">
                About MR Studio
              </span>
              <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Meet the Founder Behind MR Studio.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-forest-100/85 sm:text-lg">
                “{AGENCY.tagline}”
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Founder Introduction */}
      <section className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Square Brand Lockup Card */}
            <Reveal className="lg:col-span-5">
              <div className="rounded-3xl border border-forest/10 bg-white p-8 text-center shadow-editorial">
                <div className="flex justify-center">
                  <SquareLogo className="h-44 w-44 shadow-lg" />
                </div>
                <h2 className="mt-6 font-display text-2xl font-extrabold text-forest">
                  {AGENCY.founder}
                </h2>
                <p className="mt-1 font-mono text-xs font-semibold uppercase tracking-wider text-gold-600">
                  {AGENCY.founderRole}
                </p>
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-ivory px-3.5 py-1.5 text-xs font-semibold text-forest">
                  <MapPin className="h-3.5 w-3.5 text-gold-600" />
                  <span>{AGENCY.location}</span>
                </div>
              </div>
            </Reveal>

            {/* Founder Introduction & Studio Mission */}
            <Reveal delay={0.08} className="lg:col-span-7">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                Founder Introduction
              </span>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-charcoal sm:text-lg">
                <p className="font-medium text-forest">
                  Hello! I'm Meet Rathod, founder of MR Studio, based in Bhavnagar, Gujarat.
                </p>
                <p className="text-charcoal-muted">
                  I focus on creating modern and responsive one-page websites that help small
                  businesses establish their digital presence.
                </p>
                <p className="text-charcoal-muted">
                  My goal is to make professional website development accessible, straightforward
                  and affordable for businesses.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-forest/10 bg-white p-5 shadow-card">
                  <div className="flex items-center gap-2.5 text-forest">
                    <Target className="h-5 w-5 text-gold-600" />
                    <h3 className="font-display text-base font-bold">Studio Mission</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                    Deliver clean, trustworthy one-page websites that help local businesses,
                    clinics, shops, and institutes present themselves clearly online.
                  </p>
                </div>
                <div className="rounded-2xl border border-forest/10 bg-white p-5 shadow-card">
                  <div className="flex items-center gap-2.5 text-forest">
                    <Code2 className="h-5 w-5 text-gold-600" />
                    <h3 className="font-display text-base font-bold">Development Approach</h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted">
                    Mobile-first layouts, crisp typography, fast loading assets, honest pricing,
                    and direct WhatsApp integration for immediate customer inquiries.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={aboutWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-forest px-6 py-3.5 text-sm font-semibold text-white hover:bg-forest-700"
                >
                  <MessageCircle className="h-4 w-4 text-gold" />
                  <span>Chat with Meet Rathod</span>
                </a>
                <Link
                  to="/portfolio"
                  className="inline-flex items-center gap-2 rounded-xl border border-forest/20 bg-white px-6 py-3.5 text-sm font-semibold text-forest hover:bg-ivory-100"
                >
                  <span>View Demo Projects</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Technologies Used */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                Technologies Used
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-forest sm:text-4xl">
                Modern Web Foundations
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {TECH_STACK.map((tech, idx) => (
              <Reveal key={tech.name} delay={idx * 0.05}>
                <div className="h-full rounded-2xl border border-forest/10 bg-ivory/70 p-5">
                  <h3 className="font-display text-base font-bold text-forest">{tech.name}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-charcoal-muted">{tech.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Working Process */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-gold-600">
                Working Process
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-forest sm:text-4xl">
                Simple, Transparent Workflow
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {WORKING_PROCESS.map((item, idx) => (
              <Reveal key={item.step} delay={idx * 0.06}>
                <div className="h-full rounded-2xl border border-forest/10 bg-white p-6 shadow-card">
                  <span className="font-mono text-2xl font-bold text-gold">{item.step}</span>
                  <h3 className="mt-3 font-display text-lg font-bold text-forest">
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

      <CtaBand
        whatsappText="Hello Meet! I read about MR Studio and would like to start a one-page website for my business."
      />
    </>
  );
}
