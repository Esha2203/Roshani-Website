import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { BRAND, CONTACT_CONTENT } from '../data/content.js';
import { Reveal } from './Reveal.jsx';

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+]?[\d\s()-]{7,20}$/;

function validateForm(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your full name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name should be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (values.phone.trim() && !PHONE_PATTERN.test(values.phone.trim())) {
    errors.phone = 'Please enter a valid phone number (7–20 digits).';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a subject for your inquiry.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter your message.';
  } else if (values.message.trim().length < 15) {
    errors.message = 'Please include at least 15 characters so we can understand your request.';
  }

  return errors;
}

export function Contact({ prefillSubject }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitting' | 'success' | 'error'
  const [serverError, setServerError] = useState('');
  const [submissionResult, setSubmissionResult] = useState(null);
  const [lastDraft, setLastDraft] = useState(null);

  useEffect(() => {
    if (!prefillSubject) return;
    setFormData((prev) => ({ ...prev, subject: prefillSubject }));
    setErrors((prev) => ({ ...prev, subject: undefined }));
    setServerError('');
    setStatus('idle');
  }, [prefillSubject]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (status === 'error' || status === 'success') {
      setStatus('idle');
      setServerError('');
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setServerError('Please review the highlighted fields before submitting.');
      setStatus('error');
      const firstInvalidKey = Object.keys(validationErrors)[0];
      document.getElementById(`contact-${firstInvalidKey}`)?.focus();
      return;
    }

    setErrors({});
    setServerError('');
    setStatus('submitting');

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (payload.errors && typeof payload.errors === 'object') {
          setErrors(payload.errors);
          const firstKey = Object.keys(payload.errors)[0];
          if (firstKey) document.getElementById(`contact-${firstKey}`)?.focus();
        }
        setServerError(
          payload.error || 'Unable to submit your inquiry right now. Please try again.'
        );
        setStatus('error');
        return;
      }

      setLastDraft({ ...formData });
      setSubmissionResult(payload);
      setFormData(INITIAL_FORM);
      setStatus('success');
    } catch {
      setLastDraft({ ...formData });
      setServerError(
        'Could not reach the backend API server. Make sure the Node.js server is running (`npm run dev:server`), or email us directly using the link below.'
      );
      setStatus('error');
    }
  };

  const buildMailtoHref = () => {
    const draft = lastDraft || formData;
    if (!draft.name && !draft.subject && !draft.message) {
      return `mailto:${CONTACT_CONTENT.email}`;
    }

    const body = [
      draft.name ? `Name: ${draft.name}` : null,
      draft.email ? `Email: ${draft.email}` : null,
      draft.phone ? `Phone: ${draft.phone}` : null,
      '',
      draft.message || '',
    ]
      .filter((line) => line !== null)
      .join('\n');

    return `mailto:${CONTACT_CONTENT.email}?subject=${encodeURIComponent(
      draft.subject || 'Website Inquiry'
    )}&body=${encodeURIComponent(body)}`;
  };

  const inputBaseClass = (fieldName) =>
    `w-full rounded-[4px] border bg-canvas px-4 py-3 text-[15px] text-ink placeholder:text-ink/40 transition-colors focus:border-ink focus:outline-none focus:ring-2 focus:ring-cyan-brand ${
      errors[fieldName] ? 'border-ink ring-1 ring-ink' : 'border-ink/20 hover:border-ink/45'
    }`;

  return (
    <section
      id="contact"
      className="relative bg-canvas py-20 sm:py-24 lg:py-28"
      aria-labelledby="contact-heading"
    >
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Contact Info */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="mb-5 flex items-center gap-2.5 text-meta font-medium uppercase tracking-[0.14em] text-ink/70">
                <span className="h-2 w-2 bg-cyan-brand" aria-hidden="true" />
                <span>{CONTACT_CONTENT.eyebrow}</span>
              </div>
              <h2 id="contact-heading" className="heading-section text-ink">
                {CONTACT_CONTENT.heading}
              </h2>
              <p className="mt-5 text-secondary-copy text-ink/75">
                {CONTACT_CONTENT.description}
              </p>
            </Reveal>

            <Reveal delay={100} className="mt-10 space-y-6 border-t border-ink/15 pt-8">
              <div className="flex items-start gap-4">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-ink/15 bg-ink text-cyan-brand">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-meta font-bold uppercase tracking-[0.08em] text-ink">
                    Head Office
                  </h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink/80">
                    {CONTACT_CONTENT.address}
                  </p>
                  <p className="mt-1 text-[13px] text-ink/55">
                    {CONTACT_CONTENT.secondaryAddress}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-ink/15 bg-ink text-cyan-brand">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-meta font-bold uppercase tracking-[0.08em] text-ink">
                    Email
                  </h3>
                  <a
                    href={`mailto:${CONTACT_CONTENT.email}`}
                    className="mt-1 inline-block text-[15px] font-medium text-ink underline decoration-cyan-brand decoration-2 underline-offset-4 transition-colors hover:text-ink/70"
                  >
                    {CONTACT_CONTENT.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-ink/15 bg-ink text-cyan-brand">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-meta font-bold uppercase tracking-[0.08em] text-ink">
                    Phone &amp; Support
                  </h3>
                  <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[15px] text-ink/85">
                    {CONTACT_CONTENT.phones.map((phone) => (
                      <a
                        key={phone}
                        href={`tel:${phone.replace(/\s+/g, '')}`}
                        className="font-medium hover:underline hover:decoration-cyan-brand hover:decoration-2 hover:underline-offset-4"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                  <p className="mt-1 text-meta text-ink/60">
                    Support:{' '}
                    <a
                      href={`tel:${CONTACT_CONTENT.supportPhone.replace(/\s+/g, '')}`}
                      className="font-medium text-ink/80 hover:underline"
                    >
                      {CONTACT_CONTENT.supportPhone}
                    </a>
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <p className="mt-8 rounded-[4px] border border-ink/10 bg-ink/[0.025] px-4 py-3 text-meta text-ink/65">
                {CONTACT_CONTENT.sourceNote}
              </p>
            </Reveal>
          </div>

          {/* Right column: Inquiry Form connected to Node.js backend */}
          <div className="lg:col-span-7">
            <Reveal delay={80}>
              <div className="rounded-[4px] border border-ink/15 bg-canvas p-6 sm:p-8 lg:p-10">
                <div className="mb-6 flex flex-col gap-2 border-b border-ink/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="font-display text-2xl font-bold text-ink">Send an Inquiry</h3>
                  <span className="inline-flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.12em] text-ink/60">
                    <span className="h-2 w-2 bg-cyan-brand" aria-hidden="true" />
                    <span>API Connected</span>
                  </span>
                </div>

                {/* Error summary */}
                {status === 'error' && (
                  <div
                    role="alert"
                    className="mb-6 flex flex-col gap-3 rounded-[4px] border border-ink bg-ink/[0.04] p-4 text-[14px] text-ink"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                      <div>
                        <p className="font-bold">Could not complete submission.</p>
                        <p className="mt-0.5 text-ink/75">{serverError}</p>
                      </div>
                    </div>
                    {Object.keys(errors).length === 0 && (
                      <div>
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center gap-1.5 font-bold text-ink underline decoration-cyan-brand decoration-2 underline-offset-4 hover:text-ink/70"
                        >
                          <span>Send via email client instead</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                )}

                {/* Real Backend Confirmation State */}
                {status === 'success' && submissionResult && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mb-6 rounded-[4px] border border-ink bg-ink p-5 text-canvas"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-brand" aria-hidden="true" />
                      <div className="space-y-3">
                        <div>
                          <p className="font-display text-[17px] font-bold text-canvas">
                            Inquiry saved successfully.
                          </p>
                          <p className="mt-1 text-meta text-canvas/80">
                            Reference ID:{' '}
                            <span className="rounded-[4px] bg-cyan-brand px-2 py-0.5 font-mono text-[13px] font-bold text-ink">
                              {submissionResult.referenceId}
                            </span>
                          </p>
                          <p className="mt-2 text-meta text-canvas/70">
                            {submissionResult.storage === 'supabase'
                              ? 'Your inquiry was stored securely in Supabase.'
                              : 'Your inquiry was stored in the local backend store (add Supabase credentials in .env to save to Supabase).'}{' '}
                            {submissionResult.emailNotificationSent
                              ? 'An email notification has also been sent.'
                              : 'Optional SMTP email notifications are not yet configured.'}
                          </p>
                        </div>

                        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                          {!submissionResult.emailNotificationSent && (
                            <a href={buildMailtoHref()} className="btn-primary-on-dark text-[14px]">
                              <span>Also Open Email Client</span>
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              setSubmissionResult(null);
                              setLastDraft(null);
                              setStatus('idle');
                            }}
                            className="btn-secondary-on-dark text-[14px]"
                          >
                            Send Another Inquiry
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="mb-2 block text-meta font-bold text-ink">
                        Full Name <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Your full name"
                        className={inputBaseClass('name')}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-ink">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="mb-2 block text-meta font-bold text-ink">
                        Email Address <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="name@company.com"
                        className={inputBaseClass('email')}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-ink">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-phone" className="mb-2 block text-meta font-bold text-ink">
                        Phone Number <span className="font-normal text-ink/50">(Optional)</span>
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                        placeholder="+91 00000 00000"
                        className={inputBaseClass('phone')}
                      />
                      {errors.phone && (
                        <p id="contact-phone-error" className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-ink">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-subject" className="mb-2 block text-meta font-bold text-ink">
                        Subject <span aria-hidden="true">*</span>
                      </label>
                      <input
                        id="contact-subject"
                        name="subject"
                        type="text"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        aria-invalid={Boolean(errors.subject)}
                        aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                        placeholder="Software, consultancy, or training"
                        className={inputBaseClass('subject')}
                      />
                      {errors.subject && (
                        <p id="contact-subject-error" className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-ink">
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.subject}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="mb-2 block text-meta font-bold text-ink">
                      Message <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder={`Tell us how ${BRAND.legalName} can support your team or project...`}
                      className={`${inputBaseClass('message')} resize-y`}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="mt-1.5 flex items-center gap-1.5 text-[13px] font-medium text-ink">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{status === 'submitting' ? 'Submitting...' : 'Submit Inquiry'}</span>
                    </button>

                    <p className="text-[13px] text-ink/55">{CONTACT_CONTENT.formNotice}</p>
                  </div>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
