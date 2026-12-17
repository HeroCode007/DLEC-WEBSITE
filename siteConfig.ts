// Single source of truth for DLEC contact details, hours and site-wide flags.
// Used by the Header, Footer, Contact page, service pages, quote form, 404 page
// and (through vite.config.ts) the JSON-LD and link-preview tags in index.html.
//
// Contact details, hours, logo permission and certifications were confirmed by
// DLEC on 17 Dec 2026. Values still marked TODO are waiting on DLEC.
// Do NOT add new phone numbers, emails, hours or claims here without DLEC's sign-off.

export const SITE_URL = 'https://directlineeng.com';

export const COMPANY = {
  name: 'Direct Line Engineering Corporation',
  shortName: 'DLEC',
  legalName: 'Direct Line Engineering Corporation (DLEC)',
  tagline: 'Professional calibration services ensuring precision, productivity, and profitability.',
};

export const CONTACT = {
  // Confirmed by DLEC (17 Dec 2026). The first number is the primary one and
  // the WhatsApp number; it is the one used for "Call Now" buttons and JSON-LD.
  phoneDisplay: '0321-4182021',
  phoneE164: '+923214182021',
  whatsappNumber: '923214182021', // digits only, for wa.me links

  // Second number, shown on the Contact page and in the footer.
  phone2Display: '0300-4961239',
  phone2E164: '+923004961239',

  // Confirmed by DLEC (17 Dec 2026) as the one official email.
  email: 'mail.dlec@gmail.com',

  address: {
    street: '284-E Block PGECHS-2, College Road',
    city: 'Lahore',
    country: 'Pakistan',
    countryCode: 'PK',
  },
  mapsUrl:
    'https://www.google.com/maps/place/Direct+Line+Engineering+Corporation/@31.4193528,74.2760707,17z/data=!3m1!4b1!4m6!3m5!1s0x3919017e670ac103:0xe27757c3a11aeeab!8m2!3d31.4193482!4d74.2786456!16s%2Fg%2F11c2q2kx3b?entry=ttu',
  facebookUrl: 'https://www.facebook.com/calibrations/',
  // TODO(DLEC): official LinkedIn company page URL. Added to the JSON-LD
  // "sameAs" list once filled in.
  linkedinUrl: '',
  // Map pin of DLEC's office, read from the Google Maps link above
  // (the !3d / !4d values). Used for "geo" in the JSON-LD.
  geo: { latitude: 31.4193482, longitude: 74.2786456 },
};

