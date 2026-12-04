import { Compass, Eye, Globe2, Target } from 'lucide-react';
import { Card, PageHeader, Section, usePageMeta } from '../components/ui';
import { useI18n } from '../hooks/useI18n';

export default function About() {
  const { t } = useI18n();
  const A = t.about;
  usePageMeta(A.title, A.intro);
  return (
    <>
      <PageHeader eyebrow={A.eyebrow} title={A.title} intro={A.intro} photo={{ name: 'algeria-tikjda', alt: t.photos.tikjda }} />
      <Section title={A.originTitle} tone="light">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-4 text-base leading-relaxed text-muted">
            {A.origin.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <Target className="h-7 w-7 text-vital-700" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-bold">{A.missionTitle}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{A.mission}</p>
            </Card>
            <Card>
              <Eye className="h-7 w-7 text-vital-700" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-bold">{A.visionTitle}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{A.vision}</p>
            </Card>
          </div>
        </div>
      </Section>
      <Section title={A.valuesTitle} tone="glacier">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {A.values.map((v, i) => (
            <li key={v} className="rounded-2xl bg-white p-5 ring-1 ring-line">
              <span className="num text-xs font-bold text-solar-800">{String(i + 1).padStart(2, '0')}</span>
              <p className="mt-2 font-semibold">{v}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section title={A.sectorsTitle} tone="mist">
        <ul className="flex flex-wrap gap-2">
          {A.sectors.map((s) => (
            <li key={s} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium">
              <Compass className="h-4 w-4 text-vital-700" aria-hidden="true" />
              {s}
            </li>
          ))}
        </ul>
        <h3 className="mt-12 text-xl font-bold">{A.ambitionTitle}</h3>
        <ol className="mt-5 grid gap-3 sm:grid-cols-4">
          {A.ambition.map((s, i) => (
            <li key={s} className="flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-slate-200">
              <Globe2 className={`h-6 w-6 ${i === 0 ? 'text-vital-700' : 'text-navy-600'}`} aria-hidden="true" />
              <span className="font-semibold">{s}</span>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
