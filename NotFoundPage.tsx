import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import { Home, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { SERVICES } from './services';
import { CONTACT, telHref, whatsappHref, DEFAULT_WHATSAPP_MESSAGE } from './siteConfig';

const NotFoundPage = () => {
  return (
    <div className="pt-32 pb-20 bg-gray-50 min-h-[70vh]">
      <Helmet>
        <title>Page Not Found | DLEC Calibration Services</title>
        <meta name="robots" content="noindex" />
      </Helmet>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-sm font-semibold tracking-widest text-blue-700 uppercase mb-3">Error 404</p>
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">We couldn't find that page</h1>
        <p className="text-lg text-gray-600 mb-8">
          The link may be old or mistyped. You can go back to the homepage, pick a service below, or contact us directly.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800"
          >
            <Home size={18} aria-hidden /> Go to homepage
          </Link>
          <a
            href={telHref}
            className="inline-flex items-center justify-center gap-2 border border-blue-700 text-blue-700 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50"
          >
            <Phone size={18} aria-hidden /> Call {CONTACT.phoneDisplay}
          </a>
          <a
            href={whatsappHref(DEFAULT_WHATSAPP_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700"
          >
            <FaWhatsapp size={18} aria-hidden /> WhatsApp
          </a>
        </div>

        <h2 className="text-xl font-semibold text-gray-900 mb-4">Our calibration services</h2>
        <ul className="grid sm:grid-cols-2 gap-2 text-left">
          {SERVICES.map((s) => (
            <li key={s.path}>
              <Link to={s.path} className="block rounded-lg bg-white px-4 py-3 text-gray-700 shadow-sm hover:text-blue-700 hover:shadow">
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default NotFoundPage;
