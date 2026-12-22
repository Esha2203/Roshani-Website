import { BRAND, HOW_WE_WORK } from '../data/content.js';
import { Reveal } from './Reveal.jsx';

export function HowWeWork() {
  return (
    <section id="process" className="relative bg-ink py-20 text-canvas sm:py-24 lg:py-28" aria-labelledby="process-heading">
      <div className="grid-hairlines-dark pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-site relative">
        <Reveal>
          <div className="mb-5 flex items-center gap-2.5 text-meta font-medium uppercase tracking-[0.14em] text-canvas/75">
            <span className="h-2 w-2 bg-cyan-brand" aria-hidden="true" />
            <span>How We Work</span>
          </div>
          <h2 id="process-heading" className="heading-section max-w-3xl text-canvas">
            A structured process from first conversation to final delivery.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-0 lg:grid-cols-4">
          {HOW_WE_WORK.map((step, idx) => (
            <Reveal key={step.step} delay={idx * 80}>
              <div className="group relative flex flex-col gap-5 border-b border-canvas/15 p-7 lg:border-b-0 lg:border-r last:border-r-0 lg:p-8">
                {/* connector line between steps on desktop */}
                {idx < HOW_WE_WORK.length - 1 && (
                  <span className="absolute right-0 top-10 hidden h-[2px] w-5 bg-cyan-brand/30 lg:block" aria-hidden="true" />
                )}
                <span className="font-display text-5xl font-bold text-canvas/15 transition-colors duration-300 group-hover:text-cyan-brand/30">{step.step}</span>
                <div>
                  <h3 className="font-display text-[20px] font-bold text-canvas">{step.title}</h3>
                  <p className="mt-3 text-secondary-copy text-canvas/70">{step.description}</p>
                </div>
                <span className="mt-auto h-[2px] w-8 bg-cyan-brand opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120}>
          <div className="mt-12 flex flex-col items-start gap-4 rounded-[4px] border border-canvas/15 bg-canvas/[0.03] p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-secondary-copy text-canvas/75">
              Ready to start your engagement with <span className="font-bold text-canvas">{BRAND.shortName}</span>?
            </p>
            <a href="#contact" className="btn-primary-on-dark shrink-0">Start a Conversation</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
