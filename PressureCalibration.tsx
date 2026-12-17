import Seo from './Seo';
import { PAGES } from './pages';
import { CheckCircle, Clock, Award } from 'lucide-react';

import PageHero from './components/PageHero';
import Reveal from './Reveal';
import CTABanner from './components/CTABanner';
import { serviceById } from './services';

// Certification wording checked against DLEC's answers (17 Dec 2026): ISO 9001:2015 held,
// ISO/IEC 17025 in progress, never "accredited". See docs/PHASE1_NOTES.md

const PressureCalibration = () => {
  const equipment = [
    "Pressure gauges",
    "Transducers",
    "Transmitters",
    "Manometers",
    "Barometers",
    "Pressure switches",
    "Deadweight testers",
    "Digital pressure indicators"
  ];

  const industries = [
    {
      name: "Oil & Gas",
      description: "Critical pressure measurement for pipelines, refineries, and drilling operations"
    },
    {
      name: "Manufacturing",
      description: "Ensuring precise pressure measurements in industrial equipment and processes"
    },
    {
      name: "Pharmaceutical",
      description: "Accurate pressure control for production of medications and sterile environments"
    },
    {
      name: "Food & Beverage",
      description: "Monitoring pressure in processing and packaging to ensure product safety and quality"
    }
  ];

  return (
    <div className="pt-[4.5rem]">
      <Seo page={PAGES.pressure} />
      {/* Hero */}
      <PageHero
        icon={serviceById('pressure')!.icon}
        title="Pressure"
        highlight="Calibration Services"
        description="Reliable calibration services for all pressure measuring instruments. Ensure accurate pressure readings across critical applications in various industries."
        image={{ src: "https://i.postimg.cc/Wzzf6967/085c76ac-74d2-4fee-ae2d-8a69d9b3b963.png", alt: "Pressure measurement calibration" }}
        serviceId="pressure"
      />

      {/* Equipment Types */}
      <Reveal as="section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Pressure Measuring Equipment We Calibrate</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive calibration services for all types of pressure measurement devices ensuring optimal performance and accuracy.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {equipment.map((item, index) => (
              <div key={index} className="bg-brand-50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift text-center">
                <CheckCircle className="text-brand-700 mx-auto mb-3" size={32} />
                <h3 className="font-semibold text-gray-900">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Service Features */}
      <Reveal as="section" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Accurate Pressure Calibration</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our pressure calibration services guarantee accurate readings vital for safety, compliance, and operational efficiency.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Award className="text-brand-700 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">ISO 9001:2015 Certified Calibration</h3>
                    <p className="text-gray-600">Calibrations performed under our ISO 9001:2015 quality system, traceable to PCSIR and NPL. ISO/IEC 17025 is in progress.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Clock className="text-brand-700 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Quick Turnaround</h3>
                    <p className="text-gray-600">Fast and efficient calibration processes to reduce downtime and maintain productivity.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <CheckCircle className="text-brand-700 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Detailed Reports</h3>
                    <p className="text-gray-600">Comprehensive calibration certificates and documentation for audit and compliance purposes.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-brand-700 text-white rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift shadow-card">
              <h3 className="text-2xl font-semibold mb-4">Why DLEC for Pressure Calibration?</h3>
              <p className="text-lg mb-6">
                Experience unmatched precision, reliability, and industry-trusted expertise with DLEC's pressure calibration services.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <CheckCircle size={20} /> National Standard Traceability
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle size={20} /> Fast Turnaround Time
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle size={20} /> Certified & Compliant Processes
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle size={20} /> Dedicated Technical Support
                </li>
              </ul>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Industries Served */}
      <Reveal as="section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Industries We Serve</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our pressure calibration services cater to a wide range of industries where precise pressure measurement is critical.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {industries.map((industry, index) => (
              <div key={index} className="bg-brand-50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{industry.name}</h3>
                <p className="text-gray-700 leading-relaxed">{industry.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Benefits */}
      <Reveal as="section" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Benefits of Professional Pressure Calibration</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift shadow-card text-center">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-brand-700" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Safety Assurance</h3>
              <p className="text-gray-600">Prevent accidents and equipment failures by ensuring accurate pressure readings.</p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift shadow-card text-center">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-brand-700" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Compliance</h3>
              <p className="text-gray-600">Stay compliant with industry standards and regulations through traceable calibration.</p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift shadow-card text-center">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="text-brand-700" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Operational Efficiency</h3>
              <p className="text-gray-600">Reduce process variability and enhance productivity with accurately calibrated devices.</p>
            </div>
          </div>
        </div>
      </Reveal>

      {/* CTA Section */}
      <CTABanner
        title="Ensure Pressure Measurement Accuracy with Professional Calibration"
        text="Trust DLEC for expert pressure calibration services that guarantee accuracy, compliance, and operational safety."
        serviceId="pressure"
      />
    </div>
  );
};

export default PressureCalibration;
