import Link from 'next/link';
import { SITE } from '@/content/site';
import { telHref } from '@/lib/utils';
import { Icon } from '@/components/ui/Icons';
import styles from './MobileBar.module.css';

/** Sticky call + sign-up bar, phones only. */
export default function MobileBar({ href, label, callLabel }: { href: string; label: string; callLabel: string }) {
  return (
    <div className={styles.bar}>
      <a href={telHref(SITE.phone)} className={styles.call} aria-label={`${callLabel} ${SITE.phone}`}>
        <Icon.phone size={20} />
      </a>
      <Link className="btn btn--gold" href={href}>{label}</Link>
    </div>
  );
}
