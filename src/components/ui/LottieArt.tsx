'use client';

import { useEffect, useRef, useState } from 'react';
import type { AnimationItem } from 'lottie-web';
import { cx } from '@/lib/utils';
import styles from './LottieArt.module.css';

type Props = {
  /** JSON file in /public, e.g. /lottie/learn.json */
  src: string;
  /** playback speed, 1 = as exported */
  speed?: number;
  /** loop from this point of the timeline (0–1), like the old site's "start point" */
  loopFrom?: number;
  className?: string;
};

/**
 * Decorative Lottie animation (illustrations from educatree.net).
 * The player (~45 KB gzip) and the file load only when the card gets close
 * to the screen, play only while it is visible, and hold still for people
 * who ask for reduced motion.
 */
export default function LottieArt({ src, speed = 1, loopFrom = 0, className }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = box.current!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let anim: AnimationItem | null = null;
    let visible = false;
    let cancelled = false;

    const sync = () => {
      if (!anim || reduce) return;
      if (visible && !document.hidden) anim.play();
      else anim.pause();
    };

    const load = async () => {
      const [{ default: lottie }, data] = await Promise.all([
        import('lottie-web/build/player/lottie_light'),
        fetch(src).then((r) => r.json()),
      ]);
      if (cancelled) return;
      anim = lottie.loadAnimation({
        container: el,
        renderer: 'svg',
        loop: true,
        autoplay: false,
        animationData: data,
        rendererSettings: { preserveAspectRatio: 'xMidYMid meet', progressiveLoad: true },
      });
      anim.setSpeed(speed);
      anim.addEventListener('DOMLoaded', () => {
        if (!anim) return;
        const last = anim.totalFrames;
        const first = Math.round(last * loopFrom);
        if (reduce) anim.goToAndStop(Math.round(last * 0.6), true);
        else if (first > 0) anim.playSegments([first, last], true);
        setReady(true);
        sync();
      });
    };

    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        load().catch(() => {});
      },
      { rootMargin: '300px 0px' },
    );
    const seen = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      sync();
    });
    near.observe(el);
    seen.observe(el);
    document.addEventListener('visibilitychange', sync);

    return () => {
      cancelled = true;
      near.disconnect();
      seen.disconnect();
      document.removeEventListener('visibilitychange', sync);
      anim?.destroy();
    };
  }, [src, speed, loopFrom]);

  return <div ref={box} className={cx(styles.art, ready && styles.ready, className)} aria-hidden="true" />;
}
