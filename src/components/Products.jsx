import { ArrowUpRight } from 'lucide-react';
import { SOLUTIONS } from '../data/content.js';
import bimImg from '../assets/solution-bim.jpg';
import productImg from '../assets/solution-product.jpg';
import enterpriseImg from '../assets/solution-enterprise.jpg';
import { Reveal } from './Reveal.jsx';

const IMAGE_MAP = {
  bim: { src: bimImg, fit: 'object-contain p-3' },
  product: { src: productImg, fit: 'object-contain p-3' },
  enterprise: { src: enterpriseImg, fit: 'object-cover object-center' },
};

export function Products({ onSelectSolution }) {
  return (
    <section
      id="solutions"
      className="relative border-b border-ink/10 bg-canvas py-20 sm:py-24 lg:py-28"
      aria-labelledby="solutions-heading"
    >
      <div className="container-site">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-3xl">
            <div className="mb-5 flex items-center gap-2.5 text-meta font-medium uppercase tracking-[0.14em] text-ink/70">
              <span className="h-2 w-2 bg-cyan-brand" aria-hidden="true" />
              <span>Products &amp; Solutions</span>
            </div>
            <h2 id="solutions-heading" className="heading-section text-ink">
              Solution domains built around real engineering workflows.
            </h2>
          </Reveal>

          <Reveal delay={100} className="max-w-sm">
            <p className="text-secondary-copy text-ink/70">
              High-level solution areas representing documented software ecosystems and consultancy workflows. Editable catalog entries live in <code className="rounded-[4px] bg-ink/[0.06] px-1.5 py-0.5 text-[13px] text-ink">src/data/content.js</code>.
            </p>
          </Reveal>
        </div>

        {/* Image-based Cards Grid */}
        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          {SOLUTIONS.map((solution, index) => {
            const media = IMAGE_MAP[solution.imageKey];
            const enrichedItem = { ...solution, image: media.src, imageFit: media.fit };

            return (
              <Reveal key={solution.id} delay={index * 80} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-[4px] border border-ink/15 bg-canvas transition-all duration-300 hover:-translate-y-0.5 hover:border-ink">
                  {/* Image frame */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-ink/15 bg-ink">
                    <img
                      src={media.src}
                      alt={solution.imageAlt}
                      className={`h-full w-full transition-transform duration-700 group-hover:scale-[1.04] ${media.fit}`}
                      loading="lazy"
                    />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-[4px] border border-canvas/20 bg-ink/85 px-3 py-1 text-[12px] font-medium uppercase tracking-[0.1em] text-canvas backdrop-blur-sm">
                      <span className="h-1.5 w-1.5 bg-cyan-brand" aria-hidden="true" />
                      <span>{solution.category}</span>
                    </span>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <h3 className="font-display text-[22px] font-bold leading-snug text-ink">
                        {solution.title}
                      </h3>
                      <p className="mt-3 text-secondary-copy text-ink/75">
                        {solution.description}
                      </p>
                    </div>

                    <div className="mt-7 border-t border-ink/15 pt-5">
                      <button
                        type="button"
                        onClick={() => onSelectSolution(enrichedItem)}
                        className="inline-flex items-center gap-2 text-[15px] font-bold text-ink transition-colors group-hover:underline group-hover:decoration-cyan-brand group-hover:decoration-2 group-hover:underline-offset-4"
                      >
                        <span>Explore More</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Restraint notice on product catalog accuracy */}
        <Reveal delay={120}>
          <div className="mt-10 flex flex-col gap-3 rounded-[4px] border border-ink/15 bg-ink/[0.025] px-5 py-4 text-meta text-ink/70 sm:flex-row sm:items-center sm:justify-between">
            <span>
              Third-party platform names referenced above reflect publicly listed software domains on roshani.net and remain the property of their respective owners.
            </span>
            <a
              href="#contact"
              className="shrink-0 font-bold text-ink underline decoration-cyan-brand decoration-2 underline-offset-4 transition-colors hover:text-ink/70"
            >
              Request current catalog
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
