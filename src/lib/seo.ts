import type { Metadata } from 'next';
import { PHOTOS } from '@/content/images';
import { CAMPUSES, SITE } from '@/content/site';
import { localeLabels, locales, type Locale } from '@/i18n/config';

/** Title, description, canonical, hreflang alternates and Open Graph for one page. */
export function pageMetadata(locale: Locale, route: '' | '/about' | '/contact', title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}${route}`,
      languages: { ...Object.fromEntries(locales.map((l) => [l, `/${l}${route}`])), 'x-default': `/fr${route}` },
    },
    openGraph: {
      type: 'website',
      siteName: SITE.fullName,
      title,
      description,
      url: `/${locale}${route}`,
      locale: localeLabels[locale].og,
      images: [{ url: PHOTOS.lounge.src, width: PHOTOS.lounge.width, height: PHOTOS.lounge.height }],
    },
    twitter: { card: 'summary_large_image', title, description },
  };
}

/** schema.org data for search engines: the school and its campuses. */
export function organizationJsonLd(description: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LanguageSchool',
    name: SITE.fullName,
    url: SITE.url,
    logo: `${SITE.url}/icon.jpg`,
    email: SITE.email,
    telephone: '+213670637878',
    foundingDate: String(SITE.foundingYear),
    description,
    sameAs: [SITE.social.instagram, SITE.social.facebook, SITE.social.tiktok],
    department: CAMPUSES.filter((c) => c.address).map((c) => ({
      '@type': 'LanguageSchool',
      name: `${SITE.name} ${c.name}`,
      telephone: c.phone ? `+213${c.phone.replace(/\s/g, '').slice(1)}` : undefined,
      address: { '@type': 'PostalAddress', streetAddress: c.address, addressLocality: c.name, addressCountry: 'DZ' },
    })),
  };
}
