import Link from 'next/link';
import { Fragment } from 'react';
import TreeCanvas from '@/components/tree/TreeCanvas';
import { Icon } from '@/components/ui/Icons';
import { MARQUEE, SITE } from '@/content/site';
import type { Dictionary } from '@/i18n/dictionaries/fr';
import { rich } from '@/lib/rich';
import { telHref } from '@/lib/utils';
import styles from './Hero.module.css';

type Props = { t: Dictionary['hero']; signupHref: string };

export default function Hero({ t, signupHref }: Props) {
  // the title animates word by word; *word* is the highlighted one
  const words = t.title.split(' ');
  return (
    <section className={styles.hero} id="top" data-section>
      <div className={styles.grain} aria-hidden="true" />
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.copy}>
          <p className={`eyebrow ${styles.eyebrow}`}><span className={styles.dot} />{t.eyebrow}</p>
          <h1 className={styles.title}>
            {words.map((w, i) => (
              <Fragment key={i}>
                <span className={styles.word} style={{ animationDelay: `${0.15 + i * 0.08}s` }}>
                  {w.startsWith('*') ? <em>{w.replace(/\*/g, '')}</em> : w}
                </span>{' '}
              </Fragment>
            ))}
          </h1>
          <p className={styles.lead}>{rich(t.lead)}</p>
          <div className={styles.ctas}>
            <Link className="btn btn--wine btn--lg" href={signupHref}>
              {t.cta} <Icon.arrow size={20} />
            </Link>
            <a className="btn btn--ghost btn--lg" href={telHref(SITE.phone)}>
              <Icon.phone size={18} /> {SITE.phone}
            </a>
          </div>
          <ul className={styles.stats}>
            {t.stats.map(([value, label]) => (
              <li key={label}><b>{value}</b><span>{label}</span></li>
            ))}
          </ul>
        </div>
        <div className={styles.art}>
          <div className={styles.halo} aria-hidden="true" />
          <TreeCanvas className={styles.tree} label={t.treeAlt} />
          <div className={`${styles.chip} ${styles.hallo}`} aria-hidden="true">Hallo! <span>👋</span></div>
          <div className={`${styles.chip} ${styles.testdaf}`}><Icon.cert size={20} /> {t.testdaf} <b>TestDaF</b></div>
          <div className={`${styles.chip} ${styles.cafe}`}><Icon.coffee size={20} /> Sprachcafé</div>
          <p className={styles.hint} aria-hidden="true">{t.hint}</p>
        </div>
      </div>
      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.track}>
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i}>{m}<i>✦</i></span>
          ))}
        </div>
      </div>
    </section>
  );
}
