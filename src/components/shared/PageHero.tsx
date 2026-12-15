import Image, { type StaticImageData } from 'next/image';
import { rich } from '@/lib/rich';
import styles from './PageHero.module.css';

type Props = {
  eyebrow: string;
  title: string;
  intro: string;
  image: StaticImageData;
  imageAlt: string;
  children?: React.ReactNode;
};

/** Top of the inner pages: title + intro, with a real photo in an arch (the tree's crown). */
export default function PageHero({ eyebrow, title, intro, image, imageAlt, children }: Props) {
  return (
    <section className={styles.hero} data-section>
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.copy}>
          <p className="eyebrow">{eyebrow}</p>
          <h1 className={styles.title}>{rich(title)}</h1>
          <p className={styles.intro}>{intro}</p>
          {children}
        </div>
        <figure className={styles.photo}>
          <Image src={image} alt={imageAlt} placeholder="blur" priority sizes="(max-width: 860px) 100vw, 45vw" />
        </figure>
      </div>
    </section>
  );
}
