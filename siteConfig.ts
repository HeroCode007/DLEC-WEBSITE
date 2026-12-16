// Single source of truth for DLEC contact details, hours and site-wide flags.
// Used by the Header, Footer, Contact page, service pages, quote form, 404 page
// and (through vite.config.ts) the JSON-LD and link-preview tags in index.html.
//
// Values marked TODO(DLEC Phase 0) are waiting on DLEC management to confirm.
// Do NOT add new phone numbers, emails, hours or claims here without that sign-off.

export const SITE_URL = 'https://directlineeng.com';

export const COMPANY = {
  name: 'Direct Line Engineering Corporation',
  shortName: 'DLEC',
  legalName: 'Direct Line Engineering Corporation (DLEC)',
  tagline: 'Professional calibration services ensuring precision, productivity, and profitability.',
};

export const CONTACT = {
  // TODO(DLEC Phase 0 #2): confirm this is the one official phone/WhatsApp number.
  // It was already used everywhere on the 2.0 site (in three different formats).
  phoneDisplay: '0321-4182021',
  phoneE164: '+923214182021',
  whatsappNumber: '923214182021', // digits only, for wa.me links

  // TODO(DLEC Phase 0 #2): pick ONE official email.
  // The 2.0 site showed mail.dlec@gmail.com (footer, JSON-LD, certificate page)
  // and calibrations.dlec@gmail.com (Contact page). Kept the one used in more places.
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
};

// TODO(DLEC Phase 0 #3): confirm real working hours. These are the hours the 2.0
// Contact page already showed (it said "PST"; Pakistan time is PKT, UTC+5).
export const HOURS = {
  timezone: 'PKT',
  rows: [
    { days: 'Monday - Saturday', time: '9:00 AM - 5:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  summary: 'Monday - Saturday, 9:00 AM - 5:00 PM PKT',
};

export const FLAGS = {
  // TODO(DLEC Phase 0 #3): the 2.0 site claimed "Emergency calibration services
  // available 24/7". Set to true ONLY if DLEC confirms this is really offered.
  emergency247: false,

  // TODO(DLEC Phase 0 #5): the client logo wall shows 34 customer logos.
  // Confirm DLEC has permission to show them before this goes live.
  showClientLogos: true,
};

// Link helpers
export const telHref = `tel:${CONTACT.phoneE164}`;
export const mailtoHref = `mailto:${CONTACT.email}`;
export const whatsappHref = (message?: string) =>
  `https://wa.me/${CONTACT.whatsappNumber}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

export const DEFAULT_WHATSAPP_MESSAGE =
  'Hello DLEC, I would like a quote for calibration services.';

// Default link-preview image (1200x630), generated from the logo.
// TODO(DLEC Phase 0 #6/#7): replace with a branded image or real lab photo.
export const OG_IMAGE = `${SITE_URL}/og-image.png`;
