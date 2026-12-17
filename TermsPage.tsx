import { Link } from 'react-router-dom';
import LegalPage from './LegalPage';
import { PAGES } from './pages';
import { COMPANY, CONTACT, mailtoHref } from './siteConfig';

// TODO(DLEC review): plain-language draft written for the 3.0 rebuild. It makes
// no promises beyond what the website does. DLEC should read it (and have it
// checked if they want legal advice) before 3.0 goes live.
const TermsPage = () => (
  <LegalPage page={PAGES.terms} heading="Terms of Use" updated="17 December 2026">
    <p>
      These terms cover your use of the {COMPANY.name} ({COMPANY.shortName}) website. By using the site you agree to
      them.
    </p>

    <h2>Information on this site</h2>
    <p>
      The service descriptions on this site are general information. The scope, price and timing of any calibration work
      are confirmed in the quote we send you and the agreement we make with you, not by this website.
    </p>

    <h2>Quote requests</h2>
    <p>
      Sending the quote form or a message asks us to contact you. It does not create an order or a contract. How we
      handle your details is described in our <Link to={PAGES.privacy.path}>Privacy Policy</Link>.
    </p>

    <h2>Content and logos</h2>
    <p>
      The text, images and design of this site belong to {COMPANY.shortName} unless stated otherwise. Client names and
      logos belong to their owners and are shown with permission. Please do not copy content from this site without
      asking us.
    </p>

    <h2>Links to other sites</h2>
    <p>
      Links to other websites, such as WhatsApp, Facebook and Google Maps, are for convenience. Those sites have their
      own terms.
    </p>

    <h2>Changes</h2>
    <p>We may update these terms. The date at the top shows the latest version.</p>

    <h2>Contact</h2>
    <p>
      Questions about these terms: <a href={mailtoHref}>{CONTACT.email}</a> or {CONTACT.phoneDisplay}.
    </p>
  </LegalPage>
);

export default TermsPage;
