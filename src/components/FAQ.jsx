import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQS } from '../data/content.js';
import { Reveal } from './Reveal.jsx';

export function FAQ() {
  const [openId, setOpenId] = useState(null);

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <section id="faq" className="relative border-b border-ink/10 bg-canvas py-20 sm:py-24 lg:py-28" aria-labelledby="faq-heading">
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <div className="mb-5 flex items-center gap-2.5 text-meta font-medium uppercase tracking-[0.14em] text-ink/70">
              <span className="h-2 w-2 bg-cyan-brand" aria-hidden="true" />
              <span>FAQ</span>
            </div>
            <h2 id="faq-heading" className="heading-section text-ink">
              Frequently asked questions.
            </h2>
            <p className="mt-5 text-secondary-copy text-ink/70">
              Can't find what you're looking for? Send us an inquiry and we'll respond promptly.
            </p>
            <a href="#contact" className="btn-primary mt-8 inline-flex">Ask a Question</a>
          </Reveal>

          <div className="lg:col-span-8">
            <dl className="divide-y divide-ink/10 border-y border-ink/10">
              {FAQS.map((faq, idx) => {
                const isOpen = openId === faq.id;
                return (
                  <Reveal key={faq.id} delay={idx * 40}>
                    <div>
                      <dt>
                        <button
                          type="button"
                          onClick={() => toggle(faq.id)}
                          aria-expanded={isOpen}
                          aria-controls={`faq-answer-${faq.id}`}
                          className="flex w-full items-start justify-between gap-4 py-5 text-left text-[16px] font-bold text-ink transition-colors hover:text-ink/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-brand"
                        >
                          <span>{faq.q}</span>
                          <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[4px] border border-ink/20 transition-colors hover:border-ink">
                            {isOpen
                              ? <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                              : <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            }
                          </span>
                        </button>
                      </dt>
                      <dd
                        id={`faq-answer-${faq.id}`}
                        className={`overflow-hidden text-secondary-copy text-ink/75 transition-all duration-300 ${isOpen ? 'max-h-96 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}
                        aria-hidden={!isOpen}
                      >
                        {faq.a}
                      </dd>
                    </div>
                  </Reveal>
                );
              })}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
