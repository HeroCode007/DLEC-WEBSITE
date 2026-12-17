import Seo from './Seo';
import { PAGES } from './pages';
import { Wrench, CheckCircle, Award, Target, ShieldCheck, MapPin, Users, TrendingUp } from 'lucide-react';

import PageHero from './components/PageHero';
import Reveal from './Reveal';
import CTABanner from './components/CTABanner';
import { serviceById } from './services';

// Certification wording checked against DLEC's answers (17 Dec 2026): ISO 9001:2015 held,
// ISO/IEC 17025 in progress, never "accredited". See docs/PHASE1_NOTES.md

const ForceCalibration = () => {
  const equipment = [
    "Load cells",
    "Force transducers",
    "Torque sensors",
    "Tension meters",
    "Compression testers",
    "Universal testing machines",
    "Dynamometers",
    "Force gauges"
  ];

  const forceRanges = [
    {
      range: "5N to 100N",
      applications: "Small component testing, electronics, precision instruments"
    },
    {
      range: "100N to 10kN",
      applications: "Material testing, quality control, laboratory applications"
    },
    {
      range: "10kN to 100kN",
      applications: "Structural testing, automotive components, industrial applications"
    },
    {
      range: "100kN to 2000kN",
      applications: "Heavy structural testing, construction materials, large-scale testing"
    }
  ];

  const applications = [
    {
      title: "Material Testing",
      description: "Tensile and compression testing for material characterization and quality control in manufacturing."
    },
    {
      title: "Structural Engineering",
      description: "Load testing for structural components, bridges, and building materials to ensure safety and compliance."
    },
    {
      title: "Automotive Testing",
      description: "Force measurement for crash testing, component durability, and safety system validation."
    },
    {
      title: "Aerospace Applications",
      description: "Precision force calibration for aircraft components, landing gear, and structural testing."
    },
    {
      title: "Manufacturing QC",
      description: "Production line force monitoring and quality control for manufactured components."
    },
    {
      title: "Research & Development",
      description: "Laboratory force measurement for research applications and product development."
    }
  ];


  

  const testTypes = [
    "Tensile testing",
    "Compression testing",
    "Fatigue testing",
    "Creep testing",
    "Impact testing",
    "Torque testing"
  ];

  return (
    <div className="pt-[4.5rem]">
      <Seo page={PAGES.force} />
      {/* Hero */}
      <PageHero
        icon={serviceById('force')!.icon}
        title="Force"
        highlight="Calibration Services"
        description="Professional calibration for load cells and force measurement devices from 5N to 2000kN. Precision force calibration for tensile and compression testing applications in materials, structural, and manufacturing industries."
        image={{ src: "https://i.postimg.cc/FFbn78Rw/20250715-1545-Calibration-with-Load-Cell-simple-compose-01k06txf6kf0998varygsq0sfm.png", alt: "Force calibration testing equipment" }}
        serviceId="force"
      />

      {/* Equipment Types */}
      <Reveal as="section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Force Measurement Equipment We Calibrate</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive calibration services for all types of force measurement devices used in testing, manufacturing, and research applications.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {equipment.map((item, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift text-center">
                <Target className="text-brand-700 mx-auto mb-3" size={32} />
                <h3 className="font-semibold text-gray-900">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Force Ranges */}
      <Reveal as="section" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Force Calibration Ranges</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our force calibration capabilities span from precision micro-force measurements to heavy-duty industrial applications.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {forceRanges.map((range, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift shadow-card">
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">{range.range}</h3>
                <p className="text-gray-700 leading-relaxed">{range.applications}</p>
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
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Professional Force Calibration</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Our force calibration services ensure your load cells and force measurement devices provide accurate, reliable measurements critical for material testing, structural analysis, and quality control.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Award className="text-brand-700 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">National Traceable Standards</h3>
                    <p className="text-gray-600">All force calibrations traceable to national force standards for maximum accuracy and compliance.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Target className="text-brand-700 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Wide Force Range</h3>
                    <p className="text-gray-600">Calibration capabilities from 5N to 2000kN covering all industrial and research applications.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <CheckCircle className="text-brand-700 mt-1" size={24} />
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">Multiple Test Types</h3>
                    <p className="text-gray-600">Support for tensile, compression, and specialized force measurement applications.</p>
                  </div>
                </div>
              </div>
            </div>
            
<div className="bg-gray-50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift shadow-sm">
  <h3 className="text-2xl font-semibold text-gray-900 mb-6">Why Choose DLEC?</h3>
  <div className="grid sm:grid-cols-2 gap-6">
    <div className="flex items-start space-x-4">
      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700"><ShieldCheck size={20} aria-hidden="true" /></div>
      <div>
        <p className="font-medium text-gray-900">Certified Quality System</p>
        <p className="text-gray-600">ISO 9001:2015 certified calibration services for trusted results.</p>
      </div>
    </div>
    <div className="flex items-start space-x-4">
      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700"><Wrench size={20} aria-hidden="true" /></div>
      <div>
        <p className="font-medium text-gray-900">Comprehensive Services</p>
        <p className="text-gray-600">From electrical to pressure, we calibrate a broad range of instruments.</p>
      </div>
    </div>
    <div className="flex items-start space-x-4">
      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700"><MapPin size={20} aria-hidden="true" /></div>
      <div>
        <p className="font-medium text-gray-900">Nationwide Coverage</p>
        <p className="text-gray-600">On-site and in-lab services available across Pakistan.</p>
      </div>
    </div>
    <div className="flex items-start space-x-4">
      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700"><Users size={20} aria-hidden="true" /></div>
      <div>
        <p className="font-medium text-gray-900">Skilled Technicians</p>
        <p className="text-gray-600">Experienced engineers ensure accurate, repeatable measurements.</p>
      </div>
    </div>
    <div className="flex items-start space-x-4">
      <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700"><TrendingUp size={20} aria-hidden="true" /></div>
      <div>
        <p className="font-medium text-gray-900">Traceability Guaranteed</p>
        <p className="text-gray-600">All calibrations are traceable to national/international standards.</p>
      </div>
    </div>
  </div>
</div>

          </div>
        </div>
      </Reveal>

      {/* Test Types */}
      <Reveal as="section" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Supported Test Types</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our force calibration services support various testing methodologies and applications.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testTypes.map((test, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift text-center shadow-card">
                <Wrench className="text-brand-700 mx-auto mb-3" size={32} />
                <h3 className="font-semibold text-gray-900">{test}</h3>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Applications */}
      <Reveal as="section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Industry Applications</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our force calibration services support critical applications across industries requiring precise force measurements.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {applications.map((app, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{app.title}</h3>
                <p className="text-gray-700 leading-relaxed">{app.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Benefits */}
      <Reveal as="section" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Benefits of Professional Force Calibration</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift text-center shadow-card">
              <div className="w-16 h-16 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Target className="text-brand-700" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Measurement Accuracy</h3>
              <p className="text-gray-600">Ensure precise force measurements for reliable test results and quality control.</p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift text-center shadow-card">
              <div className="w-16 h-16 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-brand-700" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Standards Compliance</h3>
              <p className="text-gray-600">Meet ASTM, ISO, and other international standards for force measurement.</p>
            </div>
            
            <div className="bg-white rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift text-center shadow-card">
              <div className="w-16 h-16 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-brand-700" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Quality Assurance</h3>
              <p className="text-gray-600">Maintain product quality and safety through accurate force testing and validation.</p>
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
              A systematic approach ensuring accurate, reliable, and traceable force calibration results.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-700 text-white rounded-full shadow-glow flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Equipment Assessment</h3>
              <p className="text-gray-600">Evaluate force measurement system and determine calibration requirements</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-700 text-white rounded-full shadow-glow flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Force Application</h3>
              <p className="text-gray-600">Apply known forces using certified reference standards</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-700 text-white rounded-full shadow-glow flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Data Analysis</h3>
              <p className="text-gray-600">Analyze calibration data and determine measurement uncertainty</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-700 text-white rounded-full shadow-glow flex items-center justify-center text-2xl font-bold mx-auto mb-4">4</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Certification</h3>
              <p className="text-gray-600">Issue detailed calibration certificate with traceability documentation</p>
            </div>
          </div>
        </div>
      </Reveal>

      
      {/* CTA Section */}
<CTABanner
        title="Ensure Accurate Force Measurements with Professional Calibration"
        text="Trust DLEC for precise force calibration services that ensure reliable testing results and compliance with industry standards."
        serviceId="force"
      />

    </div>
  );
};

export default ForceCalibration;