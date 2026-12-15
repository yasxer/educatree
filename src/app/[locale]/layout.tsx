import type { Metadata, Viewport } from 'next';
import { Fraunces, Manrope } from 'next/font/google';
import { notFound } from 'next/navigation';
import Footer from '@/components/layout/Footer';
import Header, { type NavItem } from '@/components/layout/Header';
import MobileBar from '@/components/layout/MobileBar';
import SiteEffects from '@/components/layout/SiteEffects';
import { SITE } from '@/content/site';
import { isLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { organizationJsonLd } from '@/lib/seo';
import '@/styles/globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['SOFT', 'WONK', 'opsz'],
  variable: '--font-fraunces',
  display: 'swap',
});
const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope', display: 'swap' });

// three static versions of the site, one per language
export const dynamicParams = false;
export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export const viewport: Viewport = { themeColor: '#4A0E17' };

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = await getDictionary(locale);
  return {
    metadataBase: new URL(SITE.url),
    title: { default: t.meta.home, template: `%s · ${SITE.name}` },
    description: t.meta.description,
    applicationName: SITE.fullName,
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = await getDictionary(locale);

  const home = `/${locale}`;
  const nav: NavItem[] = [
    { href: `${home}#langues`, label: t.nav.languages },
    { href: `${home}#niveaux`, label: t.nav.levels },
    { href: `${home}#campus`, label: t.nav.campus },
    { href: `${home}#demarches`, label: t.nav.germany },
    { href: `${home}/about`, label: t.nav.about },
    { href: `${home}/contact`, label: t.nav.contact },
  ];
  const signup = { href: `${home}/contact#inscription`, label: t.nav.signup };

  return (
    <html lang={locale} className={`${fraunces.variable} ${manrope.variable}`} data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main">{t.ui.skip}</a>
        <Header
          locale={locale}
          items={nav}
          signup={signup}
          labels={{ ...t.ui, home: t.nav.home }}
        />
        <main id="main">{children}</main>
        <Footer locale={locale} t={t} items={[{ href: home, label: t.nav.home }, ...nav]} />
        <MobileBar href={signup.href} label={t.ui.freeTest} callLabel={t.ui.call} />
        <SiteEffects />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd(t.meta.description)) }}
        />
      </body>
    </html>
  );
}
