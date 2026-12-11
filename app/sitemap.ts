import type { MetadataRoute } from 'next';
import { routes, siteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((path) => ({
    url: `${siteUrl}${path === '/' ? '' : path}`,
    changeFrequency: 'weekly',
    priority: path === '/' ? 1 : path === '/saga' ? 0.9 : 0.7,
  }));
}
