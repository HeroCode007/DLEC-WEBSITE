import Seo from './Seo';
import { PAGES } from './pages';
import { Zap, CheckCircle, Award, Shield } from 'lucide-react';

import PageHero from './components/PageHero';
import Reveal from './Reveal';
import CTABanner from './components/CTABanner';
import { serviceById } from './services';

// Certification wording checked against DLEC's answers (17 Dec 2026): ISO 9001:2015 held,
// ISO/IEC 17025 in progress, never "accredited". See docs/PHASE1_NOTES.md

const ElectricalTestCalibration = () => {
  const equipment = [
    "Digital multimeters",
    "Clamp meters",
    "Insulation testers",
    "Ground resistance testers",
    "Power quality analyzers",
    "Oscilloscopes",
    "Function generators",
    "Power supplies"
  ];

  const applications = [
    {
      title: "Manufacturing Quality Control",
      description: "Electrical testing and calibration for production line equipment and quality assurance processes."
    },
    {
      title: "Maintenance & Repair",
      description: "Calibration of test equipment used for electrical maintenance and troubleshooting activities."
    },
    {
      title: "Safety Compliance",
      description: "Ensuring electrical test equipment meets safety standards and regulatory requirements."
    },
    {
      title: "Research & Development",
      description: "Precision calibration for laboratory and R&D electrical measurement applications."
    },
    {
      title: "Field Service",
      description: "Calibration of portable electrical test equipment used in field service applications."
    },
    {
      title: "Power Systems",
      description: "Calibration of equipment used for power system analysis and electrical grid monitoring."
    }
  ];

  return (
    <div className="pt-[4.5rem]">
      <Seo page={PAGES.electrical} />
      {/* Hero */}
      <PageHero
        icon={serviceById('electrical')!.icon}
        title="Electrical Test Equipment"
        highlight="Calibration Services"
        description="Professional calibration for multimeters, clamp meters, and electrical testers to ensure compliance with manufacturer standards and industry requirements. Precision electrical calibration for safety and accuracy."
        image={{ src: "https://i.postimg.cc/4xr4SDsW-/electric.png", alt: "Electrical test equipment calibration" }}
        serviceId="electrical"
      />

      {/* Equipment Types */}
      <Reveal as="section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Electrical Test Equipment We Calibrate</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive calibration services for all types of electrical test and measurement instruments used in industrial, commercial, and laboratory applications.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {equipment.map((item, index) => (
              <div key={index} className="bg-brand-50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift text-center">
                <Zap className="text-brand-700 mx-auto mb-3" size={32} />
                <h3 className="font-semibold text-gray-900">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Service Features */}
      <Reveal as="section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Professional Electrical Calibration</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our electrical test equipment calibration services ensure your instruments provide accurate, reliable measurements critical for safety, quality control, and regulatory compliance.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Shield className="text-brand-700 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Safety Compliance</h3>
                    <p className="text-gray-600">Ensure electrical test equipment meets safety standards and manufacturer specifications.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Award className="text-brand-700 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Industry Standards</h3>
                    <p className="text-gray-600">Compliance with IEEE, IEC, and ANSI standards for electrical measurement equipment.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <CheckCircle className="text-brand-700 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">National Standard Traceability</h3>
                    <p className="text-gray-600">All calibrations traceable to National electrical standards for maximum accuracy.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-brand-50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Service Benefits</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-brand-700" size={20} />
                  <span className="text-gray-700">On-site and laboratory calibration options</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-brand-700" size={20} />
                  <span className="text-gray-700">Fast turnaround times</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-brand-700" size={20} />
                  <span className="text-gray-700">Comprehensive calibration certificates</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-brand-700" size={20} />
                  <span className="text-gray-700">Equipment condition assessment</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-brand-700" size={20} />
                  <span className="text-gray-700">Calibration reminder services</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-brand-700" size={20} />
                  <span className="text-gray-700">Technical support and consultation</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Applications */}
      <Reveal as="section" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Industry Applications</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our electrical test equipment calibration services support critical applications across industries requiring precise electrical measurements.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {applications.map((app, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift shadow-card">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{app.title}</h3>
                <p className="text-gray-700 leading-relaxed">{app.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Standards & Compliance */}
      <Reveal as="section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Standards & Compliance</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our electrical calibration services comply with all major national and international standards.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-brand-50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift text-center">
              <Award className="text-brand-700 mx-auto mb-4" size={48} />
              <h3 className="text-xl font-semibold text-gray-900 mb-4">IEEE Standards</h3>
              <p className="text-gray-600">Compliance with IEEE electrical measurement and calibration standards.</p>
            </div>
            
            <div className="bg-brand-50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift text-center">
              <Shield className="text-brand-700 mx-auto mb-4" size={48} />
              <h3 className="text-xl font-semibold text-gray-900 mb-4">IEC Standards</h3>
              <p className="text-gray-600">International Electrotechnical Commission standards for electrical equipment.</p>
            </div>
            
            <div className="bg-brand-50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift text-center">
              <CheckCircle className="text-brand-700 mx-auto mb-4" size={48} />
              <h3 className="text-xl font-semibold text-gray-900 mb-4">National Standard Traceability</h3>
              <p className="text-gray-600">All calibrations traceable to National Standard electrical measurement standards.</p>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Process */}
      <Reveal as="section" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Calibration Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A systematic approach ensuring accurate, reliable, and compliant electrical calibration results.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {["Inspection", "Calibration", "Verification", "Documentation"].map((step, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-brand-700 text-white rounded-full shadow-glow flex items-center justify-center text-2xl font-bold mx-auto mb-4">{i + 1}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{step}</h3>
                <p className="text-gray-600">
                  {[
                    "Inspect equipment condition and verify operational status",
                    "Perform calibration using certified electrical standards",
                    "Verify calibration accuracy across all parameters",
                    "Issue detailed calibration certificate and report"
                  ][i]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* CTA Section */}
      <CTABanner
        title="Ensure Electrical Safety with Professional Calibration"
        text="Trust DLEC for precise electrical test equipment calibration services that ensure safety, accuracy, and regulatory compliance."
        serviceId="electrical"
      />
    </div>
  );
};

export default ElectricalTestCalibration;
