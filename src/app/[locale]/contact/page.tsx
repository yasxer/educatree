import type { Metadata } from 'next';
import CampusGrid from '@/components/campus/CampusGrid';
import ContactAside from '@/components/contact/ContactAside';
import ContactForm from '@/components/contact/ContactForm';
import PageHero from '@/components/shared/PageHero';
import SectionHead from '@/components/ui/SectionHead';
import { PHOTOS } from '@/content/images';
import type { Locale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { pageMetadata } from '@/lib/seo';
import styles from './contact.module.css';

export async function generateMetadata({ params }: PageProps<'/[locale]/contact'>): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const t = await getDictionary(locale);
  return pageMetadata(locale, '/contact', t.meta.contact, t.meta.contactDescription);
}

export default async function ContactPage({ params }: PageProps<'/[locale]/contact'>) {
  const locale = (await params).locale as Locale;
  const t = await getDictionary(locale);
  return (
    <>
      <PageHero eyebrow={t.contact.eyebrow} title={t.contact.title} intro={t.contact.sub} image={PHOTOS.reception} imageAlt={t.contact.heroAlt} />
      <section className="sec sec--cream" id="inscription">
        <div className={`wrap ${styles.grid}`}>
          <div className={styles.card} data-reveal>
            <h2 className={styles.formTitle}>{t.form.title}</h2>
            <ContactForm t={t.form} locale={locale} />
          </div>
          <ContactAside t={t.contact} />
        </div>
      </section>
      <section className="sec sec--paper" id="campus">
        <div className="wrap">
          <SectionHead eyebrow={t.campuses.eyebrow} title={t.contact.campusesTitle} sub={t.campuses.sub} row />
          <CampusGrid t={t.campuses} ui={t.ui} />
        </div>
      </section>
    </>
  );
}
