import { MapPin } from 'lucide-react';
import { ABOUT_CONTENT, BRAND } from '../data/content.js';
import aboutStudioImg from '../assets/about-studio.jpg';
import { Reveal } from './Reveal.jsx';

export function About() {
  return (
    <section
      id="about"
      className="relative border-b border-ink/10 bg-canvas py-20 sm:py-24 lg:py-28"
      aria-labelledby="about-heading"
    >
      <div className="container-site">
        {/* Eyebrow + Section heading */}
        <Reveal>
          <div className="mb-5 flex items-center gap-2.5 text-meta font-medium uppercase tracking-[0.14em] text-ink/70">
            <span className="h-2 w-2 bg-cyan-brand" aria-hidden="true" />
            <span>{ABOUT_CONTENT.eyebrow}</span>
          </div>
          <h2 id="about-heading" className="heading-section max-w-4xl text-ink">
            {ABOUT_CONTENT.heading}
          </h2>
        </Reveal>

        {/* Featured statement honoring 36px body reference token */}
        <Reveal delay={80}>
          <p className="body-statement mt-10 max-w-5xl border-l-2 border-cyan-brand pl-6 text-ink/90 sm:pl-8">
            {ABOUT_CONTENT.leadStatement}
          </p>
        </Reveal>

        {/* Two-column visual + company overview */}
        <div className="mt-14 grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Studio visual */}
          <Reveal delay={120} className="lg:col-span-6">
            <figure className="relative overflow-hidden rounded-[4px] border border-ink/15 bg-ink">
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={aboutStudioImg}
                  alt="Modern engineering and design consultancy studio environment with CAD workstations"
                  className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  loading="lazy"
                />
              </div>
              <figcaption className="flex items-center justify-between gap-4 border-t border-canvas/15 bg-ink px-5 py-3.5 text-meta text-canvas/85">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-cyan-brand" aria-hidden="true" />
                  <span>{BRAND.location}</span>
                </span>
                <span className="text-[12px] uppercase tracking-[0.12em] text-canvas/55">
                  Head Office
                </span>
              </figcaption>
            </figure>
          </Reveal>

          {/* Right: Copy + Mission / Vision */}
          <div className="flex flex-col gap-8 lg:col-span-6">
            <Reveal delay={160} className="space-y-4">
              <p className="text-secondary-copy text-ink/80">{ABOUT_CONTENT.paragraphs[0]}</p>
              <p className="rounded-[4px] border border-ink/10 bg-ink/[0.025] px-4 py-3 text-meta text-ink/65">
                {ABOUT_CONTENT.paragraphs[1]}
              </p>
            </Reveal>

            {/* Mission & Vision hairline blocks */}
            <Reveal delay={200} className="grid gap-6 border-t border-ink/15 pt-8 sm:grid-cols-2">
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-meta font-bold uppercase tracking-[0.1em] text-ink">
                  <span className="h-1.5 w-1.5 bg-cyan-brand" aria-hidden="true" />
                  <span>{ABOUT_CONTENT.mission.label}</span>
                </div>
                <p className="text-secondary-copy text-ink/75">{ABOUT_CONTENT.mission.text}</p>
              </div>

              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-meta font-bold uppercase tracking-[0.1em] text-ink">
                  <span className="h-1.5 w-1.5 bg-cyan-brand" aria-hidden="true" />
                  <span>{ABOUT_CONTENT.vision.label}</span>
                </div>
                <p className="text-secondary-copy text-ink/75">{ABOUT_CONTENT.vision.text}</p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Values + Verified Leadership */}
        <div className="mt-16 grid gap-12 border-t border-ink/15 pt-12 lg:grid-cols-12">
          <Reveal delay={80} className="lg:col-span-7">
            <h3 className="mb-6 font-display text-xl font-bold text-ink">Core Values</h3>
            <div className="grid gap-6 sm:grid-cols-3">
              {ABOUT_CONTENT.values.map((value, idx) => (
                <div
                  key={value.title}
                  className="flex flex-col gap-2 border-t border-ink/20 pt-4"
                >
                  <span className="text-meta font-bold text-ink/40">0{idx + 1}</span>
                  <h4 className="font-display text-[17px] font-bold text-ink">{value.title}</h4>
                  <p className="text-meta text-ink/70">{value.description}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={140} className="lg:col-span-5">
            <h3 className="mb-6 font-display text-xl font-bold text-ink">
              Leadership
              <span className="ml-2 text-meta font-normal text-ink/50">(Verified Directory)</span>
            </h3>
            <ul className="divide-y divide-ink/15 border-y border-ink/15">
              {ABOUT_CONTENT.leadership.map((leader) => (
                <li
                  key={leader.name}
                  className="flex items-center justify-between gap-4 py-3.5 text-[15px]"
                >
                  <span className="font-medium text-ink">{leader.name}</span>
                  <span className="text-meta text-ink/65">{leader.role}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
