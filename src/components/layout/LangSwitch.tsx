'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LOCALE_COOKIE, localeLabels, locales, type Locale } from '@/i18n/config';
import { cx } from '@/lib/utils';
import styles from './LangSwitch.module.css';

type Props = {
  locale: Locale;
  label: string;
  variant?: 'header' | 'menu' | 'footer';
};

/** FR / EN / DE pill: links to the same page in another language. */
export default function LangSwitch({ locale, label, variant = 'header' }: Props) {
  const pathname = usePathname() || `/${locale}`;
  const index = locales.indexOf(locale);
  const hrefFor = (target: Locale) => pathname.replace(/^\/(fr|en|de)(?=\/|$)/, `/${target}`);
  const remember = (target: Locale) => {
    document.cookie = `${LOCALE_COOKIE}=${target};path=/;max-age=31536000;samesite=lax`;
  };

  return (
    <nav className={cx(styles.switch, styles[variant])} aria-label={label}>
      <span className={styles.thumb} style={{ '--i': index } as React.CSSProperties} aria-hidden="true" />
      {locales.map((l) => (
        <Link
          key={l}
          href={hrefFor(l)}
          hrefLang={l}
          lang={l}
          scroll={false}
          aria-current={l === locale ? 'true' : undefined}
          aria-label={localeLabels[l].name}
          className={cx(styles.option, l === locale && styles.active)}
          onClick={() => remember(l)}
        >
          {localeLabels[l].short}
        </Link>
      ))}
    </nav>
  );
}
