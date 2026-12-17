import React from 'react';
import { Link } from 'react-router-dom';
import { Info, MessageCircle, ArrowRight } from 'lucide-react';
import PageMeta from '../components/PageMeta';
import Reveal from '../components/Reveal';
import ProjectCard from '../components/ProjectCard';
import CtaBand from '../components/CtaBand';
import { PORTFOLIO_PROJECTS } from '../data/portfolio';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function PortfolioPage() {
  const portfolioWhatsappUrl = buildWhatsAppUrl(
    'Hello MR Studio! I checked your portfolio demo projects and want to discuss a one-page website for my business.'
  );

  return (
    <>
      <PageMeta
        title="Portfolio | MR Studio — Demo & Concept Projects"
        description="View MR Studio's demonstration website concepts: BrightPath Academy (coaching institute) and AuraCare Dental Clinic."
      />

      {/* Page Hero */}
      <section className="bg-forest bg-grid-forest py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="max-w-3xl">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-gold">
                Portfolio Showcase
              </span>
              <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
                Demonstration &amp; Concept Projects
              </h1>
              <p className="mt-4 text-base leading-relaxed text-forest-100/85 sm:text-lg">
                Preview our demonstration website concepts showcasing how MR Studio presents
                information, services, and inquiry flows for coaching institutes and clinics.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Honest Demo Notice Banner */}
      <section className="border-b border-forest/10 bg-gold-50">
        <div className="mx-auto flex max-w-7xl items-start gap-3 px-4 py-4 text-sm text-forest sm:items-center sm:px-6 lg:px-8">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-gold-600 sm:mt-0" />
          <p>
            <strong className="font-bold">Transparency Notice:</strong> Both{' '}
            <strong>BrightPath Academy</strong> and <strong>AuraCare Dental Clinic</strong> are{' '}
            <strong>demo / concept projects</strong> built to showcase structure and layout
            capabilities—they are not paid client commissions.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="bg-ivory py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {PORTFOLIO_PROJECTS.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.08}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12}>
            <div className="mt-12 rounded-3xl border border-forest/10 bg-white p-8 shadow-card sm:p-10">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-gold-600">
                    Your Own Custom One-Page Website
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-extrabold text-forest sm:text-3xl">
                    Ready for a Custom One-Page Website Tailored to Your Brand?
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-muted sm:text-base">
                    Your live website is custom built with clean responsive code, your brand
                    colors, and direct WhatsApp inquiry integration.
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
                  <a
                    href={portfolioWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-5 py-3.5 text-sm font-semibold text-white hover:bg-forest-700"
                  >
                    <MessageCircle className="h-4 w-4 text-gold" />
                    <span>Chat on WhatsApp</span>
                  </a>
                  <Link
                    to="/pricing"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-forest/20 bg-ivory px-5 py-3.5 text-sm font-semibold text-forest hover:bg-ivory-100"
                  >
                    <span>See ₹5,999 Package</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        whatsappText="Hello MR Studio! I viewed BrightPath Academy and AuraCare Dental Clinic and want to build a one-page website."
      />
    </>
  );
}
