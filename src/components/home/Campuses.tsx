import CampusGrid from '@/components/campus/CampusGrid';
import SectionHead from '@/components/ui/SectionHead';
import type { Dictionary } from '@/i18n/dictionaries/fr';

export default function Campuses({ t, ui }: { t: Dictionary['campuses']; ui: Dictionary['ui'] }) {
  return (
    <section className="sec sec--cream" id="campus">
      <div className="wrap">
        <SectionHead eyebrow={t.eyebrow} title={t.title} sub={t.sub} row />
        <CampusGrid t={t} ui={ui} />
      </div>
    </section>
  );
}
