import { AlertTriangle } from 'lucide-react';
import { PageHeader, Section, usePageMeta } from '../components/ui';
import LiveExperience from '../features/dashboard/LiveExperience';
import DayWithHbt from '../features/dashboard/DayWithHbt';
import { useI18n } from '../hooks/useI18n';

export default function Demo() {
  const { t } = useI18n();
  const L = t.live;
  usePageMeta(L.title, L.subtitle);
  return (
    <>
      <PageHeader eyebrow={L.eyebrow} title={L.title} intro={L.subtitle} />
      {/* Mention obligatoire, affichée en permanence */}
      <div className="sticky top-16 z-30 border-b border-solar/50 bg-solar-50">
        <p role="note" className="mx-auto flex max-w-7xl items-start gap-2 px-4 py-2.5 text-xs font-medium leading-snug text-[#5b3d00] sm:px-6 sm:text-sm lg:px-8">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>
            {t.disclaimers.live} {t.disclaimers.thresholds}
          </span>
        </p>
      </div>
      <Section tone="light">
        <LiveExperience />
      </Section>
      <Section id="day" title={L.dayTitle} intro={L.dayIntro} tone="mist">
        <DayWithHbt />
      </Section>
    </>
  );
}