// Confirmed by DLEC (17 Dec 2026): Monday to Saturday 9 to 5, Sunday off.
// Pakistan time is PKT (UTC+5).
export const HOURS = {
  timezone: 'PKT',
  rows: [
    { days: 'Monday - Saturday', time: '9:00 AM - 5:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  summary: 'Monday - Saturday, 9:00 AM - 5:00 PM PKT',
  // schema.org short form, used in the JSON-LD "openingHours"
  short: ['Mo-Sa 09:00-17:00'],
  // schema.org format, used in the JSON-LD
  schema: [{ days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '17:00' }],
};

export const FLAGS = {
  // TODO(DLEC Phase 0 #3): the 2.0 site claimed "Emergency calibration services
  // available 24/7". Set to true ONLY if DLEC confirms this is really offered.
  emergency247: false,

  // DLEC confirmed permission to show client logos (17 Dec 2026).
  showClientLogos: true,

  // Phase 3 homepage sections that wait on DLEC material. Each one stays
  // hidden until the material below is filled in AND its flag is set to true,
  // so the live site never shows an empty or made-up block.
  // TODO(DLEC): real client quotes, with the client's permission (TESTIMONIALS).
  showTestimonials: false,
  // TODO(DLEC): a public page where a customer can check a certificate
  // (VERIFY_CERTIFICATE_URL). The full StackCP build has /certificate; the
  // Vercel build does not, so this stays off until there is one public page.
  showCertificateVerify: false,
};

// Certifications and traceability, as confirmed by DLEC (17 Dec 2026).
// Do not describe DLEC as "accredited" anywhere until ISO/IEC 17025 is granted.
export const CERTIFICATIONS = {
  held: 'ISO 9001:2015',
  inProgress: 'ISO/IEC 17025',
  // TODO(DLEC): DLEC listed "PCSIR, ASTM, NPL". PCSIR and NPL are measurement
  // institutes; ASTM publishes test standards, so it is used only where the site
  // describes standards followed. Confirm this wording.
  traceability: 'PCSIR and NPL',
};

// Analytics: off until DLEC picks a provider. Set provider to 'ga4' with a
// G-XXXXXXX measurement ID, or 'plausible' with the site's domain as id.
// While either field is empty nothing loads and no events are sent.
// TODO(DLEC): choose GA4 or Plausible. When set, add its script and data
// hosts to the Content-Security-Policy in vercel.json (see docs/PHASE2_NOTES.md).
export const ANALYTICS: { provider: '' | 'ga4' | 'plausible'; id: string } = {
  provider: '',
  id: '',
};

// Quote form: DLEC's Formspree form (sends to mail.dlec@gmail.com).
// The form ID is public by design. VITE_QUOTE_FORM_ENDPOINT overrides it if set.
export const QUOTE_FORM_ENDPOINT = 'https://formspree.io/f/xjkopwjn';

// Link helpers
export const telHref = `tel:${CONTACT.phoneE164}`;
export const tel2Href = `tel:${CONTACT.phone2E164}`;
export const mailtoHref = `mailto:${CONTACT.email}`;
export const whatsappHref = (message?: string) =>
  `https://wa.me/${CONTACT.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello DLEC, I would like a quote for calibration services.';

// Default link-preview image (1200x630), generated from the logo.
// TODO(DLEC Phase 0 #6/#7): replace with a branded image or real lab photo.
export const OG_IMAGE = `${SITE_URL}/og-image.png`;

// Used by the JSON-LD (vite.config.ts and Seo.tsx).
export const BUSINESS_ID = `${SITE_URL}/#business`;
export const LOGO_URL = `${SITE_URL}/images/dlec-logo.png`;

// ---------------------------------------------------------------------------
// Phase 3 content that waits on DLEC (see docs/PHASE3_NOTES.md)
// ---------------------------------------------------------------------------

// Homepage proof numbers. Only numbers DLEC has given are shown.
// `value: null` hides that number everywhere.
export interface Stat {
  value: number | null;
  suffix?: string;
  label: string;
}
export const STATS: Record<'clients' | 'years' | 'services' | 'instruments', Stat> = {
  // Confirmed by DLEC (17 Dec 2026): more than 100 clients.
  clients: { value: 100, suffix: '+', label: 'Clients served' },
  // TODO(DLEC): founding year. "20+" comes from the 2.0 site's own wording
  // ("for over two decades"). Replace with the exact number when DLEC gives it.
  years: { value: 20, suffix: '+', label: 'Years of calibration' },
  // Counted from services.ts.
  services: { value: 10, label: 'Calibration disciplines' },
  // TODO(DLEC): instruments calibrated per year. Hidden until given.
  instruments: { value: null, suffix: '+', label: 'Instruments calibrated a year' },
};

// TODO(DLEC): real testimonials, each with the client's permission. Shown
// only when FLAGS.showTestimonials is true and this list is not empty.
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
}
export const TESTIMONIALS: Testimonial[] = [];

// TODO(DLEC): scans of the ISO 9001:2015 certificate (and later ISO/IEC 17025),
// as images in public/images/certificates/. Each one shows next to its badge.
export const CERTIFICATE_IMAGES: { src: string; alt: string; width: number; height: number }[] = [];

// TODO(DLEC): address of the public certificate check page.
export const VERIFY_CERTIFICATE_URL = '';

// TODO(DLEC Phase 0 #6): a real photo of the DLEC lab or a technician at work.
// Until then the homepage uses the photo the 2.0 site used.
export const HOME_HERO_IMAGE = {
  src: 'https://i.postimg.cc/Ls2KBnMN/main.jpg',
  alt: 'Engineer calibrating equipment in a professional lab',
  isPlaceholder: true,
};
