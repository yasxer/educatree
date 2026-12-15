'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from '@/components/ui/Icons';
import { mapsEmbedUrl } from '@/lib/utils';
import styles from './MapEmbed.module.css';

/**
 * Google Maps iframe, mounted only when the card comes near the viewport:
 * a map costs about 1 MB, so the page stays light until you scroll there.
 */
export default function MapEmbed({ query, title }: { query: string; title: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setShow(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: '300px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={styles.map}>
      <div className={styles.placeholder} aria-hidden="true"><Icon.pin size={34} /></div>
      {show && (
        <iframe
          src={mapsEmbedUrl(query)}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      )}
    </div>
  );
}
