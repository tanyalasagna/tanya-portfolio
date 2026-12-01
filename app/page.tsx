import type { Metadata } from 'next';
import StaggeredGrid from '@/components/StaggeredGrid';
import { SITE_NAME, SITE_URL } from '@/data/site';

export const metadata: Metadata = { alternates: { canonical: '/' } };

// Structured data for search engines: the site's name (what Google shows above the result) and who it belongs to
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', name: SITE_NAME, url: `${SITE_URL}/` },
    { '@type': 'Person', name: SITE_NAME, jobTitle: 'Product Designer', url: `${SITE_URL}/`, sameAs: ['https://www.linkedin.com/in/tanya-singh-ux/'] },
  ],
};

export default function Home() {
  // data-landing switches the page to the warmer black (see globals.css)
  return (
    <div data-landing>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <StaggeredGrid />
    </div>
  );
}
