'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

/**
 * Page-wide behaviours, re-run after every navigation:
 * - [data-reveal] elements fade in when they enter the viewport;
 * - infinite animations pause while their section is off screen
 *   (keeps old phones cool and scrolling smooth).
 */
export default function SiteEffects() {
  const pathname = usePathname();

  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.in)');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('in');
          reveal.unobserve(e.target);
        }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    els.forEach((el) => reveal.observe(el));

    const pause = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('is-offscreen', !e.isIntersecting)),
      { rootMargin: '100px 0px' },
    );
    document.querySelectorAll('.sec, [data-section]').forEach((el) => pause.observe(el));

    return () => {
      reveal.disconnect();
      pause.disconnect();
    };
  }, [pathname]);

  return null;
}
