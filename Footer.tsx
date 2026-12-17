import { sizeOf } from './imageAttrs';
import { Link } from 'react-router-dom';
import { FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import { Phone, Mail, MapPin, Clock, ShieldCheck, ArrowRight } from 'lucide-react';
import { PAGES } from './pages';
import { SERVICES } from './services';
import {
  COMPANY,
  CONTACT,
  HOURS,
  CERTIFICATIONS,
  DEFAULT_WHATSAPP_MESSAGE,
  telHref,
  tel2Href,
  mailtoHref,
  whatsappHref,
} from './siteConfig';

// Phase 3 footer: dark navy from the logo, readable contrast, four columns.
// Extra bottom padding on small screens leaves room for the mobile action bar.

const linkCls = 'text-brand-100/80 transition-colors hover:text-white';

const Footer = () => {
  const { street, city, country } = CONTACT.address;
  return (
    <footer className="relative overflow-hidden bg-brand-950 pb-24 text-sm text-brand-100 lg:pb-0">
      <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-40 mask-fade" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-24 top-0 h-72 w-72 rounded-full bg-brand-600/30 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-accent-600/20 blur-3xl" aria-hidden="true" />

      <div className="container-site relative py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.8fr_1.2fr]">
          {/* Brand */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3" aria-label="Direct Line Engineering Corporation, home">
              <span className="rounded-2xl bg-white p-1.5 shadow-lg">
                <img src="/images/dlec-logo.png" {...sizeOf('/images/dlec-logo')} alt="" className="h-14 w-auto object-contain" />
              </span>
              <span className="font-display text-lg font-bold leading-tight text-white">
                Direct Line Engineering
                <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-accent-400">Corporation</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm leading-relaxed text-brand-100/80">{COMPANY.tagline}</p>
            <ul className="mt-6 space-y-2">
              <li className="flex items-center gap-2 text-white">
                <ShieldCheck size={16} className="text-accent-400" aria-hidden="true" />
                {CERTIFICATIONS.held} certified
              </li>
              <li className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-400" aria-hidden="true" />
                {CERTIFICATIONS.inProgress} (in progress)
              </li>
              <li className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-brand-300" aria-hidden="true" />
                Traceable to {CERTIFICATIONS.traceability}
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.14em] text-white">Services</h2>
            <ul className="space-y-2">
              {SERVICES.map((s) => (
                <li key={s.path}>
                  <Link to={s.path} className={linkCls}>
                    {s.short}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.14em] text-white">Company</h2>
            <ul className="space-y-2">
              <li>
                <Link to="/" className={linkCls}>Home</Link>
              </li>
              <li>
                <Link to="/about" className={linkCls}>About</Link>
              </li>
              <li>
                <Link to="/contact" className={linkCls}>Contact</Link>
              </li>
              <li>
                <Link to="/contact#quote" className={linkCls}>Get a quote</Link>
              </li>
              <li>
                <Link to={PAGES.privacy.path} className={linkCls}>Privacy Policy</Link>
              </li>
              <li>
                <Link to={PAGES.terms.path} className={linkCls}>Terms of Use</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="mb-4 font-display text-sm font-semibold uppercase tracking-[0.14em] text-white">Contact</h2>
            <ul className="space-y-3">
              <li className="flex gap-3">
                <Phone size={16} className="mt-0.5 shrink-0 text-accent-400" aria-hidden="true" />
                <span>
                  <a href={telHref} className={linkCls}>{CONTACT.phoneDisplay}</a>
                  <span className="text-brand-100/50"> (also WhatsApp)</span>
                  <br />
                  <a href={tel2Href} className={linkCls}>{CONTACT.phone2Display}</a>
                </span>
              </li>
              <li className="flex gap-3">
                <Mail size={16} className="mt-0.5 shrink-0 text-accent-400" aria-hidden="true" />
                <a href={mailtoHref} className={linkCls + ' break-all'}>{CONTACT.email}</a>
              </li>
              <li className="flex gap-3">
                <MapPin size={16} className="mt-0.5 shrink-0 text-accent-400" aria-hidden="true" />
                <a href={CONTACT.mapsUrl} target="_blank" rel="noopener noreferrer" className={linkCls}>
                  {street}, {city}, {country}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock size={16} className="mt-0.5 shrink-0 text-accent-400" aria-hidden="true" />
                <span>
                  {HOURS.rows.map((r) => (
                    <span key={r.days} className="block">
                      {r.days}: {r.time}
                    </span>
                  ))}
                </span>
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={whatsappHref(DEFAULT_WHATSAPP_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:-translate-y-0.5 hover:bg-whatsapp"
                aria-label="Message DLEC on WhatsApp"
              >
                <FaWhatsapp size={18} />
              </a>
              <a
                href={CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:-translate-y-0.5 hover:bg-brand-500"
                aria-label="Visit DLEC on Facebook"
              >
                <FaFacebookF size={15} />
              </a>
              {CONTACT.linkedinUrl && (
                <a
                  href={CONTACT.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 items-center rounded-full bg-white/10 px-4 text-white transition-all hover:-translate-y-0.5 hover:bg-brand-500"
                >
                  LinkedIn
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-white/5 p-6 md:flex-row md:items-center">
          <p className="font-display text-lg font-semibold text-white">Need instruments calibrated? Tell us what you have.</p>
          <Link to="/contact#quote" className="btn-accent">
            Get a Quote <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-brand-100/60">
          <p>&copy; {new Date().getFullYear()} {COMPANY.name}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
