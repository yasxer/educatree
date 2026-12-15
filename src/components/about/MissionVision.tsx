import Image from 'next/image';
import { ICONS3D } from '@/content/images';
import type { Dictionary } from '@/i18n/dictionaries/fr';
import { rich } from '@/lib/rich';
import styles from './MissionVision.module.css';

export default function MissionVision({ t }: { t: Dictionary['about'] }) {
  const blocks = [
    { ...t.mission, icon: ICONS3D.target },
    { ...t.vision, icon: ICONS3D.globe },
  ];
  return (
    <section className="sec sec--paper">
      <div className="wrap">
        <div className="sec__head" data-reveal>
          <p className="eyebrow">{t.mvEyebrow}</p>
        </div>
        <div className={styles.grid}>
          {blocks.map((b, i) => (
            <article key={b.title} className={styles.card} data-reveal style={{ transitionDelay: `${i * 0.1}s` }}>
              <Image src={b.icon} alt="" width={120} height={120} className={styles.icon} />
              <h2>{b.title}</h2>
              <p>{rich(b.text)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
