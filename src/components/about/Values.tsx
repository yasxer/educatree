import Image from 'next/image';
import SectionHead from '@/components/ui/SectionHead';
import { ICONS3D } from '@/content/images';
import type { Dictionary } from '@/i18n/dictionaries/fr';
import styles from './Values.module.css';

const ICONS = [ICONS3D.star, ICONS3D.heart, ICONS3D.chat];

export default function Values({ t }: { t: Dictionary['about'] }) {
  return (
    <section className="sec sec--paper">
      <div className="wrap">
        <SectionHead eyebrow={t.valuesEyebrow} title={t.valuesTitle} />
        <div className={styles.grid}>
          {t.values.map(([title, text], i) => (
            <article key={title} className={styles.card} data-reveal style={{ transitionDelay: `${i * 0.08}s` }}>
              <Image src={ICONS[i]} alt="" width={96} height={96} className={styles.icon} />
              <span className={styles.num}>0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
