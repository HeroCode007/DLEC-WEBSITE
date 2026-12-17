import Seo from './Seo';
import { PAGES } from './pages';
import { Volume2, CheckCircle, Award, Shield } from 'lucide-react';

import PageHero from './components/PageHero';
import Reveal from './Reveal';
import CTABanner from './components/CTABanner';
import { serviceById } from './services';

// Certification wording checked against DLEC's answers (17 Dec 2026): traceable to PCSIR and NPL.
// See docs/PHASE1_NOTES.md

const SoundLevelCalibration = () => {
  const equipment = [
    "Sound level meters",
    "Noise dosimeters",
    "Acoustic calibrators",
    "Octave band analyzers",
    "Personal noise monitors",
    "Environmental noise monitors",
    "Audiometers",
    "Vibration meters"
  ];

  const standards = [
  "ISO Quality System",
  "Safety Standards",
  "Class 1 & 2 Compliance",
  "Traceability to NPSL (Pakistan)",
  "PSQCA Guidelines",
  "Pak-EPA Environmental Noise Regulations"
];


  const applications = [
    {
      title: "Workplace Safety",
      description: "NSC compliance for occupational noise exposure monitoring and hearing conservation programs."
    },
    {
      title: "Environmental Monitoring",
      description: "Community noise assessments and environmental impact studies for construction and industrial projects."
    },
    {
      title: "Industrial Hygiene",
      description: "Noise exposure assessments in manufacturing, construction, and industrial environments."
    },
    {
      title: "Quality Control",
      description: "Product noise testing and acoustic quality control in manufacturing processes."
    }
  ];

  return (
    <div className="pt-[4.5rem]">
      <Seo page={PAGES.sound} />
      {/* Hero */}
      <PageHero
        icon={serviceById('sound')!.icon}
        title="Sound Level"
        highlight="Calibration Services"
        description="Professional calibration for sound meters and noise meters to meet standards. Ensuring accurate noise measurements for workplace safety compliance and environmental monitoring."
        image={{ src: "https://i.postimg.cc/PxsTrY7h/1-Acoustic-Calibration.jpg", alt: "Sound level meter calibration" }}
        serviceId="sound"
      />

      {/* Equipment Types */}
      <Reveal as="section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Acoustic Equipment We Calibrate</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive calibration services for all types of sound measurement instruments used in workplace safety and environmental monitoring.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {equipment.map((item, index) => (
              <div key={index} className="bg-brand-50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift text-center">
                <Volume2 className="text-brand-700 mx-auto mb-3" size={32} />
                <h3 className="font-semibold text-gray-900">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* NSC Compliance
      <Reveal as="section" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">NSC Compliance & Workplace Safety</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our sound level calibration services ensure your acoustic instruments meet NSC requirements for occupational noise exposure monitoring and hearing conservation programs.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Shield className="text-brand-700 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">NSC 29 CFR 1910.95 Compliance</h3>
                    <p className="text-gray-600">Calibration services meeting NSC occupational noise exposure standards and requirements.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Award className="text-brand-700 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">ANSI & IEC Standards</h3>
                    <p className="text-gray-600">Compliance with ANSI S1.4 and IEC 61672 standards for sound level meter accuracy.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <CheckCircle className="text-brand-700 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Traceable Calibration</h3>
                    <p className="text-gray-600">Calibration certificates traceable to PCSIR and NPL, for regulatory compliance and audit requirements.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift shadow-card">
              <h3 className="text-2xl font-semibold text-gray-900 mb-6">Calibration Specifications</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="font-medium text-gray-900">Frequency Range</span>
                  <span className="text-gray-600">20 Hz to 20 kHz</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="font-medium text-gray-900">Sound Level Range</span>
                  <span className="text-gray-600">30 dB to 140 dB</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="font-medium text-gray-900">Accuracy</span>
                  <span className="text-gray-600">±0.2 dB (Class 1)</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="font-medium text-gray-900">Reference Standard</span>
                  <span className="text-gray-600">Class 1 Calibrator</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="font-medium text-gray-900">Traceability</span>
                  <span className="text-gray-600">SI units (PCSIR and NPL traceable)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal> */}

      {/* Standards & Regulations */}
<Reveal as="section" className="py-20 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-16">
      <h2 className="text-3xl font-bold text-gray-900 mb-4">Standards & Regulations</h2>
      <p className="text-xl text-gray-600 max-w-3xl mx-auto">
        Our sound level calibration services comply with national requirements such as Pak-EPA guidelines and are aligned with international standards including ISO.
      </p>
    </div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {standards.map((standard, index) => (
        <div key={index} className="bg-brand-50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift text-center">
          <Award className="text-brand-700 mx-auto mb-3" size={32} />
          <h3 className="font-semibold text-gray-900">{standard}</h3>
        </div>
      ))}
    </div>
  </div>
</Reveal>


      {/* Applications */}
      <Reveal as="section" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Key Applications</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our sound level calibration services support critical applications across industries requiring accurate noise measurements.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {applications.map((app, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift shadow-card">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{app.title}</h3>
                <p className="text-gray-700 leading-relaxed">{app.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Benefits */}
      <Reveal as="section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Benefits of Professional Sound Level Calibration</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-brand-50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift text-center">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-brand-700" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Worker Safety</h3>
              <p className="text-gray-600">Protect employees from hearing damage through accurate noise exposure monitoring.</p>
            </div>
            
            <div className="bg-brand-50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift text-center">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-brand-700" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Regulatory Compliance</h3>
              <p className="text-gray-600">Meet EPA and other regulatory requirements with traceable calibration.</p>
            </div>
            
            <div className="bg-brand-50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift text-center">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-brand-700" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Legal Protection</h3>
              <p className="text-gray-600">Documented calibration provides legal protection and audit trail compliance.</p>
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
              A systematic approach ensuring accurate, reliable, and compliant sound level calibration results.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-700 text-white rounded-full shadow-glow flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Pre-Check</h3>
              <p className="text-gray-600">Inspect instrument condition and verify operational status</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-700 text-white rounded-full shadow-glow flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Calibration</h3>
              <p className="text-gray-600">Perform calibration using certified acoustic calibrators</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-700 text-white rounded-full shadow-glow flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Verification</h3>
              <p className="text-gray-600">Verify calibration accuracy across frequency range</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-700 text-white rounded-full shadow-glow flex items-center justify-center text-2xl font-bold mx-auto mb-4">4</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Documentation</h3>
              <p className="text-gray-600">Issue-Compliant Calibration Certificate</p>
            </div>
          </div>
        </div>
      </Reveal>

      {/* CTA Section */}
      <CTABanner
        title="Ensure NSC Compliance with Professional Sound Level Calibration"
        text="Protect your workers and meet regulatory requirements with DLEC's professional sound level calibration services."
        serviceId="sound"
      />
    </div>
  );
};

export default SoundLevelCalibration;