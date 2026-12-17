import { Helmet } from 'react-helmet-async';
import { SITE_URL, BUSINESS_ID } from './siteConfig';
import { PAGES, type PageMeta } from './pages';

// Per-page <head> tags: title, description, canonical, link-preview tags and
// page-level JSON-LD (BreadcrumbList, and Service on service pages).
// Site-wide tags (og:image, og:site_name, twitter:card, the LocalBusiness
// JSON-LD) stay in index.html. The prerender step puts this output into each
// page's static HTML, so Google, WhatsApp and LinkedIn see it without running JS.

const urlOf = (path: string) => (path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`);

// JSON inside <script> must not contain "</script>"; escaping "<" covers it.
const json = (data: unknown) => JSON.stringify(data).replace(/</g, '\\u003c');

function pageJsonLd(page: PageMeta): object[] {
  if (page.noindex || page.path === '/') return [];
  const url = urlOf(page.path);
  const blocks: object[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: PAGES.home.breadcrumb, item: urlOf('/') },
        { '@type': 'ListItem', position: 2, name: page.breadcrumb, item: url },
      ],
    },
  ];
  if (page.service) {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'Service',
      '@id': `${url}#service`,
      name: page.breadcrumb,
      serviceType: page.service.serviceType,
      description: page.description,
      url,
      provider: { '@id': BUSINESS_ID },
      areaServed: { '@type': 'City', name: 'Lahore' },
    });
  }
  return blocks;
}

const Seo = ({ page }: { page: PageMeta }) => {
  const url = urlOf(page.path);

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
      {pageJsonLd(page).map((block, i) => (
        <script key={i} type="application/ld+json">
          {json(block)}
        </script>
      ))}
    </Helmet>
  );
};

export default Seo;
