import Image from 'next/image';
import { PHOTOS } from '@/content/images';
import type { Dictionary } from '@/i18n/dictionaries/fr';
import { rich } from '@/lib/rich';
import styles from './Commitment.module.css';

export default function Commitment({ t }: { t: Dictionary['about'] }) {
  return (
    <section className="sec sec--cream">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.photos} data-reveal>
          <figure className={styles.main}>
            <Image src={PHOTOS.studentsHallway} alt={t.commitAlt} placeholder="blur" sizes="(max-width: 860px) 60vw, 26vw" />
          </figure>
          <figure className={styles.side}>
            <Image src={PHOTOS.terrace} alt="" placeholder="blur" sizes="(max-width: 860px) 45vw, 20vw" />
          </figure>
        </div>
        <div data-reveal>
          <p className="eyebrow">{t.commitEyebrow}</p>
          <h2 className={styles.title}>{rich(t.commitTitle)}</h2>
          <p className={styles.text}>{t.commit}</p>
        </div>
      </div>
    </section>
  );
}
