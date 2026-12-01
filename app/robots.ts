import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/site';

// robots.txt: search engines may crawl every page (the contact form's address is not a page)
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/api/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
