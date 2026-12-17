import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BadgeCheck, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import type { LucideIcon } from 'lucide-react';
import { HERO_IMG } from '../imageAttrs';
import { CERTIFICATIONS, DEFAULT_WHATSAPP_MESSAGE, telHref, whatsappHref } from '../siteConfig';

const d = (s: number) => ({ animationDelay: `${s}s` });

interface Props {
  icon?: LucideIcon;
  eyebrow?: string;
  /** plain part of the title */
  title: ReactNode;
  /** highlighted part, shown in the brand colour */
  highlight?: ReactNode;
  description: ReactNode;
  image?: { src: string; alt: string };
  /** service id from services.ts: the quote form opens with it selected */
  serviceId?: string;
  /** WhatsApp message; defaults to the general one */
  whatsappMessage?: string;
  /** hide the three buttons (e.g. the Contact page, which has the form) */
  hideActions?: boolean;
  children?: ReactNode;
}

// The hero at the top of service and inner pages: one layout, one set of
// buttons (quote, WhatsApp, call) and one colour, replacing the per-page
// colours and doubled icons of 2.0. Entrances are CSS so text shows at once.
const PageHero = ({
  icon: Icon,
  eyebrow = 'Calibration services',
  title,
  highlight,
  description,
  image,
  serviceId,
  whatsappMessage = DEFAULT_WHATSAPP_MESSAGE,
  hideActions,
  children,
}: Props) => (
  <section className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white pb-20 pt-16 md:pb-24 md:pt-20">
    <div className="absolute inset-0 bg-grid mask-fade" aria-hidden="true" />
    <div className="absolute -right-32 -top-32 h-[30rem] w-[30rem] rounded-full bg-brand-200/40 blur-3xl animate-aurora" aria-hidden="true" />

    <div className={`container-site relative grid items-center gap-12 ${image ? 'lg:grid-cols-2' : ''}`}>
      <div className={image ? '' : 'mx-auto max-w-3xl text-center'}>
        <div className={`mb-6 flex items-center gap-4 animate-rise-in ${image ? '' : 'justify-center'}`} style={d(0)}>
          {Icon && (
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-700 text-white shadow-lg">
              <Icon size={28} strokeWidth={1.75} aria-hidden="true" />
            </span>
          )}
          <span className="eyebrow">{eyebrow}</span>
        </div>
        <h1 className="h-display text-4xl md:text-5xl lg:text-[3.4rem] animate-rise-in" style={d(0.08)}>
          {title} {highlight && <span className="text-brand-700">{highlight}</span>}
        </h1>
        <p className={`lead mt-6 animate-rise-in ${image ? '' : 'mx-auto'}`} style={d(0.2)}>
          {description}
        </p>
        {!hideActions && (
          <div className={`mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap animate-rise-in ${image ? '' : 'justify-center'}`} style={d(0.32)}>
            <Link to={`/contact${serviceId ? `?service=${serviceId}` : ''}#quote`} className="btn-accent btn-shine">
              Get a Quote <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <a href={whatsappHref(whatsappMessage)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <FaWhatsapp size={18} aria-hidden="true" /> WhatsApp
            </a>
            <a href={telHref} className="btn-outline">
              <Phone size={18} aria-hidden="true" /> Call Now
            </a>
          </div>
        )}
        {children}
      </div>

      {image && (
        <div className="relative animate-zoom-soft" style={d(0.1)}>
          <div className="absolute -inset-3 rotate-2 rounded-[2rem] bg-gradient-to-br from-brand-600 to-brand-900 opacity-90" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[1.75rem] shadow-2xl ring-1 ring-black/5">
            <img {...HERO_IMG} src={image.src} alt={image.alt} className="h-72 w-full object-cover sm:h-96 lg:h-[26rem]" />
          </div>
          <div className="absolute -bottom-5 left-6 flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-brand-900 shadow-lift ring-1 ring-brand-100 animate-rise-in" style={d(0.6)}>
            <BadgeCheck size={18} className="text-accent-600" aria-hidden="true" />
            Traceable to {CERTIFICATIONS.traceability}
          </div>
        </div>
      )}
    </div>
  </section>
);

export default PageHero;
