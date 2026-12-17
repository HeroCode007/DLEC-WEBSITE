import { Link } from 'react-router-dom';
import { ArrowRight, Award, BadgeCheck, Building2, CalendarClock, Layers, Quote, ShieldCheck, Gauge as GaugeIcon } from 'lucide-react';
import Seo from './Seo';
import { PAGES } from './pages';
import Reveal, { RevealGroup, RevealItem } from './Reveal';
import { SERVICES } from './services';
import {
  CERTIFICATE_IMAGES,
  CERTIFICATIONS,
  FLAGS,
  STATS,
  TESTIMONIALS,
  VERIFY_CERTIFICATE_URL,
} from './siteConfig';
import HomeHero from './components/HomeHero';
import StatBar, { type StatItem } from './components/StatBar';
import SectionHeading from './components/SectionHeading';
import ServiceCard from './components/ServiceCard';
import ProcessSteps from './components/ProcessSteps';
import LogoWall from './components/LogoWall';
import CertBadge from './components/CertBadge';
import FAQ from './components/FAQ';
import CTABanner from './components/CTABanner';
import SpotlightCard from './components/SpotlightCard';
import { FAQS, INDUSTRIES, PROCESS, clientsIn } from './homeContent';
import { LAZY_IMG } from './imageAttrs';

// Phase 3 homepage, in the 10 sections of the 3.0 plan:
// 1 hero, 2 trust bar, 3 services, 4 how it works, 5 industries,
// 6 client logos, 7 testimonials (hidden until DLEC sends them),
// 8 certificates, 9 FAQ, 10 closing call to action.
// Certification wording follows DLEC's answers (17 Dec 2026): ISO 9001:2015
// held, ISO/IEC 17025 in progress, never "accredited".

const trustItems: StatItem[] = [
  { icon: Award, value: CERTIFICATIONS.held, label: 'Certified quality system' },
  ...(
    [
      [CalendarClock, STATS.years],
      [Building2, STATS.clients],
      [Layers, STATS.services],
      [GaugeIcon, STATS.instruments],
    ] as const
  )
    .filter(([, s]) => s.value !== null)
    .map(([icon, s]) => ({ icon, value: s.value as number, suffix: s.suffix, label: s.label })),
].slice(0, 4);

