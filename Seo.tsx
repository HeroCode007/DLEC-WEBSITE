import { Helmet } from 'react-helmet-async';
import { SITE_URL } from './siteConfig';
import type { PageMeta } from './pages';

// Per-page <head> tags: title, description, canonical and link-preview tags.
// Site-wide tags (og:image, og:site_name, twitter:card, the LocalBusiness
// JSON-LD) stay in index.html. The prerender step puts this output into each
// page's static HTML, so Google, WhatsApp and LinkedIn see it without running JS.
const Seo = ({ page }: { page: PageMeta }) => {
  const url = page.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${page.path}`;

  return (
    <Helmet>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      {page.noindex ? <meta name="robots" content="noindex" /> : <link rel="canonical" href={url} />}
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={url} />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
    </Helmet>
  );
};

export default Seo;
