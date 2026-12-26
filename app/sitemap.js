import { siteUrl } from '@/lib/siteUrl';

export default function sitemap() {
  return ['', '/vehicles', '/tours', '/booking', '/about', '/contact'].map((path) => ({
    url: `${siteUrl}${path || '/'}`,
  }));
}
