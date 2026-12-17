import { CheckCircle, RefreshCw, CalendarCheck2, PhoneCall, ClipboardList, ShieldCheck, Building2, BadgeCheck, Hourglass, Link2 } from 'lucide-react';
import Seo from './Seo';
import { PAGES } from './pages';
import EminentCustomersSection from './EminentCustomersSection';
import PageHero from './components/PageHero';
import SectionHeading from './components/SectionHeading';
import SpotlightCard from './components/SpotlightCard';
import CertBadge from './components/CertBadge';
import CTABanner from './components/CTABanner';
import { RevealGroup, RevealItem } from './Reveal';
import { CERTIFICATIONS, FLAGS } from './siteConfig';

// Phase 3: About page on the shared design. Copy is the 2.0 copy; the
// certification block uses only the wording DLEC confirmed (17 Dec 2026).

const features = [
  {
    icon: ClipboardList,
    title: 'Tailored Solutions',
    description: 'Customized calibration programs based on your specific equipment, compliance needs, and workflows.',
  },
  {
    icon: ShieldCheck,
    title: 'Clear Communication',
    description: 'Detailed reports, transparent discussions, and actionable recommendations at every stage.',
  },
  {
    icon: CalendarCheck2,
    title: 'Flexible Service Delivery',
    description: 'Choose between on-site or in-lab services, whatever suits your schedule and operations best.',
  },
  {
    icon: RefreshCw,
    title: 'Proactive Partnership',
    description: 'Routine calibration scheduling to prevent drift and reduce unexpected downtime.',
  },
  {
    icon: PhoneCall,
    title: 'Support Beyond Calibration',
    description: 'Technical guidance and regular follow-ups to keep your systems compliant and competitive.',
  },
];

const outcomes = [
  'Improved Equipment Performance',
  'Enhanced Regulatory Compliance',
  'Reduced Operational Risks',
  'Greater Peace of Mind',
];

const AboutPage = () => (
  <div className="pt-[4.5rem]">
    <Seo page={PAGES.about} />
    <PageHero
      icon={Building2}
      eyebrow="About DLEC"
      title="The Proactive"
      highlight="Calibration Vendor"
      description="At DLEC, we go beyond calibration, offering a proactive and customer-first approach that ensures precision, trust, and operational success across industries."
    />

    {/* How we work */}
    <section className="section bg-white">
      <div className="container-site">
        <SectionHeading
          eyebrow="How we work"
          title="A customer-first calibration partner"
          intro="Five things you can count on when DLEC looks after your instruments."
        />
        <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <RevealItem key={f.title} className="h-full">
                <SpotlightCard className="card group h-full p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-all duration-300 group-hover:-rotate-6 group-hover:bg-brand-700 group-hover:text-white">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mb-2 text-lg font-semibold text-gray-900">{f.title}</h3>
                  <p className="text-gray-600">{f.description}</p>
                </SpotlightCard>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>

    {/* Outcomes */}
    <section className="section bg-gray-50">
      <div className="container-site">
        <SectionHeading eyebrow="The result" title="What this means for you" />
        <RevealGroup as="ul" className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2">
          {outcomes.map((item) => (
            <RevealItem as="li" key={item} variant="left" className="flex items-center gap-3 rounded-2xl border border-gray-200 bg-white px-5 py-4 font-medium text-gray-800 shadow-sm">
              <CheckCircle className="h-6 w-6 shrink-0 text-emerald-600" aria-hidden="true" />
              {item}
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>

    {/* Certifications */}
    <section className="section bg-white">
      <div className="container-site">
        <SectionHeading eyebrow="Quality" title="Certifications and traceability" />
        <RevealGroup className="grid gap-6 md:grid-cols-3">
          <RevealItem className="h-full">
            <CertBadge icon={BadgeCheck} title={CERTIFICATIONS.held} status="held">
              Our quality management system is certified to {CERTIFICATIONS.held}.
            </CertBadge>
          </RevealItem>
          <RevealItem className="h-full">
            <CertBadge icon={Hourglass} title={CERTIFICATIONS.inProgress} status="in-progress">
              We are working towards {CERTIFICATIONS.inProgress} for our calibration laboratory.
            </CertBadge>
          </RevealItem>
          <RevealItem className="h-full">
            <CertBadge icon={Link2} title={`Traceable to ${CERTIFICATIONS.traceability}`} status="info">
              Our reference standards are traceable to {CERTIFICATIONS.traceability}.
            </CertBadge>
          </RevealItem>
        </RevealGroup>
      </div>
    </section>

    {/* Client logo wall (DLEC confirmed permission to show logos, 17 Dec 2026) */}
    {FLAGS.showClientLogos && <EminentCustomersSection showGridOnly />}

    <CTABanner />
  </div>
);

export default AboutPage;
