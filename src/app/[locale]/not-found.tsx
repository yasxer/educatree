import Link from 'next/link';
import { defaultLocale } from '@/i18n/config';
import fr from '@/i18n/dictionaries/fr';
import { rich } from '@/lib/rich';

export default function NotFound() {
  const t = fr.notFound;
  return (
    <section className="sec sec--paper" style={{ minHeight: '80vh', display: 'grid', placeItems: 'center', textAlign: 'center' }}>
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1 style={{ fontSize: 'clamp(40px, 6vw, 76px)', color: 'var(--wine-deep)', marginBottom: 18 }}>{rich(t.title)}</h1>
        <p style={{ color: 'var(--text-soft)', fontSize: 18, margin: '0 0 28px' }}>{t.text}</p>
        <Link className="btn btn--wine btn--lg" href={`/${defaultLocale}`}>{t.back}</Link>
      </div>
    </section>
  );
}
