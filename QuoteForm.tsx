import React, { useEffect, useRef, useState } from 'react';
import { Calendar, CheckCircle, AlertCircle } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { SERVICES } from './services';
import { PAGES } from './pages';
import { trackEvent } from './analytics';
import { CONTACT, whatsappHref, mailtoHref, telHref, DEFAULT_WHATSAPP_MESSAGE, QUOTE_FORM_ENDPOINT } from './siteConfig';

// Where quote requests are sent: DLEC's Formspree form from siteConfig.ts.
// VITE_QUOTE_FORM_ENDPOINT (Vercel env var or .env.local) overrides it if set.
// If both are empty the form still works: it opens WhatsApp with the request
// filled in, so no lead is lost.
const QUOTE_ENDPOINT =
  (import.meta.env.VITE_QUOTE_FORM_ENDPOINT as string | undefined)?.trim() || QUOTE_FORM_ENDPOINT;

type Status = 'idle' | 'submitting' | 'success' | 'error' | 'whatsapp';

interface QuoteData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  serviceType: string;
  urgency: string;
  message: string;
}

const SERVICE_TYPES = [
  { value: 'on-site', label: 'On-Site Calibration' },
  { value: 'lab', label: 'Laboratory Calibration' },
  { value: 'either', label: 'Either / Not sure' },
];

const URGENCY = [
  { value: 'standard', label: 'Standard (1–2 weeks)' },
  { value: 'expedited', label: 'Expedited (3–5 days)' },
  { value: 'urgent', label: 'Urgent (24–48 hours)' },
];

const labelFor = (list: { value: string; label: string }[], value: string) =>
  list.find((o) => o.value === value)?.label || value;

const serviceName = (id: string) => {
  if (id === 'multiple') return 'Multiple services';
  if (id === 'other') return 'Other';
  return SERVICES.find((s) => s.id === id)?.name || id;
};

const buildWhatsappMessage = (d: Partial<QuoteData>) => {
  const lines = [
    'Hello DLEC, I would like a calibration quote.',
    d.firstName || d.lastName ? `Name: ${[d.firstName, d.lastName].filter(Boolean).join(' ')}` : '',
    d.company ? `Company: ${d.company}` : '',
    d.service ? `Service: ${serviceName(d.service)}` : '',
    d.serviceType ? `Type: ${labelFor(SERVICE_TYPES, d.serviceType)}` : '',
    d.urgency ? `Urgency: ${labelFor(URGENCY, d.urgency)}` : '',
    d.message ? `Details: ${d.message}` : '',
  ];
  return lines.filter(Boolean).join('\n');
};

const inputClass =
  'w-full px-4 py-3 border border-gray-300 rounded-xl bg-white transition-shadow focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-100';
const labelClass = 'block text-sm font-medium text-gray-700 mb-1';

