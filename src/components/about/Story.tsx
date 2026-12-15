import Image from 'next/image';
import { PHOTOS } from '@/content/images';
import type { Dictionary } from '@/i18n/dictionaries/fr';
import styles from './Story.module.css';

/** 2017 → 10,000 learners: the quote from the school, its memory wall and key numbers. */
export default function Story({ t }: { t: Dictionary['about'] }) {
  return (
    <section className="sec sec--wine">
      <div className="wrap">
        <div className={styles.grid}>
          <blockquote className={styles.quote} data-reveal>
            <p className="eyebrow">{t.storyEyebrow}</p>
            <p className={styles.text}>“{t.story}”</p>
            <footer>— {t.storySign}</footer>
          </blockquote>
          <figure className={styles.photo} data-reveal>
            <Image src={PHOTOS.memories} alt={t.memoriesAlt} placeholder="blur" sizes="(max-width: 860px) 100vw, 55vw" />
          </figure>
        </div>
        <ul className={styles.stats}>
          {t.stats.map(([value, label], i) => (
            <li key={label} data-reveal style={{ transitionDelay: `${i * 0.07}s` }}>
              <b>{value}</b>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
