import { useEffect, useRef } from 'react';
import { ArrowRight, Check, X } from 'lucide-react';

export function DetailModal({ item, onClose, onInquire }) {
  const closeButtonRef = useRef(null);
  const lastFocusedRef = useRef(null);

  useEffect(() => {
    if (!item) return;

    lastFocusedRef.current = document.activeElement;
    document.body.style.overflow = 'hidden';

    const timer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      if (lastFocusedRef.current instanceof HTMLElement) {
        lastFocusedRef.current.focus();
      }
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
    >
      <div
        className="absolute inset-0 bg-ink/80 backdrop-blur-[2px]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[4px] border border-ink/20 bg-canvas text-ink shadow-2xl">
        {/* Header bar */}
        <div className="flex items-start justify-between gap-6 border-b border-ink/10 p-6 sm:p-8">
          <div>
            <div className="mb-3 flex items-center gap-2.5 text-meta font-medium uppercase tracking-[0.12em] text-ink/70">
              <span className="inline-block h-2 w-2 bg-cyan-brand" aria-hidden="true" />
              {item.category || 'Offering Overview'}
            </div>
            <h3 id="detail-modal-title" className="font-display text-2xl font-bold leading-tight text-ink sm:text-3xl">
              {item.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-ink/15 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-canvas"
            aria-label="Close modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Optional image preview */}
        {item.image && (
          <div className="border-b border-ink/10 bg-ink">
            <img
              src={item.image}
              alt={item.imageAlt || item.title}
              className={`aspect-[16/9] w-full ${item.imageFit || 'object-cover'}`}
            />
          </div>
        )}

        {/* Body */}
        <div className="space-y-6 p-6 sm:p-8">
          <p className="text-secondary-copy text-ink/80">{item.fullDescription || item.description}</p>

          {item.highlights && item.highlights.length > 0 && (
            <div className="border-t border-ink/10 pt-6">
              <h4 className="mb-4 text-meta font-bold uppercase tracking-[0.1em] text-ink">
                Key Focus Areas
              </h4>
              <ul className="grid gap-3 sm:grid-cols-2">
                {item.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-[15px] leading-snug text-ink/85">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] bg-ink text-cyan-brand">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {item.note && (
            <div className="rounded-[4px] border border-ink/10 bg-ink/[0.03] px-4 py-3 text-meta text-ink/70">
              {item.note}
            </div>
          )}

          <div className="flex flex-col gap-3 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="button"
              onClick={() => onInquire(item.inquirySubject || item.title)}
              className="btn-primary w-full sm:w-auto"
            >
              <span>Inquire About This</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button type="button" onClick={onClose} className="btn-secondary w-full sm:w-auto">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
