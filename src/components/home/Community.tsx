import Image from 'next/image';
import { Icon } from '@/components/ui/Icons';
import SectionHead from '@/components/ui/SectionHead';
import { INSTAGRAM } from '@/content/images';
import { REVIEWS, SITE } from '@/content/site';
import type { Dictionary } from '@/i18n/dictionaries/fr';
import styles from './Community.module.css';

/** Google reviews, the motto, and an Instagram photo strip. */
export default function Community({ t }: { t: Dictionary['community'] }) {
  const gallery = INSTAGRAM.gallery;
  return (
    <section className="sec sec--paper" id="avis">
      <div className="wrap">
        <div className={styles.grid}>
          <figure className={styles.tree} data-reveal>
            <Image src={INSTAGRAM.treeWall} alt={t.treeAlt} placeholder="blur" sizes="(max-width: 860px) 90vw, 40vw" />
            <figcaption lang="de">{t.caption}</figcaption>
          </figure>
          <div>
            <SectionHead eyebrow={t.eyebrow} title={t.title} />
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
          {[...gallery, ...gallery].map((img, i) => (
            <a key={i} href={SITE.social.instagram} target="_blank" rel="noreferrer" tabIndex={i >= gallery.length ? -1 : undefined} aria-hidden={i >= gallery.length || undefined}>
              <Image src={img} alt="" sizes="240px" />
            </a>
          ))}
        </div>
      </div>
      <div className={`wrap ${styles.follow}`}>
        <a className="btn btn--ghost" href={SITE.social.instagram} target="_blank" rel="noreferrer"><Icon.insta size={18} /> {t.follow}</a>
      </div>
    </section>
  );
}
