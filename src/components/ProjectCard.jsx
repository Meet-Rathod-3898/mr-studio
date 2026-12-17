import React from 'react';
import { ExternalLink, Check, MessageCircle, Monitor, Smartphone } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export default function ProjectCard({ project }) {
  const similarUrl = buildWhatsAppUrl(
    `Hello MR Studio! I viewed the ${project.name} (${project.label}) and would like a similar one-page website for my business.`
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-editorial">
      {/* Desktop & Mobile Dual Mockup Showcase */}
      <div
        className="relative border-b border-forest/10 p-5 sm:p-6"
        style={{ backgroundColor: project.mockup.surfaceColor }}
      >
        {/* Top Labels */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-medium text-white/75">
            <span className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-1">
              <Monitor className="h-3.5 w-3.5 text-gold" />
              <span>Desktop</span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-1">
              <Smartphone className="h-3.5 w-3.5 text-gold" />
              <span>Mobile</span>
            </span>
          </div>
          <span className="rounded-full border border-gold/45 bg-gold/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-gold">
            {project.label}
          </span>
        </div>

        {/* Side-by-side Desktop & Mobile Mockup Frames */}
        <div className="grid grid-cols-12 items-end gap-3">
          {/* Desktop Frame */}
          <div className="col-span-8 overflow-hidden rounded-xl border border-white/15 bg-white shadow-lg">
            <div className="flex items-center justify-between border-b border-forest/10 bg-ivory px-3 py-1.5">
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-forest/25" />
                <span className="h-2 w-2 rounded-full bg-forest/25" />
                <span className="h-2 w-2 rounded-full bg-forest/25" />
              </div>
              <span className="truncate font-mono text-[9px] text-charcoal-subtle">
                {project.mockup.brandTitle}
              </span>
            </div>
            <div className="p-3.5">
              <div className="flex items-center justify-between border-b border-forest/10 pb-2">
                <span className="font-display text-[11px] font-extrabold text-forest">
                  {project.mockup.brandTitle}
                </span>
                <div className="flex gap-2">
                  {project.mockup.navItems.map((nav) => (
                    <span key={nav} className="text-[9px] font-medium text-charcoal-muted">
                      {nav}
                    </span>
                  ))}
                </div>
              </div>
              <div className="mt-3 rounded-lg bg-forest p-3 text-white">
                <p className="font-mono text-[8px] uppercase tracking-wider text-gold">
                  {project.mockup.brandSub}
                </p>
                <p className="mt-1 font-display text-xs font-bold leading-snug">
                  {project.mockup.heroHeading}
                </p>
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                {project.mockup.cards.map((c) => (
                  <div
                    key={c}
                    className="rounded border border-forest/10 bg-ivory px-1.5 py-2 text-center text-[8.5px] font-semibold text-forest"
                  >
                    {c}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Frame */}
          <div className="col-span-4 overflow-hidden rounded-2xl border-2 border-white/25 bg-white shadow-xl">
            <div className="flex justify-center bg-forest py-1">
              <span className="h-1 w-8 rounded-full bg-white/30" />
            </div>
            <div className="p-2.5">
              <p className="truncate font-display text-[9px] font-extrabold text-forest">
                {project.mockup.brandTitle}
              </p>
              <div className="mt-1.5 rounded bg-forest p-2 text-white">
                <p className="font-display text-[8.5px] font-bold leading-tight">
                  {project.mockup.heroHeading}
                </p>
              </div>
              <div className="mt-1.5 space-y-1">
                {project.mockup.cards.slice(0, 2).map((c) => (
                  <div
                    key={c}
                    className="truncate rounded bg-ivory px-1.5 py-1 text-[7.5px] font-semibold text-forest"
                  >
                    {c}
                  </div>
                ))}
              </div>
              <div className="mt-2 rounded bg-gold py-1 text-center text-[7.5px] font-bold text-forest">
                Inquire Now
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-gold-600">
            {project.category}
          </span>
          <span className="rounded-md border border-forest/15 bg-ivory px-2.5 py-1 text-xs font-semibold text-forest">
            {project.label}
          </span>
        </div>

        <h3 className="mt-2.5 font-display text-2xl font-bold text-forest">{project.name}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-charcoal-muted">
          {project.description}
        </p>

        <ul className="mt-5 space-y-2 border-t border-forest/10 pt-5">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-charcoal">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-col gap-3 pt-2 sm:flex-row">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-forest px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest-700"
          >
            <span>View Live Demo</span>
            <ExternalLink className="h-4 w-4 text-gold" />
          </a>
          <a
            href={similarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-forest/20 bg-ivory px-4 py-3 text-sm font-semibold text-forest transition-colors hover:border-forest hover:bg-ivory-100"
          >
            <MessageCircle className="h-4 w-4 text-gold-600" />
            <span>Build Similar Site</span>
          </a>
        </div>
      </div>
    </article>
  );
}
