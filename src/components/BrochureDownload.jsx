import { Download, FileText } from 'lucide-react';
import { BRAND, BROCHURE } from '../data/content.js';
import { Reveal } from './Reveal.jsx';

export function BrochureDownload() {
  return (
    <section className="relative border-b border-ink/10 bg-canvas py-14 sm:py-16" aria-label="Company brochure download">
      <div className="container-site">
        <Reveal>
          <div className="flex flex-col items-start gap-6 rounded-[4px] border border-ink bg-ink p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div className="flex items-start gap-5">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[4px] border border-canvas/20 bg-canvas/[0.06] text-cyan-brand">
                <FileText className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-canvas">Company Brochure</h3>
                <p className="mt-1 text-meta text-canvas/70">
                  Download an overview of {BRAND.legalName}'s services, consultancy offerings, and training programs.
                </p>
                <p className="mt-1 text-[12px] text-canvas/40">{BROCHURE.note}</p>
              </div>
            </div>
            <a
              href={BROCHURE.path}
              download
              className="btn-primary-on-dark shrink-0 w-full sm:w-auto"
              aria-label={BROCHURE.label}
            >
              <Download className="h-4 w-4" />
              {BROCHURE.label}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
