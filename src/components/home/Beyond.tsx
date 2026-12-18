import Image from 'next/image';
import SectionHead from '@/components/ui/SectionHead';
import { Icon } from '@/components/ui/Icons';
import { PHOTOS } from '@/content/images';
import { SITE } from '@/content/site';
import type { Dictionary } from '@/i18n/dictionaries/fr';
import styles from './Beyond.module.css';

// one per card of t.items, same order
const IMAGES = [PHOTOS.algerSalon, PHOTOS.algerClassroom, PHOTOS.studentsHallway, PHOTOS.babEzzouarTerrace];

/** The school's events: Sprachcafé, info days, workshops, outings. */
export default function Beyond({ t }: { t: Dictionary['beyond'] }) {
  return (
    <section className="sec sec--paper" id="evenements">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} sub={t.sub} row />
        <div className={styles.cards}>
          {t.items.map(([title, sub, text], i) => (
            <article className={styles.card} key={title} data-reveal style={{ transitionDelay: `${i * 0.08}s` }}>
              <div className={styles.img}>
                <Image src={IMAGES[i]} alt="" placeholder="blur" sizes="(max-width: 600px) 78vw, (max-width: 1080px) 50vw, 25vw" />
              </div>
              <div className={styles.text}>
                <p className={styles.sub}>{sub}</p>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
        <div className={styles.cafe} data-reveal>
          <div className={styles.cafeIcon}><Icon.coffee size={34} /></div>
          <div>
            <h3>{t.cafeTitle}</h3>
            <p>{t.cafeText}</p>
          </div>
          <a className="btn btn--gold" href={SITE.sprachcafeForm} target="_blank" rel="noreferrer">
            {t.cafeBtn} <Icon.arrow size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
