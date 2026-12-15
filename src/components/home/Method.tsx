import SectionHead from '@/components/ui/SectionHead';
import { Icon, type IconName } from '@/components/ui/Icons';
import LottieArt from '@/components/ui/LottieArt';
import type { Dictionary } from '@/i18n/dictionaries/fr';
import styles from './Method.module.css';

const ICONS: IconName[] = ['school', 'cert', 'teach', 'doc'];

/** Animations and timing taken from the same cards on educatree.net. */
const ART = [
  { src: '/lottie/learn.json', speed: 0.45, loopFrom: 0, zoom: 1.08 },
  { src: '/lottie/speak.json', speed: 1, loopFrom: 0.43, zoom: 1 },
  { src: '/lottie/connect.json', speed: 0.6, loopFrom: 0, zoom: 1.3 },
];

/** Learn · Speak · Connect, then what makes the school different. */
export default function Method({ t }: { t: Dictionary['method'] }) {
  return (
    <section className="sec sec--wine" id="methode">
      <div className={styles.leaves} aria-hidden="true">
        {Array.from({ length: 10 }).map((_, i) => <span key={i} style={{ '--i': i } as React.CSSProperties} />)}
      </div>
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} sub={t.sub} />
        <ol className={styles.pillars}>
          {t.pillars.map(([title, text], i) => (
            <li key={title} className={styles.pillar} data-reveal style={{ transitionDelay: `${i * 0.12}s` }}>
              <div className={styles.stage} style={{ '--zoom': ART[i].zoom } as React.CSSProperties}>
                <LottieArt src={ART[i].src} speed={ART[i].speed} loopFrom={ART[i].loopFrom} className={styles.art} />
              </div>
              <span className={styles.num}>0{i + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
        <div className={styles.cards}>
          {t.items.map(([title, text], i) => {
            const I = Icon[ICONS[i]];
            return (
              <article className={styles.card} key={title} data-reveal style={{ transitionDelay: `${(i % 4) * 0.08}s` }}>
                <span className={styles.icon}><I size={28} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