const QuoteForm: React.FC<{ defaultService?: string }> = ({ defaultService = '' }) => {
  const [status, setStatus] = useState<Status>('idle');
  const [lastData, setLastData] = useState<Partial<QuoteData>>({});
  const serviceRef = useRef<HTMLSelectElement>(null);

  // Phase 3: "Get a Quote" buttons on service pages link to
  // /contact?service=<id>#quote. Pre-select that service after the page has
  // loaded (not during render, so the prerendered HTML stays the same).
  useEffect(() => {
    const id = new URLSearchParams(window.location.search).get('service');
    const select = serviceRef.current;
    if (id && select && !select.value && SERVICES.some((s) => s.id === id)) select.value = id;
  }, []);

  const readForm = (form: HTMLFormElement): QuoteData => {
    const fd = new FormData(form);
    const get = (k: string) => String(fd.get(k) ?? '').trim();
    return {
      firstName: get('firstName'),
      lastName: get('lastName'),
      email: get('email'),
      phone: get('phone'),
      company: get('company'),
      service: get('service'),
      serviceType: get('serviceType'),
      urgency: get('urgency'),
      message: get('message'),
    };
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    // Honeypot: real people never see or fill this field.
    if (String(fd.get('_gotcha') ?? '') !== '') {
      setStatus('success');
      form.reset();
      return;
    }

    const data = readForm(form);
    setLastData(data);

    if (!QUOTE_ENDPOINT) {
      // No email endpoint configured yet: hand the request to WhatsApp instead.
      window.open(whatsappHref(buildWhatsappMessage(data)), '_blank', 'noopener,noreferrer');
      trackEvent('quote_form_submit', { service: data.service, method: 'whatsapp' });
      setStatus('whatsapp');
      return;
    }

    setStatus('submitting');
    try {
      const res = await fetch(QUOTE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...data,
          service: serviceName(data.service),
          serviceType: labelFor(SERVICE_TYPES, data.serviceType),
          urgency: labelFor(URGENCY, data.urgency),
          _subject: `Quote request: ${serviceName(data.service)} — ${data.company}`,
          _replyto: data.email,
          page: typeof window !== 'undefined' ? window.location.href : '',
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      trackEvent('quote_form_submit', { service: data.service, method: 'email' });
      setStatus('success');
      form.reset();
    } catch (err) {
      console.error('Quote form failed to send:', err);
      setStatus('error');
    }
  };

  if (status === 'success' || status === 'whatsapp') {
    return (
      <div className="rounded-xl border border-green-200 bg-green-50 p-8 text-center" role="status" aria-live="polite">
        <CheckCircle className="mx-auto mb-4 text-green-600" size={48} aria-hidden />
        <h3 className="text-2xl font-semibold text-gray-900 mb-2">
          {status === 'success' ? 'Thank you, your request was sent' : 'Your request is ready in WhatsApp'}
        </h3>
        <p className="text-gray-600 mb-6">
          {status === 'success'
            ? 'Our team will get back to you shortly with a quote.'
            : 'Press send in WhatsApp to deliver it to our team. If WhatsApp did not open, use the button below.'}
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {status === 'whatsapp' && (
            <a
              href={whatsappHref(buildWhatsappMessage(lastData))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700"
            >
              <FaWhatsapp size={18} /> Open WhatsApp
            </a>
          )}
          <button
            type="button"
            onClick={() => setStatus('idle')}
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold border border-gray-300 text-gray-700 hover:bg-gray-100"
          >
            Send another request
          </button>
        </div>
      </div>
    );
  }

  const submitting = status === 'submitting';

  return (
    <form className="space-y-6" onSubmit={handleSubmit} noValidate={false}>
      {status === 'error' && (
        <div className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800" role="alert">
          <AlertCircle size={20} className="mt-0.5 shrink-0" aria-hidden />
          <div>
            Sorry, your request could not be sent. Please try again, or reach us on{' '}
            <a className="underline font-medium" href={whatsappHref(buildWhatsappMessage(lastData))} target="_blank" rel="noopener noreferrer">
              WhatsApp
            </a>
            , at <a className="underline font-medium" href={telHref}>{CONTACT.phoneDisplay}</a> or{' '}
            <a className="underline font-medium" href={mailtoHref}>{CONTACT.email}</a>.
          </div>
        </div>
      )}

      {/* Honeypot field for spam bots (hidden from people and screen readers) */}
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label htmlFor="quote-website">Leave this field empty</label>
        <input id="quote-website" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="quote-firstName" className={labelClass}>First name *</label>
          <input id="quote-firstName" name="firstName" required type="text" autoComplete="given-name" placeholder="Enter your first name" className={inputClass} />
        </div>
        <div>
          <label htmlFor="quote-lastName" className={labelClass}>Last name *</label>
          <input id="quote-lastName" name="lastName" required type="text" autoComplete="family-name" placeholder="Enter your last name" className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="quote-email" className={labelClass}>Email *</label>
        <input id="quote-email" name="email" required type="email" autoComplete="email" placeholder="Enter your email address" className={inputClass} />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="quote-phone" className={labelClass}>Phone / WhatsApp</label>
          <input id="quote-phone" name="phone" type="tel" autoComplete="tel" placeholder="e.g. 0300-1234567" className={inputClass} />
        </div>
        <div>
          <label htmlFor="quote-company" className={labelClass}>Company *</label>
          <input id="quote-company" name="company" required type="text" autoComplete="organization" placeholder="Enter your company name" className={inputClass} />
        </div>
      </div>

      <div>
        <label htmlFor="quote-service" className={labelClass}>Service *</label>
        <select ref={serviceRef} id="quote-service" name="service" required defaultValue={defaultService} className={inputClass}>
          <option value="">Select a service</option>
          {SERVICES.map((s) => (
            <option key={s.id} value={s.id}>{s.name}</option>
          ))}
          <option value="multiple">Multiple Services</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="quote-serviceType" className={labelClass}>Service type *</label>
          <select id="quote-serviceType" name="serviceType" required defaultValue="" className={inputClass}>
            <option value="">Select service type</option>
            {SERVICE_TYPES.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="quote-urgency" className={labelClass}>How soon do you need it?</label>
          <select id="quote-urgency" name="urgency" defaultValue="standard" className={inputClass}>
            {URGENCY.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="quote-message" className={labelClass}>Your requirements *</label>
        <textarea id="quote-message" name="message" required rows={5} placeholder="Instruments, quantities, ranges, location…" className={inputClass}></textarea>
      </div>

      <div className="flex items-start gap-3">
        <input id="terms" type="checkbox" name="terms" required className="mt-1 w-4 h-4 text-brand-700 border-gray-300 rounded" />
        <label htmlFor="terms" className="text-sm text-gray-600">
          I agree to be contacted by DLEC about this request (see our{' '}
          <Link to={PAGES.privacy.path} className="text-brand-800 underline">Privacy Policy</Link>). *
        </label>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <button
          type="submit"
          disabled={submitting}
          className={`flex-1 bg-accent-600 text-white py-4 rounded-xl shadow-lg shadow-accent-600/25 font-semibold flex items-center justify-center gap-2 transition-all duration-200 ${
            submitting ? 'opacity-50 cursor-not-allowed' : 'hover:bg-accent-700 hover:-translate-y-0.5'
          }`}
        >
          <Calendar size={20} aria-hidden />
          {submitting ? 'Sending…' : 'Request Quote'}
        </button>
        <a
          href={whatsappHref(DEFAULT_WHATSAPP_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className="sm:w-auto bg-green-600 text-white px-6 py-4 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-green-700 transition-colors duration-200"
        >
          <FaWhatsapp size={20} aria-hidden /> Quote on WhatsApp
        </a>
      </div>

      <p className="text-sm text-gray-500 text-center">* Required fields.</p>
    </form>
  );
};

export default QuoteForm;
