// Homepage copy for the Phase 3 sections: the process, industries and FAQ.
// Every answer uses only facts DLEC has confirmed (siteConfig.ts) or that the
// 2.0 site already stated. No prices, turnaround times or new claims.
// TODO(DLEC): review the FAQ wording; add more questions when DLEC sends them
// (then the FAQ schema can be added to the JSON-LD, see docs/PHASE2_NOTES.md).

import { Link } from 'react-router-dom';
import {
  ClipboardList,
  Truck,
  Microscope,
  FileCheck2,
  UtensilsCrossed,
  Pill,
  Factory,
  Zap,
  Landmark,
  Shirt,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { Step } from './components/ProcessSteps';
import type { FaqItem } from './components/FAQ';
import { CLIENT_PARTNERS, type ClientPartner } from './EminentCustomersSection';
import { CERTIFICATIONS, CONTACT, HOURS, telHref, mailtoHref } from './siteConfig';

export const PROCESS: Step[] = [
  {
    icon: ClipboardList,
    title: 'Request a quote',
    text: 'Send the quote form, call or WhatsApp us with your instruments, quantities and ranges.',
  },
  {
    icon: Truck,
    title: 'Pickup or on-site visit',
    text: 'We collect your instruments for our Lahore lab, or our technicians come to your site.',
  },
  {
    icon: Microscope,
    title: 'Calibrate',
    text: `Each instrument is checked against reference standards traceable to ${CERTIFICATIONS.traceability}.`,
  },
  {
    icon: FileCheck2,
    title: 'Certificate',
    text: 'You receive a calibration certificate with the results, ready for your audits.',
  },
];

export interface Industry {
  name: string;
  category: ClientPartner['category'];
  icon: LucideIcon;
  text: string;
}

export const INDUSTRIES: Industry[] = [
  {
    name: 'Pharmaceuticals',
    category: 'Pharmaceuticals & Health',
    icon: Pill,
    text: 'Temperature, weighing and pressure instruments that quality audits depend on.',
  },
  {
    name: 'Food & beverage',
    category: 'Food & Beverage',
    icon: UtensilsCrossed,
    text: 'Thermometers, scales and flow meters behind food safety and consistent product.',
  },
  {
    name: 'Textiles & packaging',
    category: 'Textiles & Packaging',
    icon: Shirt,
    text: 'Force, length and weighing instruments for quality control on the line.',
  },
  {
    name: 'Steel & cement',
    category: 'Heavy Industry & Steel',
    icon: Factory,
    text: 'Load cells, pressure gauges and temperature sensors in heavy-duty plants.',
  },
  {
    name: 'Energy & automotive',
    category: 'Automotive & Energy',
    icon: Zap,
    text: 'Electrical test equipment, pressure gauges and force instruments for safe operation.',
  },
  {
    name: 'Construction & infrastructure',
    category: 'Logistics & Infrastructure',
    icon: Landmark,
    text: 'Force, length and pressure instruments for engineering and civil projects.',
  },
];

/** Up to three client names from the logo list for an industry */
export const clientsIn = (category: ClientPartner['category'], n = 3) =>
  CLIENT_PARTNERS.filter((c) => c.category === category)
    .slice(0, n)
    .map((c) => c.name.replace(/\s*\(.*\)$/, ''));

export const FAQS: FaqItem[] = [
  {
    q: 'Do you calibrate on-site or in your lab?',
    a: 'Both. We calibrate in our laboratory in Lahore, or our technicians come to your site to keep downtime low. Tell us which suits you when you ask for a quote.',
  },
  {
    q: 'Which instruments can you calibrate?',
    a: (
      <>
        Temperature, pressure, weighing and scales, sound level, light/lux, flow, electrical test equipment, force,
        glassware, and line length and dimensional instruments. See the{' '}
        <a href="#services" className="font-semibold text-brand-700 underline underline-offset-4 hover:text-accent-600">
          services
        </a>{' '}
        for details.
      </>
    ),
  },
  {
    q: 'Are your calibrations traceable?',
    a: `Yes. Our calibrations are traceable to ${CERTIFICATIONS.traceability}, and you receive a calibration certificate with the results.`,
  },
  {
    q: 'What certifications does DLEC hold?',
    a: `DLEC is ${CERTIFICATIONS.held} certified. ${CERTIFICATIONS.inProgress} is in progress.`,
  },
  {
    q: 'How do I get a quote?',
    a: (
      <>
        Fill in the{' '}
        <Link to="/contact#quote" className="font-semibold text-brand-700 underline underline-offset-4 hover:text-accent-600">
          quote form
        </Link>
        , call{' '}
        <a href={telHref} className="font-semibold text-brand-700 underline underline-offset-4 hover:text-accent-600">
          {CONTACT.phoneDisplay}
        </a>
        , message us on WhatsApp, or email{' '}
        <a href={mailtoHref} className="font-semibold text-brand-700 underline underline-offset-4 hover:text-accent-600">
          {CONTACT.email}
        </a>
        . A list of your instruments, quantities and ranges helps us quote quickly.
      </>
    ),
  },
  {
    q: 'What are your working hours?',
    a: `${HOURS.summary}. We are closed on Sunday.`,
  },
  {
    q: 'Do you serve clients outside Lahore?',
    a: 'Yes. Our office is in Lahore and we serve industrial and laboratory clients across Pakistan.',
  },
];
