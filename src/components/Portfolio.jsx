import { useState } from 'react';
import { ArrowUpRight, X, Check } from 'lucide-react';
import { PORTFOLIO_PROJECTS } from '../data/content.js';
import bimImg from '../assets/solution-bim.jpg';
import productImg from '../assets/solution-product.jpg';
import enterpriseImg from '../assets/solution-enterprise.jpg';
import { Reveal } from './Reveal.jsx';

const IMAGE_MAP = {
  bim: bimImg,
  product: productImg,
  enterprise: enterpriseImg,
};

const ALL_CATEGORIES = ['All', ...Array.from(new Set(PORTFOLIO_PROJECTS.map((p) => p.category)))];

export function Portfolio({ onInquire }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered = activeCategory === 'All'
    ? PORTFOLIO_PROJECTS
    : PORTFOLIO_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="relative border-b border-ink/10 bg-canvas py-20 sm:py-24 lg:py-28" aria-labelledby="portfolio-heading">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-3xl">
            <div className="mb-5 flex items-center gap-2.5 text-meta font-medium uppercase tracking-[0.14em] text-ink/70">
              <span className="h-2 w-2 bg-cyan-brand" aria-hidden="true" />
              <span>Our Work</span>
            </div>
            <h2 id="portfolio-heading" className="heading-section text-ink">
              Projects &amp; Portfolio
            </h2>
          </Reveal>
          <Reveal delay={80} className="max-w-sm">
            <p className="text-secondary-copy text-ink/70">
              Sample project entries. Replace placeholder descriptions and images with actual project references.
            </p>
          </Reveal>
        </div>

        {/* Category filters */}
        <Reveal delay={60}>
          <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
            {ALL_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                aria-pressed={activeCategory === cat}
                className={`rounded-[4px] border px-4 py-2 text-[13px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-brand ${
                  activeCategory === cat
                    ? 'border-ink bg-ink text-cyan-brand'
                    : 'border-ink/20 bg-canvas text-ink/70 hover:border-ink hover:text-ink'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Project grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 60}>
              <article
                className="group flex flex-col overflow-hidden rounded-[4px] border border-ink/15 bg-canvas transition-all duration-300 hover:-translate-y-0.5 hover:border-ink hover:shadow-sm cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative aspect-[4/3] overflow-hidden border-b border-ink/15 bg-ink">
                  <img
                    src={IMAGE_MAP[project.imageKey] || bimImg}
                    alt={project.title}
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.04]"
                    loading="lazy"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-[4px] border border-canvas/20 bg-ink/85 px-3 py-1 text-[12px] font-medium uppercase tracking-[0.1em] text-canvas backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 bg-cyan-brand" aria-hidden="true" />
                    {project.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-display text-[20px] font-bold leading-snug text-ink">{project.title}</h3>
                  <p className="mt-2 line-clamp-2 text-meta text-ink/70">{project.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-[4px] border border-ink/15 px-2 py-0.5 text-[12px] font-medium text-ink/60">{tag}</span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center gap-2 text-[14px] font-bold text-ink/60 group-hover:text-ink transition-colors">
                    <span>View Details</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <p className="mt-8 rounded-[4px] border border-ink/10 bg-ink/[0.025] px-5 py-3 text-meta text-ink/60">
            These are illustrative sample entries. Add actual project references in <code className="rounded-[4px] bg-ink/[0.06] px-1.5 py-0.5 text-[13px]">src/data/content.js</code> under <code className="rounded-[4px] bg-ink/[0.06] px-1.5 py-0.5 text-[13px]">PORTFOLIO_PROJECTS</code>.
          </p>
        </Reveal>
      </div>

      {/* Project detail modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={(e) => { if (e.target === e.currentTarget) setSelectedProject(null); }}
        >
          <div className="absolute inset-0 bg-ink/80 backdrop-blur-[2px]" onClick={() => setSelectedProject(null)} aria-hidden="true" />
          <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[4px] border border-ink/20 bg-canvas text-ink shadow-2xl">
            <div className="flex items-start justify-between gap-6 border-b border-ink/10 p-6 sm:p-8">
              <div>
                <div className="mb-3 flex items-center gap-2.5 text-meta font-medium uppercase tracking-[0.12em] text-ink/70">
                  <span className="inline-block h-2 w-2 bg-cyan-brand" aria-hidden="true" />
                  {selectedProject.category}
                </div>
                <h3 id="project-modal-title" className="font-display text-2xl font-bold leading-tight text-ink sm:text-3xl">{selectedProject.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-ink/15 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
                aria-label="Close project detail"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="border-b border-ink/10 bg-ink">
              <img
                src={IMAGE_MAP[selectedProject.imageKey] || bimImg}
                alt={selectedProject.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            <div className="space-y-5 p-6 sm:p-8">
              <p className="text-secondary-copy text-ink/80">{selectedProject.description}</p>
              <div className="flex flex-wrap gap-2">
                {selectedProject.tags.map((tag) => (
                  <span key={tag} className="inline-flex items-center gap-1.5 rounded-[4px] border border-ink/15 px-3 py-1 text-[13px] font-medium text-ink/70">
                    <Check className="h-3 w-3 text-cyan-brand" />
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-col gap-3 border-t border-ink/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => { setSelectedProject(null); if (onInquire) onInquire(`Inquiry about: ${selectedProject.title}`); }}
                  className="btn-primary w-full sm:w-auto"
                >
                  Inquire About This Project
                </button>
                <button type="button" onClick={() => setSelectedProject(null)} className="btn-secondary w-full sm:w-auto">Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
