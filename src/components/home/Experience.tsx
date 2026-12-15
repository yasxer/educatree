import Image from 'next/image';
import SectionHead from '@/components/ui/SectionHead';
import { Icon, type IconName } from '@/components/ui/Icons';
import { PHOTOS } from '@/content/images';
import type { Dictionary } from '@/i18n/dictionaries/fr';
import { cx } from '@/lib/utils';
import styles from './Experience.module.css';

const TILES = [
  { key: 'lounge', img: PHOTOS.lounge, area: styles.a },
  { key: 'reception', img: PHOTOS.reception, area: styles.b },
  { key: 'terrace', img: PHOTOS.terrace, area: styles.c },
  { key: 'classroom', img: PHOTOS.classroom2, area: styles.d },
  { key: 'hallway', img: PHOTOS.hallway, area: styles.e },
] as const;

const FACILITY_ICONS: IconName[] = ['school', 'sun', 'parking', 'wifi', 'users', 'teach', 'train', 'game'];

/** Real photos of the campuses + what students find there. */
export default function Experience({ t }: { t: Dictionary['experience'] }) {
  return (
    <section className="sec sec--paper" id="experience">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} sub={t.sub} row />
        <div className={styles.mosaic}>
          {TILES.map((tile, i) => (
            <figure key={tile.key} className={cx(styles.tile, tile.area)} data-reveal style={{ transitionDelay: `${i * 0.06}s` }}>
              <Image
                src={tile.img}
                alt={t.photos[tile.key]}
                placeholder="blur"
                sizes={i === 0 ? '(max-width: 860px) 100vw, 50vw' : '(max-width: 860px) 50vw, 25vw'}
              />
              <figcaption>{t.photos[tile.key]}</figcaption>
            </figure>
          ))}
        </div>
        <ul className={styles.facilities} data-reveal>
          {t.facilities.map((f, i) => {
            const I = Icon[FACILITY_ICONS[i]];
            return <li key={f}><I size={22} />{f}</li>;
          })}
        </ul>
      </div>
    </section>
  );
}
