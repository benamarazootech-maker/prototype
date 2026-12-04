import { useEffect, useState } from 'react';
import { ArrowRight, BellRing, Brain, CheckCircle2, CircleDashed, Database, Globe2, Lock, Radio, Sun, Thermometer, type LucideIcon } from 'lucide-react';
import { ButtonLink, Card, Disclaimer, PageHeader, Section, usePageMeta } from '../components/ui';
import { useI18n } from '../hooks/useI18n';

const STEP_ICONS: LucideIcon[] = [Thermometer, Radio, Brain, BellRing];

/** Mini-illustration animée et conceptuelle pour chaque étape. */
function StepArt({ i, active }: { i: number; active: boolean }) {
  const c = active ? '#12B886' : '#94A3B8';
  return (
    <svg viewBox="0 0 120 60" className="h-14 w-28" aria-hidden="true">
      {i === 0 && (
        <>
          <circle cx="30" cy="30" r="10" fill={c} opacity="0.25" className={active ? 'anim-ping' : ''} />
          <circle cx="30" cy="30" r="6" fill={c} />
          <path d="M44 30 h10 l4 -10 l6 20 l4 -10 h30" fill="none" stroke={c} strokeWidth="2" />
        </>
      )}
      {i === 1 && (
        <>
          <circle cx="20" cy="30" r="6" fill={c} />
          <path d="M28 30 C 50 5, 70 55, 96 30" fill="none" stroke={c} strokeWidth="2" className={active ? 'anim-dash' : ''} />
          <rect x="94" y="18" width="18" height="24" rx="4" fill="none" stroke={c} strokeWidth="2" />
        </>
      )}
      {i === 2 && (
        <>
          <polyline points="8,48 28,40 44,44 60,26 76,30 92,14 112,18" fill="none" stroke={c} strokeWidth="2" />
          <circle cx="92" cy="14" r="5" fill="#F4B942" className={active ? 'anim-ping' : ''} />
          <line x1="8" y1="34" x2="112" y2="34" stroke={c} strokeDasharray="3 4" opacity="0.6" />
        </>
      )}
      {i === 3 && (
        <>
          <rect x="38" y="8" width="44" height="44" rx="10" fill="none" stroke={c} strokeWidth="2" />
          <path d="M60 18 v14 M60 38 v3" stroke={active ? '#F4B942' : c} strokeWidth="3" strokeLinecap="round" />
          <circle cx="82" cy="10" r="6" fill="#EF4444" className={active ? 'anim-ping' : ''} />
        </>
      )}
    </svg>
  );
}

