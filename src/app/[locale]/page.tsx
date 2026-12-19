import type { Metadata } from 'next';
import Beyond from '@/components/home/Beyond';
import Campuses from '@/components/home/Campuses';
import Community from '@/components/home/Community';
import Demarches from '@/components/home/Demarches';
import Experience from '@/components/home/Experience';
import Hero from '@/components/home/Hero';
import Languages from '@/components/home/Languages';
import Levels from '@/components/home/Levels';
import Method from '@/components/home/Method';
import CtaBand from '@/components/shared/CtaBand';
import SectionHead from '@/components/ui/SectionHead';
import type { Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { pageMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: PageProps<'/[locale]'>): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getDictionary(locale);
  return { ...pageMetadata(locale, '', t.meta.home, t.meta.description), title: { absolute: t.meta.home } };
}

export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const locale = (await params).locale as Locale;
  const t = await getDictionary(locale);
  const signup = `/${locale}/contact#inscription`;

  return (
    <>
      <Hero t={t.hero} signupHref={signup} />
      <Languages t={t.langs} signupHref={signup} />
      <Levels t={t.levels} signupHref={signup}>
        <SectionHead eyebrow={t.levels.eyebrow} title={t.levels.title} />
      </Levels>
      <Method t={t.method} />
      <Experience t={t.experience} />
      <Demarches t={t.demarches} />
      <Beyond t={t.beyond} cafeHref={`/${locale}/contact?sujet=sprachcafe#inscription`} />
      <Campuses t={t.campuses} ui={t.ui} />
      <Community t={t.community} locale={locale} />
      <CtaBand title={t.cta.title} text={t.cta.text} primary={t.cta.primary} href={signup} />
    </>
  );
}
