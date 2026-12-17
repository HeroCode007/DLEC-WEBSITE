import Seo from './Seo';
import { PAGES } from './pages';
import { Scale, CheckCircle, Award } from 'lucide-react';

import PageHero from './components/PageHero';
import Reveal from './Reveal';
import CTABanner from './components/CTABanner';
import { serviceById } from './services';

// Certification wording checked against DLEC's answers (17 Dec 2026): traceable to PCSIR and NPL.
// See docs/PHASE1_NOTES.md

const WeighingScalesCalibration = () => {
  const equipment = [
    "Analytical balances",
    "Precision scales",
    "Industrial scales",
    "Laboratory balances",
    "Bench scales",
    "Floor scales",
    "Crane scales",
    "Calibration weights"
  ];

  const applications = [
    {
      title: "Laboratory Research",
      description: "Precise measurements for scientific research and analysis requiring high accuracy and repeatability."
    },
    {
      title: "Pharmaceutical Manufacturing",
      description: "Critical weight measurements for drug formulation and quality control in pharmaceutical production."
    },
    {
      title: "Food Processing",
      description: "Accurate weighing for recipe formulation, portion control, and regulatory compliance in food industry."
    },
    {
      title: "Chemical Industry",
      description: "Precise measurements for chemical formulations, batch processing, and safety compliance."
    }
  ];

  return (
    <div className="pt-[4.5rem]">
      <Seo page={PAGES.weighing} />
      {/* Hero */}
      <PageHero
        icon={serviceById('weighing')!.icon}
        title="Weighing & Scales"
        highlight="Calibration Services"
        description="Professional calibration for laboratory balances, scales, and weights with traceable certificates. Fast, reliable service for all weighing applications ensuring accuracy and compliance."
        image={{ src: "https://i.postimg.cc/1RvZnknf/weigh.jpg", alt: "Precision scale calibration" }}
        serviceId="weighing"
      />

      {/* Equipment Types */}
      <Reveal as="section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Weighing Equipment We Calibrate</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive calibration services for all types of weighing instruments from micro-balances to industrial scales.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {equipment.map((item, index) => (
              <div key={index} className="bg-brand-50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift text-center">
                <Scale className="text-brand-700 mx-auto mb-3" size={32} />
                <h3 className="font-semibold text-gray-900">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Service Features
      <Reveal as="section" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="bg-white rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift shadow-card">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Calibration Capabilities</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="font-medium text-gray-900">Weight Range</span>
                  <span className="text-gray-600">0.1mg to 50,000kg</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="font-medium text-gray-900">Accuracy Class</span>
                  <span className="text-gray-600">OIML Class E1 to M3</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="font-medium text-gray-900">Uncertainty</span>
                  <span className="text-gray-600">As low as ±0.01mg</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="font-medium text-gray-900">Standards</span>
                  <span className="text-gray-600">Class F weights traceable to PCSIR and NPL</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="font-medium text-gray-900">Traceability</span>
                  <span className="text-gray-600">SI kilogram</span>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Professional Weighing Calibration</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our weighing and scales calibration services ensure your instruments provide accurate, reliable measurements critical for quality control, research, and regulatory compliance.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Award className="text-brand-700 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Traceable Certificates</h3>
                    <p className="text-gray-600">All calibrations include certificates traceable to national standards for regulatory compliance.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Clock className="text-brand-700 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Fast Service</h3>
                    <p className="text-gray-600">Quick turnaround times to minimize disruption to your operations and workflows.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <CheckCircle className="text-brand-700 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Quality Assurance</h3>
                    <p className="text-gray-600">ISO 9001:2015 certified processes ensuring consistent, high-quality calibration services.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal> */}

      {/* Applications */}
      <Reveal as="section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Key Applications</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our weighing calibration services support critical applications across industries requiring precise mass measurements.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {applications.map((app, index) => (
              <div key={index} className="bg-brand-50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{app.title}</h3>
                <p className="text-gray-700 leading-relaxed">{app.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Standards & Compliance */}
      <Reveal as="section" className="py-20 bg-gray-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-16">
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Standards & Compliance</h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto">
        Our calibration services comply with international standards and are traceable to Pakistan’s National Metrology Institute, ensuring accuracy and regulatory alignment.
      </p>
    </div>

    <div className="grid md:grid-cols-3 gap-8">
      <div className="bg-white rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift shadow-card text-center">
        <Award className="text-brand-700 mx-auto mb-4" size={48} />
        <h3 className="text-xl font-semibold text-gray-900 mb-4">ISO Certified</h3>
        <p className="text-gray-600">We operate under a certified ISO Quality Management System, ensuring reliable and consistent calibration practices.</p>
      </div>

      <div className="bg-white rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift shadow-card text-center">
        <CheckCircle className="text-brand-700 mx-auto mb-4" size={48} />
        <h3 className="text-xl font-semibold text-gray-900 mb-4">National Traceability</h3>
        <p className="text-gray-600">All calibration results are traceable to the National Standards.</p>
      </div>

<div className="bg-white rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift shadow-card text-center">
  <Scale className="text-brand-700 mx-auto mb-4" size={48} />
  <h3 className="text-xl font-semibold text-gray-900 mb-4">Standards</h3>
  <p className="text-gray-600">
    Our calibration services follow internationally recognized practices and are aligned with requirements set by the for technical competence.
  </p>
</div>

    </div>
  </div>
</Reveal>

      {/* Process */}
      <Reveal as="section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Calibration Process</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A systematic approach ensuring accurate, reliable, and traceable weighing calibration results.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-700 text-white rounded-full shadow-glow flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Pre-Calibration</h3>
              <p className="text-gray-600">Inspect equipment condition and perform initial assessment</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-700 text-white rounded-full shadow-glow flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Calibration</h3>
              <p className="text-gray-600">Perform calibration using certified reference weights</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-700 text-white rounded-full shadow-glow flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Verification</h3>
              <p className="text-gray-600">Verify calibration results and perform quality checks</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-700 text-white rounded-full shadow-glow flex items-center justify-center text-2xl font-bold mx-auto mb-4">4</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Certification</h3>
              <p className="text-gray-600">Issue traceable calibration certificate and documentation</p>
            </div>
          </div>
        </div>
      </Reveal>

      {/* CTA Section */}
      <CTABanner
        title="Ensure Accurate Weighing with Professional Calibration"
        text="Trust DLEC for precise weighing and scales calibration services that ensure accuracy, compliance, and reliability for your critical measurements."
        serviceId="weighing"
      />
    </div>
  );
};

export default WeighingScalesCalibration;