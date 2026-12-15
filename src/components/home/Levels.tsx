'use client';

import Link from 'next/link';
import { useState } from 'react';
import { LEVEL_CODES } from '@/content/site';
import type { Dictionary } from '@/i18n/dictionaries/fr';
import { cx } from '@/lib/utils';
import Sprout from './Sprout';
import styles from './Levels.module.css';

type Props = { t: Dictionary['levels']; signupHref: string; children: React.ReactNode };

/** Interactive A1 → C1 path: the sprout grows with the selected level. */
export default function Levels({ t, signupHref, children }: Props) {
  const [level, setLevel] = useState(0);
  const current = t.items[level];
  const last = LEVEL_CODES.length - 1;

  return (
    <section className="sec sec--cream" id="niveaux">
      <div className="wrap">
        {children}
        <div className={styles.box} data-reveal>
          <div className={styles.track} role="tablist" aria-label={t.tabs}>
            <div className={styles.line}><i style={{ width: `${(level / last) * 100}%` }} /></div>
            {LEVEL_CODES.map((code, i) => (
              <button
                key={code}
                role="tab"
                id={`level-tab-${i}`}
                aria-selected={i === level}
                aria-controls="level-panel"
                className={cx(styles.step, i <= level && styles.reached, i === level && styles.current)}
                onClick={() => setLevel(i)}
              >
                <span className={styles.dot}>{code}</span>
                <span className={styles.name}>{t.items[i].name}</span>
              </button>
            ))}
          </div>
          <div className={styles.panel} id="level-panel" role="tabpanel" aria-labelledby={`level-tab-${level}`}>
            <Sprout level={level} />
            <div className={styles.text} key={level}>
              <p className={styles.stage}>{current.stage}</p>
              <h3><span>{LEVEL_CODES[level]}</span> {current.name}</h3>
              <p>{current.text}</p>
              <div className={styles.nav}>
                <button disabled={level === 0} onClick={() => setLevel(level - 1)} aria-label={t.prev}>←</button>
                <button disabled={level === last} onClick={() => setLevel(level + 1)} aria-label={t.next}>→</button>
                <Link className="btn btn--wine" href={signupHref}>{t.unknown}</Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
