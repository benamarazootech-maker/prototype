import { useState } from 'react';
import { CheckCircle2, CircleDashed, Loader } from 'lucide-react';
import { PageHeader, Section, StatusBadge, usePageMeta } from '../components/ui';
import { roadmap, type RoadmapState } from '../data/content';
import { useI18n } from '../hooks/useI18n';

const STATE_STYLE: Record<RoadmapState, { dot: string; card: string; icon: typeof CheckCircle2 }> = {
  done: { dot: 'bg-vital text-navy', card: 'border-vital/40 bg-vital-50', icon: CheckCircle2 },
  current: { dot: 'bg-solar text-navy', card: 'border-solar/60 bg-solar-50', icon: Loader },
  future: { dot: 'bg-white text-slate-500 ring-2 ring-slate-300', card: 'border-slate-200 bg-white', icon: CircleDashed },
};

export default function Roadmap() {
  const { t } = useI18n();
  const R = t.roadmap;
  usePageMeta(R.title, R.intro);
  const [filter, setFilter] = useState<RoadmapState | 'all'>('all');

  return (
    <>
      <PageHeader eyebrow={R.eyebrow} title={R.title} intro={R.intro} />
      <Section tone="light">
        <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label={R.title}>
          {(['all', 'done', 'current', 'future'] as const).map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)} className={`rounded-full px-4 py-1.5 text-sm font-semibold ring-1 ${filter === f ? 'bg-navy text-white ring-navy' : 'ring-slate-300'}`}>
              {f === 'all' ? t.research.all : R.states[f]}
            </button>
          ))}
        </div>
        <ol className="relative space-y-4 border-s-2 border-slate-200 ps-8">
          {roadmap.map((step, i) => {
            const st = STATE_STYLE[step.state];
            const Icon = st.icon;
            const dim = filter !== 'all' && filter !== step.state;
            return (
              <li key={step.key} className={`relative transition-opacity ${dim ? 'opacity-30' : ''}`}>
                <span className={`num absolute -start-[3.2rem] top-4 flex h-9 w-9 items-center justify-center rounded-full text-xs font-extrabold ${st.dot}`}>{i + 1}</span>
                <div className={`flex flex-wrap items-center justify-between gap-3 rounded-2xl border p-5 ${st.card}`}>
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5 text-navy" aria-hidden="true" />
                    <span className="font-bold">{R.steps[step.key as keyof typeof R.steps]}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold uppercase tracking-wide text-muted">{R.states[step.state]}</span>
                    {step.status === 'toVerify' && <StatusBadge status="toVerify" />}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </Section>
    </>
  );
}
