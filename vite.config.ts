import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { COMPANY, CONTACT, HOURS, SITE_URL, OG_IMAGE, BUSINESS_ID, LOGO_URL } from './siteConfig';

// Builds the LocalBusiness JSON-LD from siteConfig.ts so the phone, email and
// address in index.html always match the Footer and Contact page.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': BUSINESS_ID,
  name: COMPANY.legalName,
  alternateName: 'DLEC Calibration Services',
  description:
    'ISO 9001:2015 certified calibration company in Lahore, Pakistan, providing traceable on-site and laboratory calibration for temperature, pressure, weighing scales, sound level, light/lux, flow, electrical test equipment, and force measurement instruments.',
  url: `${SITE_URL}/`,
  telephone: CONTACT.phoneE164,
  email: CONTACT.email,
  image: OG_IMAGE,
  logo: LOGO_URL,
  hasMap: CONTACT.mapsUrl,
  geo: {
    '@type': 'GeoCoordinates',
    latitude: CONTACT.geo.latitude,
    longitude: CONTACT.geo.longitude,
  },
  // priceRange is left out until DLEC gives one.
  address: {
    '@type': 'PostalAddress',
    streetAddress: CONTACT.address.street,
    addressLocality: CONTACT.address.city,
    addressCountry: CONTACT.address.countryCode,
  },
  openingHours: HOURS.short,
  openingHoursSpecification: HOURS.schema.map((h) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: h.days,
    opens: h.opens,
    closes: h.closes,
  })),
  areaServed: { '@type': 'City', name: 'Lahore' },
  sameAs: [CONTACT.facebookUrl, CONTACT.linkedinUrl].filter(Boolean),
};

const siteHtml = (): Plugin => ({
  name: 'dlec-site-html',
  transformIndexHtml(html) {
    return html
      .replace('%JSON_LD%', JSON.stringify(jsonLd, null, 2).replace(/</g, '\\u003c'))
      .split('%OG_IMAGE%')
      .join(OG_IMAGE);
  },
});

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), siteHtml()],
  // Build-time prerender (entry-server.tsx): bundle packages whose Node build
  // can't be imported by name from ESM.
  ssr: {
    noExternal: ['react-helmet-async'],
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
