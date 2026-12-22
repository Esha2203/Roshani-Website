import { ArrowRight, CheckCircle2, Lightbulb, ShieldCheck, Target } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/content.js';
import { Reveal } from './Reveal.jsx';

const ICON_MAP = {
  Lightbulb,
  CheckCircle2,
  ShieldCheck,
  Target,
};

export function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="relative bg-ink py-20 text-canvas sm:py-24 lg:py-28"
      aria-labelledby="why-us-heading"
    >
      <div className="grid-hairlines-dark pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="container-site relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky-feel left heading */}
          <div className="lg:col-span-5">
            <Reveal className="lg:sticky lg:top-28">
              <div className="mb-5 flex items-center gap-2.5 text-meta font-medium uppercase tracking-[0.14em] text-canvas/75">
                <span className="h-2 w-2 bg-cyan-brand" aria-hidden="true" />
                <span>Why Choose Us</span>
              </div>
              <h2 id="why-us-heading" className="heading-section text-canvas">
                Disciplined execution without unnecessary complexity.
              </h2>
              <p className="mt-6 text-secondary-copy text-canvas/70">
                Our approach centers on practical engineering judgment, dependable implementation, and clear alignment with your team’s day-to-day workflows.
              </p>

              <div className="mt-10 rounded-[4px] border border-canvas/15 bg-canvas/[0.03] p-6">
                <p className="font-display text-lg font-medium leading-snug text-canvas">
                  Planning a software rollout, consultancy engagement, or team training cohort?
                </p>
                <a href="#contact" className="btn-primary-on-dark mt-5 w-full sm:w-auto">
                  <span>Speak With Our Team</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right 2x2 hairline grid */}
          <div className="lg:col-span-7">
            <div className="grid gap-px overflow-hidden rounded-[4px] border border-canvas/15 bg-canvas/15 sm:grid-cols-2">
              {WHY_CHOOSE_US.map((item, index) => {
                const Icon = ICON_MAP[item.icon] || Lightbulb;
                return (
                  <Reveal key={item.title} delay={index * 70} className="h-full">
                    <div className="group relative flex h-full flex-col justify-between bg-ink p-7 transition-colors duration-300 hover:bg-canvas/[0.03] sm:p-8">
                      <span
                        className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-cyan-brand transition-transform duration-300 group-hover:scale-x-100"
                        aria-hidden="true"
                      />

                      <div>
                        <div className="mb-8 flex items-center justify-between">
                          <Icon
                            className="h-6 w-6 text-cyan-brand"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <span className="font-display text-meta font-bold tracking-[0.1em] text-canvas/35 group-hover:text-cyan-brand">
                            {item.index}
                          </span>
                        </div>

                        <h3 className="font-display text-[24px] font-bold leading-tight text-canvas">
                          {item.title}
                        </h3>
                        <p className="mt-4 text-secondary-copy text-canvas/70">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
