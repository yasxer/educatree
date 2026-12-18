import Link from 'next/link';
import { locale as rootLocale } from 'next/root-params';
import { defaultLocale, isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/get-dictionary';
import { rich } from '@/lib/rich';

export default async function NotFound() {
  const param = await rootLocale();
  const locale = isLocale(param) ? param : defaultLocale;
  const t = (await getDictionary(locale)).notFound;
  return (
    <section className="sec sec--paper" style={{ minHeight: '80vh', display: 'grid', placeItems: 'center', textAlign: 'center' }}>
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1 style={{ fontSize: 'clamp(40px, 6vw, 76px)', color: 'var(--wine-deep)', marginBottom: 18 }}>{rich(t.title)}</h1>
        <p style={{ color: 'var(--text-soft)', fontSize: 18, margin: '0 0 28px' }}>{t.text}</p>
        <Link className="btn btn--wine btn--lg" href={`/${locale}`}>{t.back}</Link>
      </div>
    </section>
  );
}
