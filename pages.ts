// One list of every public page: its URL, the title and description that go
// into <title>, meta description and link previews, the breadcrumb name, and
// (for service pages) the schema.org Service data.
//
// Used by Seo.tsx on each page, by prerender.mjs (which pages to render to
// static HTML) and by the build-time sitemap. Add a page here and it gets
// prerendered and listed in the sitemap automatically.
//
// Titles and descriptions are the 2.0/Phase 1 wording, moved here unchanged.

import { CONTACT } from './siteConfig';

export interface ServiceSchema {
  /** schema.org serviceType, e.g. "Pressure calibration" */
  serviceType: string;
  /** Plain list of instruments covered, taken from the page itself */
  covers?: string[];
}

export interface PageMeta {
  path: string;
  title: string;
  description: string;
  /** Name used in the breadcrumb trail (BreadcrumbList JSON-LD) */
  breadcrumb: string;
  /** Source file, used for the sitemap's lastmod date */
  source: string;
  service?: ServiceSchema;
  /** Keep out of search results and the sitemap */
  noindex?: boolean;
  /** Hero image to preload on this page (path under /images, without extension) */
  heroImage?: string;
}

export const PAGES = {
  home: {
    path: '/',
    title: 'Calibration Services in Lahore | DLEC | ISO 9001:2015 Certified',
    description:
      'Looking for professional calibration services in Lahore? DLEC is an ISO 9001:2015 certified company providing high-accuracy temperature, scale, pressure, electrical, and force calibration. On-site & lab services.',
    breadcrumb: 'Home',
    source: 'HomePage.tsx',
    heroImage: '/images/home-hero',
  },
  about: {
    path: '/about',
    title: 'About DLEC | Leading Calibration Company in Lahore, Pakistan',
    description:
      'Direct Line Engineering Corporation (DLEC) is a premier proactive calibration vendor in Lahore. Serving industrial and laboratory clients across Pakistan with traceable, certified testing.',
    breadcrumb: 'About',
    source: 'AboutPage.tsx',
  },
  contact: {
    path: '/contact',
    title: 'Contact DLEC Calibration Lahore | Request a Free Quote',
    description: `Contact DLEC at our Lahore office on College Road to schedule on-site or laboratory calibration services. Phone: ${CONTACT.phoneDisplay}. Fast, traceable calibration services.`,
    breadcrumb: 'Contact',
    source: 'ContactPage.tsx',
  },
  temperature: {
    path: '/services/temperature-calibration',
    title: 'Temperature Calibration Services in Lahore | DLEC',
    description:
      'Get ISO certified temperature calibration services in Lahore. Accurate calibration for thermocouples, medical freezers, autoclaves, and data loggers by DLEC.',
    breadcrumb: 'Temperature Calibration',
    source: 'TemperatureCalibration.tsx',
    service: { serviceType: 'Temperature calibration' },
    heroImage: '/images/temperature',
  },
  pressure: {
    path: '/services/pressure-calibration',
    title: 'Pressure Gauge Calibration Services in Lahore | DLEC',
    description:
      'Traceable pressure & manometer calibration services in Lahore, Pakistan. Maintain accuracy in industrial operations with fast turnaround by DLEC.',
    breadcrumb: 'Pressure Calibration',
    source: 'PressureCalibration.tsx',
    service: { serviceType: 'Pressure calibration' },
    heroImage: '/images/pressure',
  },
  weighing: {
    path: '/services/weighing-scales-calibration',
    title: 'Weighing & Scales Calibration Services in Lahore | DLEC',
    description:
      'ISO certified industrial scale & laboratory balance calibration in Lahore. Fast, traceable weights and balances testing to ensure measurement accuracy.',
    breadcrumb: 'Weighing & Scales Calibration',
    source: 'WeighingScalesCalibration.tsx',
    service: { serviceType: 'Weighing scale and balance calibration' },
    heroImage: '/images/weighing',
  },
  sound: {
    path: '/services/sound-level-calibration',
    title: 'Sound & Noise Level Meter Calibration Lahore | DLEC',
    description:
      'Professional sound and noise meter calibration in Lahore. Ensure occupational safety and pak-EPA environmental noise regulations compliance with DLEC.',
    breadcrumb: 'Sound Level Calibration',
    source: 'SoundLevelCalibration.tsx',
    service: { serviceType: 'Sound level meter calibration' },
    heroImage: '/images/sound',
  },
  light: {
    path: '/services/light-lux-calibration',
    title: 'Light & Lux Meter Calibration Services in Lahore | DLEC',
    description:
      'Certified lux meter and light sensor calibration in Lahore. Precise photometric and illuminance testing for safety and quality compliance by DLEC.',
    breadcrumb: 'Light/Lux Meter Calibration',
    source: 'LightLuxCalibration.tsx',
    service: { serviceType: 'Lux meter calibration' },
    heroImage: '/images/light-lux',
  },
  flow: {
    path: '/services/flow-equipment-calibration',
    title: 'Flow Meter & Fluid Equipment Calibration Lahore | DLEC',
    description:
      'Expert flow meter calibration services in Lahore, Pakistan. Fast on-site and in-lab water and fluid sensor calibration by DLEC.',
    breadcrumb: 'Flow Equipment Calibration',
    source: 'FlowEquipmentCalibration.tsx',
    service: { serviceType: 'Flow meter calibration' },
    heroImage: '/images/flow',
  },
  electrical: {
    path: '/services/electrical-test-calibration',
    title: 'Electrical Test Equipment Calibration in Lahore | DLEC',
    description:
      'Get multimeters, clamp meters, and electrical testers calibrated in Lahore, Pakistan. Fast, traceable ISO compliance electrical testing services by DLEC.',
    breadcrumb: 'Electrical Test Equipment Calibration',
    source: 'ElectricalTestCalibration.tsx',
    service: { serviceType: 'Electrical test equipment calibration' },
    heroImage: '/images/electrical',
  },
  force: {
    path: '/services/force-calibration',
    title: 'Load Cell & Force Calibration Services in Lahore | DLEC',
    description:
      'Certified load cell & force measurement calibration in Lahore (5N to 2000kN). High-accuracy testing for tensile and compression equipment by DLEC.',
    breadcrumb: 'Force Calibration',
    source: 'ForceCalibration.tsx',
    service: { serviceType: 'Force and load cell calibration' },
    heroImage: '/images/force',
  },
  glassware: {
    path: '/services/glassware-calibration',
    title: 'Glassware & Volumetric Calibration Services in Lahore | DLEC',
    description:
      'Precise laboratory glassware, pipette, and volumetric instrument calibration in Lahore, Pakistan. Stay audit-ready with fully traceable certificates by DLEC.',
    breadcrumb: 'Glassware Calibration',
    source: 'GlasswareCalibration.tsx',
    service: { serviceType: 'Laboratory glassware calibration' },
    heroImage: '/images/glassware',
  },
  lineLength: {
    path: '/services/line-length-dimensions-calibration',
    title: 'Line Length & Dimensional Calibration in Lahore | DLEC',
    description:
      'Precise dimensional calibration in Lahore for micrometers, vernier calipers, rulers, tape measures, and height gauges by DLEC. High-accuracy measurement assurance.',
    breadcrumb: 'Line Length & Dimensions Calibration',
    source: 'LineLengthCalibrationPage.tsx',
    service: { serviceType: 'Dimensional calibration' },
    heroImage: '/images/line-length',
  },
  privacy: {
    path: '/privacy-policy',
    title: 'Privacy Policy | DLEC Calibration Services',
    description:
      'How Direct Line Engineering Corporation (DLEC) handles the information you send through this website, such as quote requests.',
    breadcrumb: 'Privacy Policy',
    source: 'PrivacyPolicyPage.tsx',
  },
  terms: {
    path: '/terms',
    title: 'Terms of Use | DLEC Calibration Services',
    description: 'Terms for using the Direct Line Engineering Corporation (DLEC) website.',
    breadcrumb: 'Terms of Use',
    source: 'TermsPage.tsx',
  },
  notFound: {
    path: '/404',
    title: 'Page Not Found | DLEC Calibration Services',
    description: 'The page you were looking for could not be found.',
    breadcrumb: 'Page not found',
    source: 'NotFoundPage.tsx',
    noindex: true,
  },
} satisfies Record<string, PageMeta>;

export type PageKey = keyof typeof PAGES;

/** Every page that gets its own prerendered HTML file. */
export const ALL_PAGES: PageMeta[] = Object.values(PAGES);
