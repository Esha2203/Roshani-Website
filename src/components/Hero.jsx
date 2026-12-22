import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { HERO_CONTENT } from '../data/content.js';
import heroVisual from '../assets/hero-tech.jpg';
import { Reveal } from './Reveal.jsx';

export function Hero() {
  return (
    <section
      id="home"
      className="relative border-b border-ink/10 bg-canvas pt-20"
      aria-labelledby="hero-heading"
    >
      {/* Subtle architectural vertical grid */}
      <div className="grid-hairlines-light pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="container-site relative py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Typography & CTA */}
          <div className="lg:col-span-6">
            <Reveal>
              <div className="mb-6 inline-flex items-center gap-2.5 rounded-[4px] border border-ink/15 bg-canvas px-3 py-1.5 text-meta font-medium text-ink">
                <span className="h-2 w-2 bg-cyan-brand" aria-hidden="true" />
                <span>{HERO_CONTENT.eyebrow}</span>
              </div>
            </Reveal>

            <Reveal delay={60}>
              <h1 id="hero-heading" className="heading-hero text-ink">
                {HERO_CONTENT.headline}
              </h1>
            </Reveal>

            <Reveal delay={120}>
              <p className="mt-6 max-w-xl text-secondary-copy text-ink/75 sm:text-[18px]">
                {HERO_CONTENT.description}
              </p>
            </Reveal>

            <Reveal delay={180}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <a href="#contact" className="btn-primary w-full sm:w-auto">
                  <span>{HERO_CONTENT.primaryCta}</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
                <a href="#services" className="btn-secondary w-full sm:w-auto">
                  <span>{HERO_CONTENT.secondaryCta}</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>

            {/* Verified capability pillars (no invented statistics) */}
            <Reveal delay={240}>
              <div className="mt-12 grid grid-cols-1 gap-4 border-t border-ink/15 pt-6 sm:grid-cols-3">
                {HERO_CONTENT.pillars.map((pillar, idx) => (
                  <div key={pillar} className="flex items-start gap-2.5">
                    <span className="mt-0.5 font-display text-meta font-bold text-ink/40">
                      0{idx + 1}
                    </span>
                    <span className="text-[15px] font-medium leading-snug text-ink">
                      {pillar}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right column: High-contrast dark engineering visual */}
          <div className="lg:col-span-6">
            <Reveal delay={140}>
              <figure className="relative overflow-hidden rounded-[4px] border border-ink bg-ink">
                {/* Architectural cyan corner marker */}
                <div
                  className="absolute right-0 top-0 z-10 h-1.5 w-16 bg-cyan-brand"
                  aria-hidden="true"
                />
                <div className="aspect-[4/3] w-full overflow-hidden bg-ink sm:aspect-[5/4]">
                  <img
                    src={heroVisual}
                    alt="Precision 3D architectural BIM building geometry and wireframe mesh visualization"
                    className="h-full w-full object-cover object-center"
                    loading="eager"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-4 border-t border-canvas/15 bg-ink px-5 py-3.5 text-meta text-canvas/80">
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-cyan-brand" aria-hidden="true" />
                    <span className="font-medium tracking-[0.04em]">{HERO_CONTENT.visualCaption}</span>
                  </span>
                  <span className="hidden text-[12px] uppercase tracking-[0.14em] text-canvas/50 sm:inline">
                    Precision Systems
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
