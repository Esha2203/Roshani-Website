import { ArrowUpRight, Box, Compass, Cpu, GraduationCap, Layers, Users } from 'lucide-react';
import { SERVICES } from '../data/content.js';
import { Reveal } from './Reveal.jsx';

const ICON_MAP = {
  Layers,
  Compass,
  Box,
  GraduationCap,
  Cpu,
  Users,
};

export function Services({ onSelectService }) {
  return (
    <section
      id="services"
      className="relative bg-ink py-20 text-canvas sm:py-24 lg:py-28"
      aria-labelledby="services-heading"
    >
      <div className="grid-hairlines-dark pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="container-site relative">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-3xl">
            <div className="mb-5 flex items-center gap-2.5 text-meta font-medium uppercase tracking-[0.14em] text-canvas/75">
              <span className="h-2 w-2 bg-cyan-brand" aria-hidden="true" />
              <span>Our Services</span>
            </div>
            <h2 id="services-heading" className="heading-section text-canvas">
              Integrated services across software, design, and capability building.
            </h2>
          </Reveal>

          <Reveal delay={100} className="max-w-sm">
            <p className="text-secondary-copy text-canvas/70">
              Every engagement reflects core offerings documented on roshani.net and can be tailored to your project requirements.
            </p>
          </Reveal>
        </div>

        {/* Service Cards Grid */}
        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.icon] || Layers;
            return (
              <Reveal key={service.id} delay={index * 60} className="h-full">
                <article className="group relative flex h-full flex-col justify-between rounded-[4px] border border-canvas/15 bg-ink p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-brand sm:p-8">
                  {/* Top cyan reveal line on hover */}
                  <span
                    className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-cyan-brand transition-transform duration-300 group-hover:scale-x-100"
                    aria-hidden="true"
                  />

                  <div>
                    <div className="mb-8 flex items-center justify-between">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-[4px] border border-canvas/15 bg-canvas/[0.04] text-cyan-brand transition-colors duration-300 group-hover:border-cyan-brand/40 group-hover:bg-cyan-brand group-hover:text-ink">
                        <Icon className="h-5 w-5" strokeWidth={1.75} />
                      </div>
                      <span className="font-display text-meta font-bold tracking-[0.08em] text-canvas/35 transition-colors group-hover:text-cyan-brand">
                        {service.index}
                      </span>
                    </div>

                    <h3 className="font-display text-[22px] font-bold leading-snug text-canvas">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-secondary-copy text-canvas/70">
                      {service.description}
                    </p>
                  </div>

                  <div className="mt-8 border-t border-canvas/15 pt-5">
                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      className="inline-flex items-center gap-2 text-[15px] font-medium text-canvas transition-colors group-hover:text-cyan-brand"
                    >
                      <span>Learn More</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
