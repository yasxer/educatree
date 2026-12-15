'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { BRAND } from '@/content/images';
import { SITE } from '@/content/site';
import type { Locale } from '@/i18n/config';
import { cx, telHref } from '@/lib/utils';
import LangSwitch from './LangSwitch';
import styles from './Header.module.css';

export type NavItem = { href: string; label: string };

type Props = {
  locale: Locale;
  items: NavItem[];
  signup: { href: string; label: string };
  labels: { openMenu: string; closeMenu: string; mainNav: string; language: string; home: string };
};

export default function Header({ locale, items, signup, labels }: Props) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // close the menu on navigation, lock page scroll while it is open
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isCurrent = (href: string) => !href.includes('#') && pathname === href;

  return (
    <header className={cx(styles.header, (solid || open) && styles.solid, open && styles.open)}>
      <div className={cx('wrap', styles.bar)}>
        <Link className={styles.brand} href={`/${locale}`} aria-label={`${SITE.fullName}, ${labels.home}`}>
          <Image src={BRAND.logoRound} alt="" width={44} height={44} priority />
          <span className={styles.brandText}>
            <b>EducaTree</b>
            <small>Language Institute</small>
          </span>
        </Link>

        <nav className={styles.nav} aria-label={labels.mainNav}>
          {items.map((item) => (
            <Link key={item.href} href={item.href} aria-current={isCurrent(item.href) ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={styles.lang}>
          <LangSwitch locale={locale} label={labels.language} />
        </div>
        <Link className={cx('btn btn--gold', styles.cta)} href={signup.href}>
          {signup.label}
        </Link>
        <button
          className={styles.burger}
          aria-label={open ? labels.closeMenu : labels.openMenu}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
        </button>
      </div>

      <div id="mobile-menu" className={styles.menu} inert={!open}>
        <nav className={styles.menuLinks} aria-label={labels.mainNav}>
          {[...items, signup].map((item, i) => (
            <Link
              key={item.href + i}
              href={item.href}
              style={{ transitionDelay: `${0.06 + i * 0.05}s` }}
              onClick={() => setOpen(false)}
            >
              <span>{String(i + 1).padStart(2, '0')}</span>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className={styles.menuFoot}>
          <LangSwitch locale={locale} label={labels.language} variant="menu" />
          <a href={telHref(SITE.phone)}>{SITE.phone}</a>
        </div>
      </div>
    </header>
  );
}
