import type { MetadataRoute } from 'next';
import { projects } from '@/data/projects';
import { SITE_URL } from '@/data/site';

// sitemap.xml: every page, including each case study (new ones are picked up automatically)
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['/', '/about', '/resume', '/colophon', ...projects.map(p => `/work/${p.slug}`)];
  return paths.map(path => ({ url: `${SITE_URL}${path}` }));
}
