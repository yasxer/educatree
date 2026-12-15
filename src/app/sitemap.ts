import type { MetadataRoute } from 'next';
import { SITE } from '@/content/site';
import { locales } from '@/i18n/config';

const ROUTES = ['', '/about', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.flatMap((route) =>
    locales.map((locale) => ({
      url: `${SITE.url}/${locale}${route}`,
      lastModified: new Date(),
      changeFrequency: 'monthly' as const,
      priority: route === '' ? 1 : 0.8,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${SITE.url}/${l}${route}`])) },
    })),
  );
}