const HomePage = () => (
  <div className="pt-0">
    <Seo page={PAGES.home} />

    {/* 1. Hero */}
    <HomeHero />

    {/* 2. Trust bar, overlapping the hero */}
    <div className="container-site relative z-10 -mt-16 md:-mt-24">
      <StatBar items={trustItems} />
    </div>

    {/* 3. Services */}
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="container-site">
        <SectionHeading
          id="services-title"
          eyebrow="What we calibrate"
          title={
            <>
              Ten calibration disciplines, <span className="text-brand-700">one trusted lab</span>
            </>
          }
          intro="On-site and in-lab calibration with traceable certificates, so your instruments stay accurate and your audits stay clean."
        />
        <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
          {SERVICES.map((s, i) => (
            <RevealItem key={s.id} variant="zoom" className={i === SERVICES.length - 1 ? 'lg:col-start-2' : ''}>
              <ServiceCard service={s} index={i} />
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>

    {/* 4. How it works */}
    <section className="section relative overflow-hidden bg-gray-50" aria-labelledby="process-title">
      <div className="absolute inset-0 bg-grid mask-fade opacity-60" aria-hidden="true" />
      <div className="container-site relative">
        <SectionHeading
          id="process-title"
          eyebrow="How it works"
          title="From request to certificate in four steps"
          intro="One point of contact from your first message to the signed certificate."
        />
        <ProcessSteps steps={PROCESS} />
        <Reveal className="mt-14 text-center" delay={0.2}>
          <Link to="/contact#quote" className="btn-primary btn-shine">
            Start with a quote <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </Reveal>
      </div>
    </section>

    {/* 5. Industries */}
    <section className="section" aria-labelledby="industries-title">
      <div className="container-site">
        <SectionHeading
          id="industries-title"
          eyebrow="Industries we serve"
          title="Calibration for the industries that keep Pakistan running"
        />
        <RevealGroup className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.07}>
          {INDUSTRIES.map((ind) => {
            const Icon = ind.icon;
            const names = clientsIn(ind.category);
            return (
              <RevealItem key={ind.name} variant="rise">
                <SpotlightCard className="card group relative h-full overflow-hidden p-7 transition-all duration-500 hover:-translate-y-1 hover:shadow-lift">
                  <div
                    className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-brand-50 transition-transform duration-700 group-hover:scale-[2.2]"
                    aria-hidden="true"
                  />
                  <div className="relative">
                    <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-700 text-white shadow-md transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon size={24} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <h3 className="mb-2 text-xl font-semibold">{ind.name}</h3>
                    <p className="mb-5 text-gray-600 leading-relaxed">{ind.text}</p>
                    {names.length > 0 && (
                      <p className="text-sm text-gray-500">
                        <span className="font-semibold text-brand-800">Clients include </span>
                        {names.join(', ')}
                      </p>
                    )}
                  </div>
                </SpotlightCard>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </div>
    </section>

    {/* 6. Client logo wall (DLEC confirmed permission to show logos, 17 Dec 2026) */}
    {FLAGS.showClientLogos && <LogoWall />}

    {/* 7. Testimonials: hidden until DLEC sends real quotes (siteConfig.ts) */}
    {FLAGS.showTestimonials && TESTIMONIALS.length > 0 && (
      <section className="section" aria-labelledby="testimonials-title">
        <div className="container-site">
          <SectionHeading id="testimonials-title" eyebrow="What clients say" title="Trusted for accuracy, valued for service" />
          <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <RevealItem key={t.name} as="article" className="card relative h-full p-8">
                <Quote size={36} className="mb-4 text-accent-200" aria-hidden="true" />
                <blockquote className="mb-6 text-lg leading-relaxed text-gray-700">“{t.quote}”</blockquote>
                <footer className="text-sm">
                  <span className="block font-semibold text-gray-900">{t.name}</span>
                  <span className="text-gray-500">
                    {t.role}, {t.company}
                  </span>
                </footer>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>
    )}

    {/* 8. Certificates */}
    <section className="section relative overflow-hidden bg-gradient-to-b from-white to-brand-50/60" aria-labelledby="certs-title">
      <div className="container-site">
        <SectionHeading
          id="certs-title"
          eyebrow="Quality you can check"
          title="Certified quality, traceable measurements"
          intro="Our quality system and our reference standards are what make every certificate we issue worth trusting."
        />
        <RevealGroup className="grid gap-6 md:grid-cols-3">
          <RevealItem>
            <CertBadge icon={Award} title={CERTIFICATIONS.held} status="held">
              DLEC's quality management system is certified to {CERTIFICATIONS.held}.
            </CertBadge>
          </RevealItem>
          <RevealItem>
            <CertBadge icon={ShieldCheck} title={CERTIFICATIONS.inProgress} status="in-progress">
              We are working towards {CERTIFICATIONS.inProgress} for our calibration laboratory.
            </CertBadge>
          </RevealItem>
          <RevealItem>
            <CertBadge icon={BadgeCheck} title="Traceable standards" status="info">
              Our measurements are traceable to {CERTIFICATIONS.traceability}.
            </CertBadge>
          </RevealItem>
        </RevealGroup>

        {/* TODO(DLEC): certificate scans go in CERTIFICATE_IMAGES (siteConfig.ts) */}
        {CERTIFICATE_IMAGES.length > 0 && (
          <RevealGroup className="mt-10 flex flex-wrap justify-center gap-6">
            {CERTIFICATE_IMAGES.map((img) => (
              <RevealItem key={img.src} variant="zoom">
                <img
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  {...LAZY_IMG}
                  className="h-72 w-auto rounded-xl border border-gray-200 bg-white p-2 shadow-card transition-transform duration-500 hover:-rotate-1 hover:scale-[1.03]"
                />
              </RevealItem>
            ))}
          </RevealGroup>
        )}

        {/* TODO(DLEC): turn on when there is a public certificate check page */}
        {FLAGS.showCertificateVerify && VERIFY_CERTIFICATE_URL && (
          <Reveal className="mt-10 text-center">
            <a href={VERIFY_CERTIFICATE_URL} className="btn-outline">
              <BadgeCheck size={18} aria-hidden="true" /> Verify a certificate
            </a>
          </Reveal>
        )}
      </div>
    </section>

    {/* 9. FAQ */}
    <section className="section" aria-labelledby="faq-title">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading
            id="faq-title"
            align="left"
            eyebrow="FAQ"
            title="Questions we hear often"
            intro={
              <>
                Something else on your mind?{' '}
                <Link to="/contact" className="font-semibold text-brand-700 underline underline-offset-4 hover:text-accent-600">
                  Ask us
                </Link>
                .
              </>
            }
          />
        </div>
        <Reveal className="lg:col-span-8" delay={0.1}>
          <FAQ items={FAQS} />
        </Reveal>
      </div>
    </section>

    {/* 10. Closing call to action */}
    <CTABanner />
  </div>
);

export default HomePage;
