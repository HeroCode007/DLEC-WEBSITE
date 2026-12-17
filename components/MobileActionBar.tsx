import { Link, useLocation } from 'react-router-dom';
import { Phone, FileText } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { DEFAULT_WHATSAPP_MESSAGE, telHref, whatsappHref } from '../siteConfig';

// Phase 3: a sticky bar on phones and tablets with the three ways to reach
// DLEC. Hidden on large screens, where the header carries the same actions.
const MobileActionBar = () => {
  const { pathname } = useLocation();
  const onContact = pathname === '/contact';
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white/95 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-8px_30px_-12px_rgb(18_24_54/0.25)] backdrop-blur-lg lg:hidden"
    >
      <ul className="mx-auto grid max-w-md grid-cols-3 gap-2 text-xs font-semibold">
        <li>
          <a href={telHref} className="flex flex-col items-center gap-1 rounded-xl py-1.5 text-brand-800 active:bg-brand-50">
            <Phone size={20} aria-hidden="true" />
            Call
          </a>
        </li>
        <li>
          <a
            href={whatsappHref(DEFAULT_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1 rounded-xl py-1.5 text-whatsapp active:bg-emerald-50"
          >
            <FaWhatsapp size={20} aria-hidden="true" />
            WhatsApp
          </a>
        </li>
        <li>
          <Link
            to={onContact ? '#quote' : '/contact#quote'}
            className="flex flex-col items-center gap-1 rounded-xl bg-accent-600 py-1.5 text-white active:bg-accent-700"
          >
            <FileText size={20} aria-hidden="true" />
            Get a Quote
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default MobileActionBar;
