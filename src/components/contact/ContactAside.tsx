import { Icon } from '@/components/ui/Icons';
import { CAMPUSES, SITE } from '@/content/site';
import type { Dictionary } from '@/i18n/dictionaries/fr';
import { telHref } from '@/lib/utils';
import styles from './ContactAside.module.css';

/** Direct lines per campus, email and social accounts. */
export default function ContactAside({ t }: { t: Dictionary['contact'] }) {
  return (
    <aside className={styles.aside}>
      <h2>{t.direct}</h2>
      <ul className={styles.lines}>
        {CAMPUSES.filter((c) => c.phone).map((c) => (
          <li key={c.id}>
            <span>{c.name}</span>
            <a href={telHref(c.phone!)}><Icon.phone size={16} /> {c.phone}</a>
          </li>
        ))}
        <li>
          <span>{t.email}</span>
          <a href={`mailto:${SITE.email}`}><Icon.mail size={16} /> {SITE.email}</a>
        </li>
      </ul>
      <h2>{t.follow}</h2>
      <div className={styles.social}>
        <a href={SITE.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram"><Icon.insta size={22} /></a>
        <a href={SITE.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook"><Icon.facebook size={22} /></a>
        <a href={SITE.social.tiktok} target="_blank" rel="noreferrer" aria-label="TikTok"><Icon.tiktok size={22} /></a>
        <span>{SITE.social.handle}</span>
      </div>
    </aside>
  );
}
