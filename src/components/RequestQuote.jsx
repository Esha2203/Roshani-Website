import { useState } from 'react';
import { AlertCircle, CheckCircle2, FileText, Send } from 'lucide-react';
import { SERVICES } from '../data/content.js';
import { Reveal } from './Reveal.jsx';

const BUDGET_RANGES = [
  'Under ₹50,000',
  '₹50,000 – ₹1,00,000',
  '₹1,00,000 – ₹5,00,000',
  '₹5,00,000 – ₹10,00,000',
  'Above ₹10,00,000',
  'To be discussed',
];

const INITIAL = { name: '', email: '', phone: '', company: '', serviceCategory: '', projectDescription: '', budgetRange: '', timeline: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+]?[\d\s()-]{7,20}$/;

function validate(v) {
  const e = {};
  if (!v.name.trim() || v.name.trim().length < 2) e.name = 'Please enter your full name (at least 2 characters).';
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (v.phone.trim() && !PHONE_RE.test(v.phone.trim())) e.phone = 'Please enter a valid phone number.';
  if (!v.serviceCategory) e.serviceCategory = 'Please select a service category.';
  if (!v.projectDescription.trim() || v.projectDescription.trim().length < 20) e.projectDescription = 'Please describe your project (at least 20 characters).';
  return e;
}

