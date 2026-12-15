import type { Metadata } from 'next';
import Commitment from '@/components/about/Commitment';
import MissionVision from '@/components/about/MissionVision';
import Story from '@/components/about/Story';
import Values from '@/components/about/Values';
import CtaBand from '@/components/shared/CtaBand';
import PageHero from '@/components/shared/PageHero';
import { PHOTOS } from '@/content/images';
import type { Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[locale]/about'>): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getDictionary(locale);
  return pageMetadata(locale, '/about', t.meta.about, t.meta.aboutDescription);
}

export default async function AboutPage({ params }: PageProps<'/[locale]/about'>) {
  const locale = (await params).locale as Locale;
  const t = await getDictionary(locale);
  return (
    <>
      <PageHero eyebrow={t.about.eyebrow} title={t.about.title} intro={t.about.intro} image={PHOTOS.classInSession} imageAlt={t.about.heroAlt} />
      <Story t={t.about} />
      <MissionVision t={t.about} />
      <Commitment t={t.about} />
      <Values t={t.about} />
      <CtaBand title={t.cta.title} text={t.cta.text} primary={t.cta.primary} href={`/${locale}/contact#inscription`} />
    </>
  );
}
