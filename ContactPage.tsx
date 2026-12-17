import { Phone, Mail, MapPin, Clock, Award, MessageSquare } from 'lucide-react';
import PageHero from './components/PageHero';
import Reveal from './Reveal';
import { FaWhatsapp } from 'react-icons/fa';
import Seo from './Seo';
import { PAGES } from './pages';
import QuoteForm from './QuoteForm';
import { CONTACT, HOURS, FLAGS, CERTIFICATIONS, telHref, tel2Href, mailtoHref, whatsappHref, DEFAULT_WHATSAPP_MESSAGE } from './siteConfig';

const ContactPage = () => {

  return (
    <div className="pt-[4.5rem]">
      <Seo page={PAGES.contact} />

      {/* Hero */}
      <PageHero
        icon={MessageSquare}
        eyebrow="Contact DLEC"
        title="Get in"
        highlight="Touch"
        description="Ready to schedule your calibration service? Contact us today for a quote or to discuss your specific requirements."
        hideActions
      />

      {/* Contact Info & Form */}
      <Reveal as="section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">

          {/* Contact Info */}
          <div>
            <h2 className="text-3xl font-semibold text-gray-900 mb-8">Contact Information</h2>

            <div className="space-y-8">
              {/* Phone */}
              <div className="flex items-start gap-4">
                <Phone className="text-brand-800 mt-1" size={24} aria-hidden />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Phone</h3>
                  <a href={telHref} className="block text-brand-800 text-lg hover:underline">{CONTACT.phoneDisplay}</a>
                  <a href={tel2Href} className="block text-brand-800 text-lg hover:underline">{CONTACT.phone2Display}</a>
                  <p className="text-sm text-gray-500 mt-1">{HOURS.summary}</p>
                  <a
                    href={whatsappHref(DEFAULT_WHATSAPP_MESSAGE)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-700"
                  >
                    <FaWhatsapp size={16} aria-hidden /> Chat on WhatsApp
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <Mail className="text-brand-800 mt-1" size={24} aria-hidden />
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
                  <a href={mailtoHref} className="text-brand-800 text-lg hover:underline break-all">{CONTACT.email}</a>
                  <p className="text-sm text-gray-500 mt-1">We respond within 24 hours</p>
                </div>
              </div>

              {/* Address */}
<div className="flex flex-col gap-4">
  <div className="flex items-start gap-4">
    <MapPin className="text-brand-800 mt-1" size={24} aria-hidden />
    <div>
      <h3 className="font-semibold text-gray-900 mb-2">Address</h3>
      <a
        href={CONTACT.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-brand-800 text-lg underline hover:text-brand-900 transition"
      >
        284-E BLOCK PGECHS-2<br />College Road, Lahore, Pakistan
      </a>
    </div>
  </div>

  <iframe
    title="DLEC Location Map"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d27225.09933828326!2d74.2760707!3d31.4193528!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3919017e670ac103%3A0xe27757c3a11aeeab!2sDirect%20Line%20Engineering%20Corporation!5e0!3m2!1sen!2s!4v1722345619739!5m2!1sen!2s"
    width="100%"
    height="250"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
    className="rounded-lg shadow"
  ></iframe>
</div>

            </div>

            {/* Service Areas */}
            <div className="mt-12 p-6 bg-brand-50 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Award className="text-brand-800" size={20} aria-hidden />
                Service Areas
              </h3>
              <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
                <div>
                  <div className="font-medium text-gray-900">Pakistan</div>
                  <div>Nationwide coverage</div>
                </div>
                <div>
                  <div className="font-medium text-gray-900">Lahore</div>
                  <div>Head Office and Lab</div>
                </div>
                <div>
                  <div className="font-medium text-gray-900">All other Cities</div>
                  <div>Key industrial areas</div>
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="mt-8 p-6 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Clock className="text-brand-800" size={20} aria-hidden />
                Business Hours
              </h3>
              <div className="space-y-2 text-sm text-gray-600">
                {HOURS.rows.map((row) => (
                  <div key={row.days} className="flex justify-between">
                    <span>{row.days}:</span>
                    <span className="font-medium">{row.time === 'Closed' ? 'Closed' : `${row.time} ${HOURS.timezone}`}</span>
                  </div>
                ))}
                {FLAGS.emergency247 && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <span className="text-brand-800 font-medium">Emergency calibration services available 24/7</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div id="quote" className="scroll-mt-24 rounded-3xl border border-gray-200 bg-white p-6 shadow-card sm:p-8">
            <h2 className="text-3xl font-semibold text-gray-900 mb-8">Request a Quote</h2>

            <QuoteForm />
          </div>
        </div>
      </Reveal>

      {/* Why Choose Section */}
      <Reveal as="section" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose DLEC for Your Calibration Needs?</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Experience the difference that precision, expertise, and commitment make in calibration services.
          </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift shadow-card text-center">
            <Award className="text-brand-800 mx-auto mb-4" size={48} />
            <h3 className="text-xl font-semibold text-gray-900 mb-4">{CERTIFICATIONS.held} Certified</h3>
            <p className="text-gray-600">Measurements traceable to {CERTIFICATIONS.traceability}. {CERTIFICATIONS.inProgress} in progress.</p>
          </div>
          <div className="bg-white rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift shadow-card text-center">
            <Clock className="text-brand-800 mx-auto mb-4" size={48} />
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Fast Turnaround</h3>
            <p className="text-gray-600">Efficient on-site and lab services designed to minimize downtime.</p>
          </div>
          <div className="bg-white rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift shadow-card text-center">
            <Phone className="text-brand-800 mx-auto mb-4" size={48} />
            {FLAGS.emergency247 ? (
              <>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">24/7 Support</h3>
                <p className="text-gray-600">Emergency calibration available for critical and urgent needs.</p>
              </>
            ) : (
              <>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">Responsive Support</h3>
                <p className="text-gray-600">Call or WhatsApp us during business hours for urgent calibration needs.</p>
              </>
            )}
          </div>
        </div>
      </Reveal>
    </div>
  );
};

export default ContactPage;
