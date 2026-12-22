import { useState } from 'react';
import { Download, FileText, Mail } from 'lucide-react';
import { BRAND, BROCHURE, CONTACT_CONTENT } from '../data/content.js';
import { Reveal } from './Reveal.jsx';

export function BrochureDownload() {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownload = async (e) => {
    // Check if the file actually exists before triggering download
    try {
      const res = await fetch(BROCHURE.path, { method: 'HEAD' });
      if (!res.ok) {
        // File not found — prevent default and show email fallback
        e.preventDefault();
        setDownloaded('unavailable');
        return;
      }
      setDownloaded('success');
    } catch {
      e.preventDefault();
      setDownloaded('unavailable');
    }
  };

  return (
    <section
      className="relative border-b border-ink/10 bg-canvas py-14 sm:py-16"
      aria-label="Company brochure download"
    >
      <div className="container-site">
        <Reveal>
          <div className="flex flex-col items-start gap-6 rounded-[4px] border border-ink bg-ink p-8 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            {/* Left: info */}
            <div className="flex items-start gap-5">
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[4px] border border-canvas/20 bg-canvas/[0.06] text-cyan-brand">
                <FileText className="h-6 w-6" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-canvas">
                  Company Brochure
                </h3>
                <p className="mt-1 text-meta text-canvas/70">
                  Download an overview of {BRAND.legalName}'s services,
                  consultancy offerings, and training programs.
                </p>

                {/* Success state */}
                {downloaded === 'success' && (
                  <p className="mt-2 text-[13px] font-medium text-cyan-brand">
                    ✓ Download started. Check your downloads folder.
                  </p>
                )}

                {/* Unavailable state */}
                {downloaded === 'unavailable' && (
                  <div className="mt-3 rounded-[4px] border border-canvas/20 bg-canvas/[0.06] px-4 py-3">
                    <p className="text-[13px] font-medium text-canvas/90">
                      Brochure PDF not yet uploaded.
                    </p>
                    <p className="mt-1 text-[12px] text-canvas/55">
                      Request it directly by email and we'll send it to you.
                    </p>
                    <a
                      href={`mailto:${CONTACT_CONTENT.email}?subject=Brochure%20Request&body=Hello%2C%20I%20would%20like%20to%20receive%20the%20Roshani%20Technologies%20company%20brochure.`}
                      className="mt-2 inline-flex items-center gap-2 text-[13px] font-bold text-cyan-brand underline decoration-cyan-brand underline-offset-4 hover:text-canvas transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Request via email
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Right: download button */}
            <a
              href={BROCHURE.path}
              download="Roshani-Technologies-Brochure.pdf"
              onClick={handleDownload}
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
