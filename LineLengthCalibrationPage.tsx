import { HERO_IMG } from './imageAttrs';
import Seo from './Seo';
import { PAGES } from './pages';

import PageHero from './components/PageHero';
import Reveal from './Reveal';
import CTABanner from './components/CTABanner';
import { serviceById } from './services';

// Certification wording checked against DLEC's answers (17 Dec 2026): ISO 9001:2015 held,
// ISO/IEC 17025 in progress, never "accredited". See docs/PHASE1_NOTES.md

const LineLengthCalibrationPage = () => {
  return (
    <div className="pt-[4.5rem]">
      <Seo page={PAGES.lineLength} />

      {/* Hero */}
      <PageHero
        icon={serviceById('line-length-dimensions')!.icon}
        title="Line Length & Dimensional"
        highlight="Calibration"
        description="Certified precision calibration services for Vernier calipers, micrometers, steel rulers, tape measures, protractors, height gauges, and more. Ensure compliance with ISO standards and improve measurement reliability."
        serviceId="line-length-dimensions"
      />

      {/* Overview Section */}
      <Reveal as="section" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              {...HERO_IMG}
              src="https://i.postimg.cc/MKXGkBLk/Dimens.png"
              alt="Technician calibrating vernier caliper with standard block"
              className="rounded-xl shadow-lg w-full object-cover"
              loading="lazy"
            />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Why Dimensional Calibration Matters
            </h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Even a small deviation in your measuring tools can result in costly rework, rejected batches,
              and safety risks. Regular dimensional calibration ensures that your instruments provide
              accurate and consistent readings — essential for quality control in manufacturing, construction,
              and testing environments.
            </p>
            <ul className="list-disc pl-6 text-gray-700 space-y-2">
              <li>Micrometers, Vernier calipers, and dial indicators</li>
              <li>Steel rulers, height gauges, and precision tapes</li>
              <li>Gage blocks and slip gauges</li>
              <li>Comprehensive calibration certificates included</li>
              <li>Laboratory & on-site calibration options</li>
            </ul>
          </div>
        </div>
      </Reveal>

      {/* Applications Section */}
      <Reveal as="section" className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-10">
            Tools & Industries We Support
          </h2>
          <div className="grid md:grid-cols-3 gap-8 text-gray-700 text-center">
            <div>
              <h3 className="font-semibold text-lg mb-2">Mechanical Workshops</h3>
              <p>Regular verification of hand tools like calipers and steel scales.</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Construction Testing Labs</h3>
              <p>Calibration of tapes, depth gauges, and protractors for field accuracy.</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Manufacturing & QC Labs</h3>
              <p>Traceable calibration of measuring blocks and micrometers used in inspection.</p>
            </div>
          </div>
        </div>
      </Reveal>



<Reveal as="section" className="py-16 bg-gray-50 border-t border-b">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
    <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose DLEC?</h2>
    <p className="text-gray-600 max-w-2xl mx-auto mb-10">
      At Direct Line Engineering Corporation, we deliver precise, ISO-compliant calibration and repair services across Pakistan — trusted by industries nationwide.
    </p>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-left">
      {[
  {
    title: 'ISO Certification',
    desc: 'Our processes meet the highest international standards for calibration quality and consistency.',
    hoverColor: 'hover:bg-red-400',
  },
  {
    title: 'Fast Turnaround',
    desc: 'We understand downtime costs you money — that’s why we offer efficient, on-time service delivery.',
    hoverColor: 'hover:bg-green-300',
  },
  {
    title: 'Nationwide Service',
    desc: 'From Karachi to Peshawar, we offer calibration services across Pakistan’s key industrial regions.',
    hoverColor: 'hover:bg-brand-200',
  },
  {
    title: 'On-Site & Lab Calibration',
    desc: 'Flexible service options at your location or in our state-of-the-art calibration lab.',
    hoverColor: 'hover:bg-brand-400',
  },
  {
    title: 'Expert Technicians',
    desc: 'Our skilled team is trained in multiple disciplines, ensuring accurate and reliable results every time.',
    hoverColor: 'hover:bg-rose-400',
  },
  {
    title: 'Complete Documentation',
    desc: 'Comprehensive, traceable certificates included with every job — audit-ready and fully compliant.',
    hoverColor: 'hover:bg-brand-600',
  },
].map((item, index) => (
  <div
    key={index}
    className={`bg-white shadow-md rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift transition-all duration-300 ease-in-out cursor-pointer hover:shadow-xl hover:scale-105 ${item.hoverColor}`}
  >
    <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
    <p className="text-gray-700">{item.desc}</p>
  </div>
))}

    </div>
  </div>
</Reveal>



      {/* CTA Section */}
 <CTABanner
        title="Ensure Measurement Confidence Today"
        text="Contact us now to book calibration for your linear and dimensional tools — with results you can trust."
        serviceId="line-length-dimensions"
      />

    </div>
  );
};

export default LineLengthCalibrationPage;
