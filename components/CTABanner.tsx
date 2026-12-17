import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import Reveal from '../Reveal';
import { CONTACT, DEFAULT_WHATSAPP_MESSAGE, HOURS, telHref, whatsappHref } from '../siteConfig';

interface Props {
  title?: string;
  text?: string;
  /** quote form pre-selects this service (an id from services.ts) */
  serviceId?: string;
}

// The closing call-to-action band: quote, WhatsApp and call, on a moving
// navy background.
const CTABanner = ({
  title = 'Ready to calibrate with confidence?',
  text = 'Tell us what you need calibrated. We reply with a quote, on-site or in our Lahore lab.',
  serviceId,
}: Props) => (
  <section className="section relative overflow-hidden bg-brand-950 text-white" aria-labelledby="cta-title">
    <div className="absolute inset-0 bg-grid-light mask-fade" aria-hidden="true" />
    <div className="absolute -left-32 -top-32 h-[28rem] w-[28rem] rounded-full bg-brand-600/40 blur-3xl animate-aurora" aria-hidden="true" />
    <div className="absolute -bottom-40 -right-24 h-[30rem] w-[30rem] rounded-full bg-accent-600/30 blur-3xl animate-aurora-slow" aria-hidden="true" />
    <div className="container-site relative">
      <Reveal variant="zoom" className="mx-auto max-w-3xl text-center">
        <h2 id="cta-title" className="h-section text-white">
          {title}
        </h2>
        <p className="lead mt-5 text-brand-100">{text}</p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link to={`/contact${serviceId ? `?service=${serviceId}` : ''}#quote`} className="btn-accent btn-shine text-lg px-8 py-4">
            Get a Quote <ArrowRight size={20} aria-hidden="true" />
          </Link>
          <a href={whatsappHref(DEFAULT_WHATSAPP_MESSAGE)} target="_blank" rel="noopener noreferrer" className="btn-whatsapp text-lg px-8 py-4">
            <FaWhatsapp size={20} aria-hidden="true" /> WhatsApp us
          </a>
          <a href={telHref} className="btn-ghost-light text-lg px-8 py-4">
            <Phone size={18} aria-hidden="true" /> {CONTACT.phoneDisplay}
          </a>
        </div>
        <p className="mt-6 text-sm text-brand-200">{HOURS.summary}</p>
      </Reveal>
    </div>
  </section>
);

export default CTABanner;
