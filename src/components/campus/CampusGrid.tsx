import { Icon } from '@/components/ui/Icons';
import { CAMPUSES, SITE } from '@/content/site';
import type { Dictionary } from '@/i18n/dictionaries/fr';
import { cx, mapsDirectionsUrl, telHref } from '@/lib/utils';
import MapEmbed from './MapEmbed';
import styles from './CampusGrid.module.css';

type Props = { t: Dictionary['campuses']; ui: Dictionary['ui'] };

/** One card per campus: live map, address, phone, directions. */
export default function CampusGrid({ t, ui }: Props) {
  return (
    <div className={styles.grid}>
      {CAMPUSES.map((c, i) => (
        <article key={c.id} className={cx(styles.card, c.isNew && styles.new)} data-reveal style={{ transitionDelay: `${i * 0.07}s` }}>
          <MapEmbed query={c.mapQuery} title={ui.mapTitle.replace('{name}', c.name)} />
          <div className={styles.body}>
            {c.isNew && <span className={styles.badge}>{ui.isNew}</span>}
            <h3>{c.name}</h3>
            <p className={styles.landmark}>
              <Icon.pin size={16} /> {t.landmarks[c.id]}
            </p>
            {c.address ? <p className={styles.address}>{c.address}</p> : <p className={styles.address}>{t.setifNote}</p>}
            <div className={styles.actions}>
              {c.phone ? (
                <a className="btn btn--wine" href={telHref(c.phone)}>
                  <Icon.phone size={16} /> {c.phone}
                </a>
              ) : (
                <a className="btn btn--wine" href={SITE.social.instagram} target="_blank" rel="noreferrer">
                  <Icon.insta size={16} /> {t.instagram}
                </a>
              )}
              <a className="btn btn--ghost" href={mapsDirectionsUrl(c.mapQuery)} target="_blank" rel="noreferrer">
                <Icon.route size={16} /> {ui.directions}
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
