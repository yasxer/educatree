import Link from 'next/link';
import SectionHead from '@/components/ui/SectionHead';
import { Icon } from '@/components/ui/Icons';
import UkFlag from '@/components/ui/UkFlag';
import type { Dictionary } from '@/i18n/dictionaries/fr';
import { cx } from '@/lib/utils';
import styles from './Languages.module.css';

const LANGS = [
  { key: 'de' as const, greet: 'Willkommen!' },
  { key: 'en' as const, greet: 'Welcome!' },
];

export default function Languages({ t, signupHref }: { t: Dictionary['langs']; signupHref: string }) {
  return (
    <section className="sec sec--paper" id="langues">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} />
        <div className={styles.grid}>
          {LANGS.map((lang, i) => {
            const item = t.items[lang.key];
            return (
              <article className={cx(styles.card, styles[lang.key])} key={lang.key} data-reveal style={{ transitionDelay: `${i * 0.1}s` }}>
                <div className={styles.top}>
                  <div className={styles.flag} aria-hidden="true">
                    {lang.key === 'de' ? ['#1b1b1b', '#C8102E', '#F2B705'].map((c) => <i key={c} style={{ background: c }} />) : <UkFlag />}
                  </div>
                  <span className={styles.badge}>{item.badge}</span>
                </div>
                <p className={styles.native} lang={lang.key}>{lang.greet}</p>
                <h3>{item.name}</h3>
                <p className={styles.pitch}>{item.pitch}</p>
                <ul>
                  {item.points.map((p) => <li key={p}><Icon.check size={18} />{p}</li>)}
                </ul>
                <Link className={styles.go} href={signupHref}>{item.go} <Icon.arrow size={18} /></Link>
                <span className={styles.big} aria-hidden="true">{lang.key.toUpperCase()}</span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
