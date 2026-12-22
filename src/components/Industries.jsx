import { BookOpen, Building2, Factory, HardHat, Sofa, Wrench } from 'lucide-react';
import { INDUSTRIES } from '../data/content.js';
import { Reveal } from './Reveal.jsx';

const ICON_MAP = { Building2, HardHat, Factory, Wrench, Sofa, BookOpen };

export function Industries() {
  return (
    <section id="industries" className="relative border-b border-ink/10 bg-canvas py-20 sm:py-24 lg:py-28" aria-labelledby="industries-heading">
      <div className="container-site">
        <Reveal>
          <div className="mb-5 flex items-center gap-2.5 text-meta font-medium uppercase tracking-[0.14em] text-ink/70">
            <span className="h-2 w-2 bg-cyan-brand" aria-hidden="true" />
            <span>Industries We Serve</span>
          </div>
          <h2 id="industries-heading" className="heading-section max-w-3xl text-ink">
            Specialized expertise across engineering-driven industries.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map((industry, idx) => {
            const Icon = ICON_MAP[industry.icon] || Building2;
            return (
              <Reveal key={industry.id} delay={idx * 60}>
                <div className="group flex flex-col gap-4 rounded-[4px] border border-ink/15 bg-canvas p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:shadow-sm">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-ink/15 bg-ink text-cyan-brand transition-colors duration-300 group-hover:bg-cyan-brand group-hover:text-ink">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-[18px] font-bold text-ink">{industry.title}</h3>
                    <p className="mt-2 text-meta text-ink/70">{industry.description}</p>
                  </div>
                  <a href="#contact" className="mt-auto inline-flex items-center gap-1.5 text-[13px] font-bold text-ink/50 transition-colors group-hover:text-ink">
                    <span>Inquire</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