export default function Solution() {
  const { t, path } = useI18n();
  const S = t.solution;
  usePageMeta(S.title, S.intro);
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % 4), 3500);
    return () => window.clearInterval(id);
  }, [auto]);

  return (
    <>
      <PageHeader eyebrow={S.eyebrow} title={S.title} intro={S.intro} photo={{ name: 'field-device-closeup', alt: t.photos.device }} />

      <Section tone="light">
        <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4" onMouseEnter={() => setAuto(false)} onFocus={() => setAuto(false)}>
          {S.steps.map((s, i) => {
            const Icon = STEP_ICONS[i];
            const on = active === i;
            return (
              <li key={s.title}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-pressed={on}
                  className={`h-full w-full rounded-2xl border p-6 text-start transition-all ${on ? 'border-vital bg-vital-50 ring-2 ring-vital' : 'border-slate-200 bg-white hover:border-navy/30'}`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`num text-sm font-extrabold text-vital-700`}>0{i + 1}</span>
                    <Icon className={`h-6 w-6 ${on ? 'text-vital-700' : 'text-navy'}`} aria-hidden="true" />
                  </div>
                  <div className="mt-4">
                    <StepArt i={i} active={on} />
                  </div>
                  <h3 className="mt-3 text-xl font-extrabold uppercase tracking-wide">{s.title}</h3>
                  <p className={`mt-2 text-sm leading-relaxed ${on ? 'text-navy/80' : 'text-muted'}`}>{s.text}</p>
                  <p className={`mt-4 inline-block rounded-full px-2.5 py-0.5 text-[0.7rem] font-semibold ${i < 2 ? 'bg-vital-50 text-vital-700' : 'bg-sky-50 text-sky-800'}`}>{S.stepStatus[i]}</p>
                </button>
              </li>
            );
          })}
        </ol>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to={path('/demo')} variant="secondary" icon={ArrowRight}>
            {t.home.ctaDemo}
          </ButtonLink>
        </div>
        <div className="mt-6">
          <Disclaimer>{S.ipNote}</Disclaimer>
        </div>
      </Section>

      <Section tone="mist">
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <Sun className="h-8 w-8 text-solar-800" aria-hidden="true" />
            <h2 className="mt-3 text-xl font-bold">{S.solarTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{S.solarText}</p>
          </Card>
          <Card>
            <Thermometer className="h-8 w-8 text-alert-700" aria-hidden="true" />
            <h2 className="mt-3 text-xl font-bold">{S.semiAridTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{S.semiAridText}</p>
          </Card>
        </div>
        <h2 className="mt-14 text-2xl font-extrabold">{S.maturityTitle}</h2>
        <ol className="mt-6 grid gap-3 md:grid-cols-4">
          {S.maturity.map((m) => {
            const st = m.state as 'done' | 'current' | 'future';
            return (
              <li key={m.label} className={`rounded-2xl p-5 ring-1 ${st === 'done' ? 'bg-vital-50 ring-vital/30' : st === 'current' ? 'bg-solar-50 ring-solar/50' : 'bg-white ring-slate-200'}`}>
                {st === 'future' ? <CircleDashed className="h-5 w-5 text-slate-400" aria-hidden="true" /> : <CheckCircle2 className={`h-5 w-5 ${st === 'done' ? 'text-vital-700' : 'text-solar-800'}`} aria-hidden="true" />}
                <p className="mt-2 text-xs font-bold uppercase tracking-wide text-muted">{S.maturityStates[st]}</p>
                <p className="mt-1 font-semibold">{m.label}</p>
              </li>
            );
          })}
        </ol>
      </Section>

      <Section id="impact" eyebrow={S.sustainEyebrow} title={S.sustainTitle} tone="glacier">
        <ul className="flex flex-wrap gap-2">
          {S.impacts.map((i) => (
            <li key={i} className="rounded-full bg-white px-4 py-2 text-sm font-medium ring-1 ring-line">
              {i}
            </li>
          ))}
        </ul>
        <h3 className="mt-12 text-xl font-bold">{S.sdgTitle}</h3>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {S.sdgs.map((g) => (
            <li key={g.n} className="rounded-2xl bg-white p-5 ring-1 ring-line">
              <span className="num inline-flex h-10 w-10 items-center justify-center rounded-xl bg-solar text-lg font-extrabold text-navy">{g.n}</span>
              <p className="mt-3 font-bold">{g.title}</p>
              <p className="mt-1 text-sm text-muted">{g.text}</p>
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Disclaimer>{S.sdgNote}</Disclaimer>
        </div>
      </Section>

      <Section id="platform" title={S.platformTitle} intro={S.platformIntro} tone="light">
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <Globe2 className="h-7 w-7 text-vital-700" aria-hidden="true" />
            <h3 className="mt-3 text-lg font-bold">{S.publicTitle}</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {S.publicItems.map((i) => (
                <li key={i} className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-vital-700" aria-hidden="true" />
                  {i}
                </li>
              ))}
            </ul>
          </Card>
          <Card className="border-dashed">
            <Lock className="h-7 w-7 text-navy-600" aria-hidden="true" />
            <h3 className="mt-3 text-lg font-bold">{S.privateTitle}</h3>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {S.privateItems.map((i) => (
                <li key={i} className="flex gap-2">
                  <Database className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                  {i}
                </li>
              ))}
            </ul>
          </Card>
        </div>
        <p className="mt-5 text-sm font-medium text-muted">{S.privateNote}</p>
      </Section>
    </>
  );
}