export function RequestQuote() {
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [result, setResult] = useState(null);
  const [serverError, setServerError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name]) setErrors((p) => ({ ...p, [name]: undefined }));
    if (status === 'error' || status === 'success') { setStatus('idle'); setServerError(''); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      setServerError('Please review the highlighted fields.');
      setStatus('error');
      return;
    }
    setErrors({});
    setServerError('');
    setStatus('submitting');

    // Build a subject and message that maps to the existing inquiry schema
    const subject = `Quote Request: ${form.serviceCategory}`;
    const message = [
      form.company ? `Company: ${form.company}` : null,
      `Service: ${form.serviceCategory}`,
      form.budgetRange ? `Budget range: ${form.budgetRange}` : null,
      form.timeline ? `Timeline: ${form.timeline}` : null,
      '',
      'Project description:',
      form.projectDescription,
    ].filter((l) => l !== null).join('\n');

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, phone: form.phone, subject, message }),
      });
      const payload = await res.json().catch(() => ({}));
      if (!res.ok) {
        if (payload.errors) setErrors(payload.errors);
        setServerError(payload.error || 'Unable to submit. Please try again.');
        setStatus('error');
        return;
      }
      setResult(payload);
      setForm(INITIAL);
      setStatus('success');
    } catch {
      setServerError('Could not reach the server. Please try contacting us directly by email or phone.');
      setStatus('error');
    }
  };

  const inputCls = (field) =>
    `w-full rounded-[4px] border bg-canvas px-4 py-3 text-[15px] text-ink placeholder:text-ink/40 transition-colors focus:border-ink focus:outline-none focus:ring-2 focus:ring-cyan-brand ${
      errors[field] ? 'border-ink ring-1 ring-ink' : 'border-ink/20 hover:border-ink/45'
    }`;

  return (
    <section id="quote" className="relative border-b border-ink/10 bg-ink py-20 text-canvas sm:py-24 lg:py-28" aria-labelledby="quote-heading">
      <div className="grid-hairlines-dark pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="container-site relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <div className="mb-5 flex items-center gap-2.5 text-meta font-medium uppercase tracking-[0.14em] text-canvas/75">
              <span className="h-2 w-2 bg-cyan-brand" aria-hidden="true" />
              <span>Request a Quote</span>
            </div>
            <h2 id="quote-heading" className="heading-section text-canvas">
              Tell us about your project.
            </h2>
            <p className="mt-5 text-secondary-copy text-canvas/70">
              Fill in the form with your project details and service requirements. We will review your request and get back to you with a tailored proposal.
            </p>
            <div className="mt-8 space-y-4 rounded-[4px] border border-canvas/15 bg-canvas/[0.04] p-6">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[4px] border border-canvas/20 text-cyan-brand">
                  <FileText className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-bold text-canvas text-[15px]">What happens next?</p>
                  <p className="mt-1 text-meta text-canvas/70">We review your request within 1–2 business days and schedule a brief call to discuss scope and timeline before preparing a proposal.</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80} className="lg:col-span-7">
            <div className="rounded-[4px] border border-canvas/20 bg-canvas p-6 text-ink sm:p-8 lg:p-10">
              <div className="mb-6 flex items-center justify-between border-b border-ink/10 pb-5">
                <h3 className="font-display text-2xl font-bold text-ink">Quote Request Form</h3>
                <span className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.12em] text-ink/60">
                  <span className="h-2 w-2 bg-cyan-brand" aria-hidden="true" />
                  Secure
                </span>
              </div>

              {status === 'error' && serverError && (
                <div role="alert" className="mb-5 flex items-start gap-3 rounded-[4px] border border-ink bg-ink/[0.04] p-4 text-[14px] text-ink">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                  <span>{serverError}</span>
                </div>
              )}

              {status === 'success' && result && (
                <div role="status" aria-live="polite" className="mb-5 rounded-[4px] border border-ink bg-ink p-5 text-canvas">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-brand" />
                    <div className="space-y-2">
                      <p className="font-display text-[17px] font-bold text-canvas">Quote request received.</p>
                      <p className="text-meta text-canvas/80">
                        Reference ID:{' '}
                        <span className="rounded-[4px] bg-cyan-brand px-2 py-0.5 font-mono text-[13px] font-bold text-ink">{result.referenceId}</span>
                      </p>
                      <p className="text-meta text-canvas/70">We will review your request and contact you within 1–2 business days.</p>
                      <button type="button" onClick={() => { setResult(null); setStatus('idle'); }} className="btn-secondary-on-dark mt-2 text-[14px]">
                        Submit Another Request
                      </button>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="quote-name" className="mb-2 block text-meta font-bold text-ink">Full Name *</label>
                    <input id="quote-name" name="name" type="text" autoComplete="name" required value={form.name} onChange={handleChange} placeholder="Your full name" aria-invalid={Boolean(errors.name)} className={inputCls('name')} />
                    {errors.name && <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-ink"><AlertCircle className="h-3.5 w-3.5 shrink-0" />{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="quote-email" className="mb-2 block text-meta font-bold text-ink">Email Address *</label>
                    <input id="quote-email" name="email" type="email" autoComplete="email" required value={form.email} onChange={handleChange} placeholder="name@company.com" aria-invalid={Boolean(errors.email)} className={inputCls('email')} />
                    {errors.email && <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-ink"><AlertCircle className="h-3.5 w-3.5 shrink-0" />{errors.email}</p>}
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="quote-phone" className="mb-2 block text-meta font-bold text-ink">Phone <span className="font-normal text-ink/50">(Optional)</span></label>
                    <input id="quote-phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={handleChange} placeholder="+91 00000 00000" aria-invalid={Boolean(errors.phone)} className={inputCls('phone')} />
                    {errors.phone && <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-ink"><AlertCircle className="h-3.5 w-3.5 shrink-0" />{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="quote-company" className="mb-2 block text-meta font-bold text-ink">Company / Organisation <span className="font-normal text-ink/50">(Optional)</span></label>
                    <input id="quote-company" name="company" type="text" value={form.company} onChange={handleChange} placeholder="Your company name" className={inputCls('company')} />
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="quote-service" className="mb-2 block text-meta font-bold text-ink">Service Category *</label>
                    <select id="quote-service" name="serviceCategory" required value={form.serviceCategory} onChange={handleChange} aria-invalid={Boolean(errors.serviceCategory)} className={inputCls('serviceCategory')}>
                      <option value="">Select a service…</option>
                      {SERVICES.map((s) => <option key={s.id} value={s.title}>{s.title}</option>)}
                    </select>
                    {errors.serviceCategory && <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-ink"><AlertCircle className="h-3.5 w-3.5 shrink-0" />{errors.serviceCategory}</p>}
                  </div>
                  <div>
                    <label htmlFor="quote-budget" className="mb-2 block text-meta font-bold text-ink">Budget Range <span className="font-normal text-ink/50">(Optional)</span></label>
                    <select id="quote-budget" name="budgetRange" value={form.budgetRange} onChange={handleChange} className={inputCls('budgetRange')}>
                      <option value="">Select a range…</option>
                      {BUDGET_RANGES.map((r) => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="quote-timeline" className="mb-2 block text-meta font-bold text-ink">Expected Timeline <span className="font-normal text-ink/50">(Optional)</span></label>
                  <input id="quote-timeline" name="timeline" type="text" value={form.timeline} onChange={handleChange} placeholder="e.g. 3 months, Q2 2025, ASAP" className={inputCls('timeline')} />
                </div>
                <div>
                  <label htmlFor="quote-description" className="mb-2 block text-meta font-bold text-ink">Project Description *</label>
                  <textarea id="quote-description" name="projectDescription" rows={5} required value={form.projectDescription} onChange={handleChange} placeholder="Describe your project, team size, software requirements, and any specific goals…" aria-invalid={Boolean(errors.projectDescription)} className={`${inputCls('projectDescription')} resize-y`} />
                  {errors.projectDescription && <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-ink"><AlertCircle className="h-3.5 w-3.5 shrink-0" />{errors.projectDescription}</p>}
                </div>
                <div className="flex items-center justify-between gap-4 pt-2">
                  <button type="submit" disabled={status === 'submitting'} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
                    <Send className="h-4 w-4" />
                    {status === 'submitting' ? 'Submitting…' : 'Submit Quote Request'}
                  </button>
                  <p className="hidden text-[13px] text-ink/55 sm:block">Validated and stored securely.</p>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
