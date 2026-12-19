import Image from 'next/image';
import { Icon } from '@/components/ui/Icons';
import SectionHead from '@/components/ui/SectionHead';
import { CAMPUS_GALLERY, PHOTOS } from '@/content/images';
import { CAMPUSES, REVIEWS, SITE } from '@/content/site';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/dictionaries/fr';
import styles from './Community.module.css';

/** Google ratings and reviews, the motto, and a photo strip of the campuses. */
export default function Community({ t, locale }: { t: Dictionary['community']; locale: Locale }) {
  const rating = new Intl.NumberFormat(locale, { minimumFractionDigits: 1 });
  const gallery = CAMPUS_GALLERY.map(({ src, campus }) => ({ src, name: CAMPUSES.find((c) => c.id === campus)?.name }));
  return (
    <section className="sec sec--paper" id="avis">
      <div className="wrap">
        <div className={styles.grid}>
          <figure className={styles.tree} data-reveal>
            <Image src={PHOTOS.algerWindows} alt={t.treeAlt} placeholder="blur" sizes="(max-width: 860px) 90vw, 40vw" />
            <figcaption lang="de">{t.caption}</figcaption>
          </figure>
          <div>
            <SectionHead eyebrow={t.eyebrow} title={t.title} />
            <ul className={styles.ratings} aria-label={t.ratings} data-reveal>
              {CAMPUSES.map((c) => c.google && (
                <li key={c.id}>
                  <a href={c.google.url} target="_blank" rel="noreferrer">
                    <b>{rating.format(c.google.rating)} <Icon.star size={18} /></b>
                    <span>{c.name}</span>
                    <small>{t.reviewCount.replace('{n}', String(c.google.reviews))}</small>
                  </a>
                </li>
              ))}
            </ul>
            <div className={styles.reviews}>
              {REVIEWS.map((r, i) => (
                <blockquote className={styles.review} key={r.name} data-reveal style={{ transitionDelay: `${i * 0.08}s` }} lang="fr">
                  <div className={styles.stars} aria-label="5/5">{Array.from({ length: 5 }).map((_, k) => <Icon.star key={k} size={16} />)}</div>
                  <p>« {r.text} »</p>
                  <footer><b>{r.name}</b><span>{t.google}</span></footer>
                </blockquote>
              ))}
              <blockquote className={`${styles.review} ${styles.motto}`} data-reveal style={{ transitionDelay: '.16s' }}>
                <p>« {t.motto[1]} »</p>
                <footer><b>{t.students}</b><span>{t.motto[0]}</span></footer>
              </blockquote>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.strip} aria-label={t.gallery} role="region">
        <div className={styles.track}>
          {[...gallery, ...gallery].map(({ src, name }, i) => (
            <figure key={i} aria-hidden={i >= gallery.length || undefined}>
              <Image src={src} alt="" sizes={src.width > src.height ? '640px' : '240px'} />
              <figcaption><Icon.pin size={14} /> {name}</figcaption>
            </figure>
          ))}
        </div>
      </div>
      <div className={`wrap ${styles.follow}`}>
        <a className="btn btn--ghost" href={SITE.social.instagram} target="_blank" rel="noreferrer"><Icon.insta size={18} /> {t.follow}</a>
      </div>
    </section>
  );
}
