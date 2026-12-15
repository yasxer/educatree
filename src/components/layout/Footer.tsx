import Image from 'next/image';
import Link from 'next/link';
import { BRAND } from '@/content/images';
import { CAMPUSES, SITE } from '@/content/site';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries/fr';
import { telHref } from '@/lib/utils';
import { Icon } from '@/components/ui/Icons';
import LangSwitch from './LangSwitch';
import type { NavItem } from './Header';
import styles from './Footer.module.css';

type Props = { locale: Locale; t: Dictionary; items: NavItem[] };

export default function Footer({ locale, t, items }: Props) {
  return (
    <footer className={styles.footer} data-section>
      <div className="wrap">
        <div className={styles.top}>
          <div className={styles.brand}>
            <Image src={BRAND.logoRound} alt={t.footer.logoAlt} width={72} height={72} />
            <p>{t.footer.about}</p>
            <LangSwitch locale={locale} label={t.ui.language} variant="footer" />
          </div>
          <div className={styles.cols}>
            <div>
              <h2>{t.footer.nav}</h2>
              {items.map((item) => <Link key={item.href} href={item.href}>{item.label}</Link>)}
            </div>
            <div>
              <h2>{t.footer.campus}</h2>
              {CAMPUSES.map((c) =>
                c.phone ? (
                  <a key={c.id} href={telHref(c.phone)}>
                    <span>{c.name}</span>
                    <small>{c.phone}</small>
                  </a>
                ) : (
                  <span key={c.id}>
                    <span>{c.name}</span>
                    <small>{t.ui.isNew}</small>
                  </span>
                ),
              )}
            </div>
            <div>
              <h2>{t.footer.follow}</h2>
              <a href={SITE.social.instagram} target="_blank" rel="noreferrer"><Icon.insta size={18} /> Instagram</a>
              <a href={SITE.social.facebook} target="_blank" rel="noreferrer"><Icon.facebook size={18} /> Facebook</a>
              <a href={SITE.social.tiktok} target="_blank" rel="noreferrer"><Icon.tiktok size={18} /> TikTok</a>
              <a href={`mailto:${SITE.email}`}><Icon.mail size={18} /> {SITE.email}</a>
            </div>
          </div>
        </div>
        <p className={styles.word} aria-hidden="true">EducaTree</p>
        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} {SITE.fullName}</span>
          <span lang="de">{t.footer.motto}</span>
        </div>
      </div>
    </footer>
  );
}
