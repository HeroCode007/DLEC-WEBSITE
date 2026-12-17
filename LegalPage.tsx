import type { ReactNode } from 'react';
import Seo from './Seo';
import type { PageMeta } from './pages';

// Shared layout for the Privacy Policy and Terms of Use pages.
const LegalPage = ({ page, heading, updated, children }: { page: PageMeta; heading: string; updated: string; children: ReactNode }) => (
  <div className="pt-28 pb-20 bg-gray-50">
    <Seo page={page} />
    <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-xl shadow-sm p-6 sm:p-10 text-gray-700 leading-relaxed space-y-4 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-gray-900 [&_h2]:pt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1 [&_a]:text-brand-800 [&_a]:underline">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900">{heading}</h1>
      <p className="text-sm text-gray-500">Last updated: {updated}</p>
      {children}
    </article>
  </div>
);

export default LegalPage;
