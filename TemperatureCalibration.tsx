import Seo from './Seo';
import { PAGES } from './pages';
import { Thermometer, CheckCircle, Clock, Award } from 'lucide-react';

import PageHero from './components/PageHero';
import Reveal from './Reveal';
import CTABanner from './components/CTABanner';
import { serviceById } from './services';

// Certification wording checked against DLEC's answers (17 Dec 2026): ISO 9001:2015 held,
// ISO/IEC 17025 in progress, never "accredited". See docs/PHASE1_NOTES.md

const TemperatureCalibration = () => {
  const applications = [
    "Medical freezers and refrigeration units",
    "Autoclaves and sterilization equipment",
    "Data loggers and temperature monitoring systems",
    "Thermocouples and RTDs",
    "Environmental chambers",
    "Ovens and furnaces",
    "HVAC systems",
    "Food processing equipment"
  ];

  const standards = [
    "National Pakistan traceable standards",
    "ISO Compliance",
    "FDA validation requirements",
    "Pharmaceutical industry guidelines",
    "Food safety regulations"
  ];

  const benefits = [
    {
      title: "Pharmaceutical Compliance",
      description: "Ensure Pharmaceutical equipment meets strict temperature requirements for safety and regulatory compliance."
    },
    {
      title: "Manufacturing Quality",
      description: "Maintain precise temperature control in manufacturing processes to ensure product quality and consistency."
    },
    {
      title: "Cost Reduction",
      description: "Prevent costly product losses and equipment failures through accurate temperature monitoring and control."
    },
    {
      title: "Regulatory Compliance",
      description: "Meet all other regulatory requirements for temperature-sensitive applications."
    }
  ];

  return (
    <div className="pt-[4.5rem]">
      <Seo page={PAGES.temperature} />
      {/* Hero */}
      <PageHero
        icon={serviceById('temperature')!.icon}
        title="Temperature"
        highlight="Calibration Services"
        description="Precision temperature calibration for pharmaceutical, manufacturing, and research applications. Ensure accuracy for thermocouples, medical freezers, autoclaves, data loggers, and temperature monitoring devices."
        image={{ src: "https://i.postimg.cc/zfkfN08Z/Leonardo-Phoenix-10-A-highly-detailed-and-realistic-illustrati-0.jpg", alt: "Temperature calibration equipment" }}
        serviceId="temperature"
      />

      {/* Service Overview */}
      <Reveal as="section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Comprehensive Temperature Calibration</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              DLEC provides precise temperature calibration services for critical applications in healthcare, manufacturing, and research environments.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Equipment We Calibrate</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {applications.map((item, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="text-brand-700 mt-1 flex-shrink-0" size={20} />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-brand-50/60 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Service Highlights</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Award className="text-brand-700" size={24} />
                  <span className="font-medium text-gray-900">National Standard Traceable Calibration</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="text-brand-700" size={24} />
                  <span className="font-medium text-gray-900">On-Site & Laboratory Services</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-brand-700" size={24} />
                  <span className="font-medium text-gray-900">ISO Compliance</span>
                </div>
                <div className="flex items-center gap-3">
                  <Thermometer className="text-brand-700" size={24} />
                  <span className="font-medium text-gray-900">Wide & Diverse Range</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Standards & Compliance
      <Reveal as="section" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Standards & Compliance</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our temperature calibration services meet the most stringent industry standards and regulatory requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {standards.map((standard, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift shadow-card">
                <div className="flex items-center gap-3 mb-4">
                  <Award className="text-brand-700" size={24} />
                  <h3 className="font-semibold text-gray-900">{standard}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal> */}

      {/* Benefits */}
      <Reveal as="section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Benefits of Professional Temperature Calibration</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ensure accuracy, compliance, and cost-effectiveness with DLEC's temperature calibration services.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-brand-50/60 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{benefit.title}</h3>
                <p className="text-gray-700 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Process */}
      <Reveal as="section" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Calibration Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A systematic approach ensuring accurate, reliable, and traceable temperature calibration results.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {['Assessment', 'Calibration', 'Documentation', 'Follow-up'].map((step, idx) => (
              <div key={step} className="text-center">
                <div className="w-16 h-16 bg-brand-700 text-white rounded-full shadow-glow flex items-center justify-center text-2xl font-bold mx-auto mb-4">{idx + 1}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{step}</h3>
                <p className="text-gray-600">
                  {[
                    "Evaluate equipment condition and calibration requirements",
                    "Perform precise calibration using traceable standards",
                    "Provide detailed calibration certificates and reports",
                    "Schedule next calibration and provide ongoing support"
                  ][idx]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* CTA Section */}
      <CTABanner
        title="Ready to Schedule Your Temperature Calibration?"
        text="Ensure your temperature-critical equipment meets the highest standards of accuracy and compliance. Contact DLEC today for professional temperature calibration services."
        serviceId="temperature"
      />
    </div>
  );
};

export default TemperatureCalibration;
