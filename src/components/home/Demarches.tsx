'use client';

import Image from 'next/image';
import { useId, useState } from 'react';
import { INSTAGRAM } from '@/content/images';
import type { Dictionary } from '@/i18n/dictionaries/fr';
import { rich } from '@/lib/rich';
import { cx } from '@/lib/utils';
import styles from './Demarches.module.css';

/** Free support for moving to Germany: study, Ausbildung, work… (accordion). */
export default function Demarches({ t }: { t: Dictionary['demarches'] }) {
  const [open, setOpen] = useState(0);
  const id = useId();
  return (
    <section className="sec sec--cream" id="demarches">
      <div className={cx('wrap', styles.grid)}>
        <div data-reveal>
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className={styles.title}>{rich(t.title)}</h2>
          <p className="sec__sub">{t.sub}</p>
          <div className={styles.img}>
            <Image src={INSTAGRAM.berlinPoster} alt={t.imgAlt} placeholder="blur" sizes="(max-width: 860px) 100vw, 45vw" />
            <span className={styles.sticker} lang="de">{rich(t.sticker)}</span>
          </div>
        </div>
        <ol className={styles.acc} data-reveal>
          {t.items.map(([title, text], i) => {
            const isOpen = open === i;
            return (
              <li key={title} className={cx(isOpen && styles.open)}>
                <h3>
                  <button
                    id={`${id}-b${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-p${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span className={styles.tag}>0{i + 1}</span>
                    <span className={styles.accTitle}>{title}</span>
                    <span className={styles.plus} aria-hidden="true" />
                  </button>
                </h3>
                <div className={styles.body} id={`${id}-p${i}`} role="region" aria-labelledby={`${id}-b${i}`}>
                  <div><p>{text}</p></div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
