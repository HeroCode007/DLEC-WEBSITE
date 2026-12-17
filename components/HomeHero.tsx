import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, BadgeCheck, Building2, Clock, Phone } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { HERO_IMG } from '../imageAttrs';
import Gauge from './Gauge';
import {
  CERTIFICATIONS,
  CONTACT,
  DEFAULT_WHATSAPP_MESSAGE,
  HOME_HERO_IMAGE,
  STATS,
  telHref,
  whatsappHref,
} from '../siteConfig';

// Delays for the CSS entrance animations (seconds)
const d = (s: number) => ({ animationDelay: `${s}s` });

const Word = ({ children, delay }: { children: string; delay: number }) => (
  <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
    <span className="inline-block animate-word-up" style={d(delay)}>
      {children}
    </span>
  </span>
);

// Homepage hero: the promise, the two main actions, and a lab photo with
// floating cards (a dial that calibrates itself, client count, traceability).
// Entrances are CSS so the text is painted straight from the prerendered
// HTML; the floating and parallax motion is Framer Motion.
const HomeHero = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const cardsY = useTransform(scrollYProgress, [0, 1], [0, -60]);

  const line1 = ['Precision'];
  const line2 = ['calibration'];
  const line3 = ['services', 'in', 'Lahore,', 'Pakistan'];
  let w = 0;
  const next = () => 0.1 + w++ * 0.07;

  return (
    <section ref={ref} className="relative overflow-hidden bg-gradient-to-b from-brand-50 via-white to-white pb-32 pt-28 md:pb-40 md:pt-36">
      {/* backdrop: graph paper and two slow colour clouds */}
      <div className="absolute inset-0 bg-grid mask-fade" aria-hidden="true" />
      <div className="absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-brand-200/50 blur-3xl animate-aurora" aria-hidden="true" />
      <div className="absolute -left-40 top-1/3 h-[28rem] w-[28rem] rounded-full bg-accent-200/40 blur-3xl animate-aurora-slow" aria-hidden="true" />

      <div className="container-site relative grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-6">
          <p
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/80 px-4 py-1.5 text-sm font-medium text-brand-800 shadow-sm backdrop-blur animate-rise-in"
            style={d(0)}
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-accent-500 animate-pulse-ring" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-600" />
            </span>
            {CERTIFICATIONS.held} certified · Lahore, Pakistan
          </p>

          <h1 className="h-display text-gray-900">
            {line1.map((x) => (
              <Word key={x} delay={next()}>{x}</Word>
            ))}{' '}
            <span className="relative whitespace-nowrap text-brand-700">
              {line2.map((x, i) => (
                <span key={x}>
                  <Word delay={next()}>{x}</Word>
                  {i < line2.length - 1 ? ' ' : ''}
                </span>
              ))}
              <svg
                className="absolute -bottom-2 left-0 h-3 w-full text-accent-600"
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9 C 60 3, 140 2, 298 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  pathLength={1}
                  strokeDasharray="1"
                  className="animate-draw"
                  style={d(0.75)}
                />
              </svg>
            </span>{' '}
            {line3.map((x, i) => (
              <span key={x}>
                <Word delay={next()}>{x}</Word>
                {i < line3.length - 1 ? ' ' : ''}
              </span>
            ))}
          </h1>

          <p className="lead mt-7 max-w-xl animate-rise-in" style={d(0.55)}>
            Direct Line Engineering Corporation (DLEC) is your {CERTIFICATIONS.held} certified calibration partner.
            For over two decades our technicians have delivered accurate, traceable calibration on-site and in our
            laboratory, traceable to {CERTIFICATIONS.traceability}.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row animate-rise-in" style={d(0.7)}>
            <Link to="/contact#quote" className="btn-accent btn-shine px-8 py-4 text-lg">
              Get a Quote <ArrowRight size={20} aria-hidden="true" />
            </Link>
            <a
              href={whatsappHref(DEFAULT_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp px-8 py-4 text-lg"
            >
              <FaWhatsapp size={20} aria-hidden="true" /> WhatsApp
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-gray-600 animate-rise-in" style={d(0.85)}>
            <a href={telHref} className="inline-flex items-center gap-2 font-semibold text-brand-800 hover:text-accent-600">
              <Phone size={16} aria-hidden="true" /> {CONTACT.phoneDisplay}
            </a>
            <span className="inline-flex items-center gap-2">
              <Clock size={16} className="text-brand-600" aria-hidden="true" /> Mon - Sat, 9 AM - 5 PM
            </span>
          </div>
        </div>

        <div className="relative lg:col-span-6">
          <motion.div style={{ y: imgY }} className="relative mx-auto max-w-xl lg:max-w-none">
            <div
              className="absolute -inset-3 rotate-3 rounded-[2.25rem] bg-gradient-to-br from-brand-600 via-brand-800 to-accent-700 opacity-90 animate-zoom-soft"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[2rem] shadow-2xl ring-1 ring-black/5 animate-zoom-soft">
              {/* TODO(DLEC): swap for a real lab photo (HOME_HERO_IMAGE in siteConfig.ts) */}
              <img
                {...HERO_IMG}
                src={HOME_HERO_IMAGE.src}
                alt={HOME_HERO_IMAGE.alt}
                className="h-[22rem] w-full object-cover sm:h-[28rem] lg:h-[34rem]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-950/40 via-transparent to-transparent" aria-hidden="true" />
            </div>
          </motion.div>

          <motion.div style={{ y: cardsY }} className="pointer-events-none absolute inset-0">
            <motion.div
              className="absolute -bottom-10 -left-2 hidden sm:block lg:-left-12"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="animate-rise-in" style={d(1)}>
                <Gauge />
              </div>
            </motion.div>

            {STATS.clients.value !== null && (
              <motion.div
                className="absolute -right-2 top-8 lg:-right-6"
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <div className="flex items-center gap-3 rounded-2xl border border-white/60 bg-white/90 px-4 py-3 shadow-lift backdrop-blur-md animate-rise-in" style={d(1.15)}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-700 text-white">
                    <Building2 size={20} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block font-display text-xl font-bold leading-none text-brand-900">
                      {STATS.clients.value}
                      {STATS.clients.suffix}
                    </span>
                    <span className="text-xs font-medium text-gray-500">{STATS.clients.label.toLowerCase()}</span>
                  </span>
                </div>
              </motion.div>
            )}

            <motion.div
              className="absolute -bottom-6 right-4 hidden md:block"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            >
              <div className="flex items-center gap-2 rounded-full bg-brand-900 px-4 py-2.5 text-sm font-semibold text-white shadow-lift animate-rise-in" style={d(1.3)}>
                <BadgeCheck size={18} className="text-accent-300" aria-hidden="true" />
                Traceable to {CERTIFICATIONS.traceability}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HomeHero;
