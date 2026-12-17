import Seo from './Seo';
import { PAGES } from './pages';
import { Clock, Settings, Wrench } from 'lucide-react';

import PageHero from './components/PageHero';
import Reveal from './Reveal';
import CTABanner from './components/CTABanner';
import { serviceById } from './services';

// Certification wording checked against DLEC's answers (17 Dec 2026): ISO 9001:2015 held,
// ISO/IEC 17025 in progress, never "accredited". See docs/PHASE1_NOTES.md

const GlasswareCalibration = () => {
  const equipment = [
    "Volumetric flasks",
    "Measuring cylinders",
    "Burettes",
    "Pipettes",
    "Beakers",
    "Graduated flasks",
    "Test tubes",
    "Dispensers"
  ];

  const services = [
    {
      title: "Calibration Services",
      description: "Precision calibration of laboratory glassware to ensure volumetric accuracy in scientific and industrial applications.",
      icon: <Settings className="text-brand-700" size={32} />
    },
    {
      title: "Repair & Refurbishment",
      description: "Minor repairs and maintenance to extend the usability of precision glassware.",
      icon: <Wrench className="text-brand-700" size={32} />
    },
    {
      title: "Preventive Maintenance",
      description: "Scheduled maintenance and re-calibration to keep lab glassware accurate and compliant.",
      icon: <Clock className="text-brand-700" size={32} />
    }
  ];

  return (
    <div className="pt-[4.5rem]">
      <Seo page={PAGES.glassware} />
      {/* Hero */}
      <PageHero
        icon={serviceById('glassware')!.icon}
        title="Glassware"
        highlight="Calibration Services"
        description="Traceable calibration, maintenance, and documentation for volumetric glassware used in laboratories across pharmaceutical, chemical, and industrial sectors."
        image={{ src: "https://i.postimg.cc/XYT94NwF/Banner-2-1-scaled.jpg", alt: "Glassware calibration in laboratory" }}
        serviceId="glassware"
      />

      {/* Equipment Section */}
      <Reveal as="section" className="py-20 px-4 sm:px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-10">Glassware We Calibrate</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 text-gray-700">
            {equipment.map((item, index) => (
              <div
                key={index}
                className="bg-brand-50 rounded-lg py-4 px-2 font-medium shadow-sm hover:shadow-md transition duration-300"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* What we do */}
      <Reveal as="section" className="section bg-gray-50">
        <div className="container-site">
          <h2 className="h-section mb-12 text-center">What We Do for Your Glassware</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <div key={service.title} className="card group p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <div className="mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 transition-transform duration-300 group-hover:scale-110">
                  {service.icon}
                </div>
                <h3 className="mb-3 text-xl font-semibold text-gray-900">{service.title}</h3>
                <p className="leading-relaxed text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <CTABanner
        title="Need your glassware calibrated?"
        text="Tell us what glassware you have and how many pieces. We reply with a quote and a turnaround time."
        serviceId="glassware"
      />
    </div>
  );
};

export default GlasswareCalibration;
