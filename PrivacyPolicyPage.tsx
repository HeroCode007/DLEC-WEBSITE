import { Link } from 'react-router-dom';
import LegalPage from './LegalPage';
import { PAGES } from './pages';
import { COMPANY, CONTACT, mailtoHref } from './siteConfig';

// TODO(DLEC review): plain-language draft written for the 3.0 rebuild. It only
// describes what this website actually does today. DLEC should read it (and
// have it checked if they want legal advice) before 3.0 goes live.
// If analytics is switched on (siteConfig.ts ANALYTICS), update the
// "Cookies and analytics" section first.
const PrivacyPolicyPage = () => (
  <LegalPage page={PAGES.privacy} heading="Privacy Policy" updated="17 December 2026">
    <p>
      This page explains what information {COMPANY.name} ({COMPANY.shortName}) receives through this website and what we
      do with it.
    </p>

    <h2>What we receive</h2>
    <ul>
      <li>
        <strong>Quote requests.</strong> When you send the quote form we receive the details you type in: your name,
        email address, phone number (optional), company, the service you need and your message, plus the address of the
        page you sent it from.
      </li>
      <li>
        <strong>Calls, emails and WhatsApp messages.</strong> If you contact us directly, we receive whatever you send us
        that way.
      </li>
    </ul>

    <h2>How we use it</h2>
    <p>
      We use these details only to answer your request, prepare quotes and arrange calibration work with you. We do not
      sell your information.
    </p>

    <h2>Services this website uses</h2>
    <ul>
      <li>
        <strong>Formspree</strong> delivers the quote form to our email inbox. If the form cannot send, it offers to open
        WhatsApp with your request filled in instead.
      </li>
      <li>
        <strong>Google Maps</strong> shows our location on the Contact page. Google may set its own cookies when the map
        loads.
      </li>
      <li>
        <strong>Our website host</strong> keeps standard technical logs, such as IP addresses, to run and protect the
        site.
      </li>
      <li>
        Links to <strong>WhatsApp</strong> and <strong>Facebook</strong> take you to those services, where their own
        privacy policies apply.
      </li>
    </ul>

    <h2>Cookies and analytics</h2>
    <p>This website does not set its own cookies and does not use visitor analytics at the moment.</p>

    <h2>Your choices</h2>
    <p>
      To ask what we hold about you, or to have it corrected or deleted, email us at{' '}
      <a href={mailtoHref}>{CONTACT.email}</a>.
    </p>

    <h2>Contact</h2>
    <p>
      {COMPANY.name}, {CONTACT.address.street}, {CONTACT.address.city}, {CONTACT.address.country}. Phone{' '}
      {CONTACT.phoneDisplay}. See also our <Link to={PAGES.terms.path}>Terms of Use</Link>.
    </p>
  </LegalPage>
);

export default PrivacyPolicyPage;
