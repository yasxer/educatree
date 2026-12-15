import Link from 'next/link';
import { Icon } from '@/components/ui/Icons';
import { SITE } from '@/content/site';
import { rich } from '@/lib/rich';
import { telHref } from '@/lib/utils';
import styles from './CtaBand.module.css';

type Props = { title: string; text: string; primary: string; href: string };

/** Closing call to action: sign up or call. */
export default function CtaBand({ title, text, primary, href }: Props) {
  return (
    <section className="sec sec--wine" aria-labelledby="cta-title">
      <div className={`wrap ${styles.band}`} data-reveal>
        <div>
          <h2 id="cta-title" className={styles.title}>{rich(title)}</h2>
          <p className={styles.text}>{text}</p>
        </div>
        <div className={styles.actions}>
          <Link className="btn btn--gold btn--lg" href={href}>{primary} <Icon.arrow size={20} /></Link>
          <a className="btn btn--ghost-light btn--lg" href={telHref(SITE.phone)}><Icon.phone size={18} /> {SITE.phone}</a>
        </div>
      </div>
    </section>
  );
}
