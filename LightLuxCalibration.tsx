import Seo from './Seo';
import { PAGES } from './pages';
import { Lightbulb, CheckCircle, Award, Eye } from 'lucide-react';

import PageHero from './components/PageHero';
import Reveal from './Reveal';
import CTABanner from './components/CTABanner';
import { serviceById } from './services';

const LightLuxCalibration = () => {
  const equipment = [
    "Lux meters",
    "Light meters",
    "Illuminance meters",
    "Photometers",
    "UV meters",
    "LED light meters",
    "Color temperature meters",
    "Luminance meters"
  ];

  const applications = [
    {
      title: "Workplace Lighting",
      description: "OSHA compliance for workplace illumination standards ensuring adequate lighting for worker safety and productivity."
    },
    {
      title: "Photography & Film",
      description: "Precise light measurement for professional photography, cinematography, and studio lighting applications."
    },
    {
      title: "Horticulture",
      description: "Light intensity measurements for greenhouse operations and controlled environment agriculture."
    },
    {
      title: "Museum & Gallery",
      description: "Conservation lighting measurements to protect artwork and artifacts from light damage."
    },
    {
      title: "Healthcare Facilities",
      description: "Medical facility lighting compliance for surgical suites, patient rooms, and diagnostic areas."
    },
    {
      title: "Manufacturing Quality",
      description: "Industrial lighting verification for quality control and inspection processes."
    }
  ];

  const standards = [
    "OSHA 29 CFR 1926.56",
    "IES Lighting Standards",
    "ISO 8995 Workplace Lighting",
    "CIE Photometric Standards",
    "ANSI/IESNA Standards",
    "EN 12464 Lighting Standards"
  ];

  return (
    <div className="pt-[4.5rem]">
      <Seo page={PAGES.light} />
      {/* Hero */}
      <PageHero
        icon={serviceById('light')!.icon}
        title="Light/Lux Meter"
        highlight="Calibration Services"
        description="Professional calibration for photometric light meters and illuminance measurement devices. Ensuring precise luminance measurements for OSHA compliance, workplace safety, and quality control applications."
        image={{ src: "https://i.postimg.cc/WbjKpXbX/20250719-1447-Lux-and-Light-Meters-simple-compose-01k0h18464frnaszhc3mft2h2d.png", alt: "Light meter calibration equipment" }}
        serviceId="light"
      />

      {/* Equipment Types */}
      <Reveal as="section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Photometric Equipment We Calibrate</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive calibration services for all types of light measurement instruments used in workplace safety, quality control, and professional applications.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {equipment.map((item, index) => (
              <div key={index} className="bg-brand-50 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift text-center">
                <Lightbulb className="text-brand-700 mx-auto mb-3" size={32} />
                <h3 className="font-semibold text-gray-900">{item}</h3>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Service Features */}


      {/* Applications */}
      <Reveal as="section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Key Applications</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our light/lux meter calibration services support critical applications across industries requiring precise illuminance measurements.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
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
              Our light measurement calibration services comply with all major photometric standards and regulations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {standards.map((standard, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift shadow-card text-center">
                <Award className="text-brand-700 mx-auto mb-3" size={32} />
                <h3 className="font-semibold text-gray-900">{standard}</h3>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Benefits */}
      <Reveal as="section" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Benefits of Professional Light Meter Calibration</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-brand-50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift text-center">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="text-brand-700" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Worker Safety</h3>
              <p className="text-gray-600">Ensure adequate workplace lighting for employee safety, comfort, and productivity.</p>
            </div>
            
            <div className="bg-brand-50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift text-center">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-brand-700" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Quality Control</h3>
              <p className="text-gray-600">Maintain consistent lighting conditions for inspection and quality control processes.</p>
            </div>
            
            <div className="bg-brand-50 rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift text-center">
              <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-brand-700" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Energy Efficiency</h3>
              <p className="text-gray-600">Optimize lighting systems for energy efficiency while maintaining required illumination levels.</p>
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
              A systematic approach ensuring accurate, reliable, and compliant light measurement calibration results.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-700 text-white rounded-full shadow-glow flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Pre-Assessment</h3>
              <p className="text-gray-600">Inspect meter condition and verify spectral response</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-700 text-white rounded-full shadow-glow flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Calibration</h3>
              <p className="text-gray-600">Perform calibration using certified light sources</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-700 text-white rounded-full shadow-glow flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Verification</h3>
              <p className="text-gray-600">Verify accuracy across illuminance range</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-brand-700 text-white rounded-full shadow-glow flex items-center justify-center text-2xl font-bold mx-auto mb-4">4</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Certification</h3>
              <p className="text-gray-600">Issue traceable calibration certificate</p>
            </div>
          </div>
          

        </div>
      </Reveal>

      
      <CTABanner
        title="Ready to calibrate your light meters?"
        text="Send us your lux and light meter list. We reply with a quote, on-site or in our Lahore lab."
        serviceId="light"
      />
    </div>
  );
};

export default LightLuxCalibration;