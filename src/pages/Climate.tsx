import { BatteryWarning, Droplets, Flame, HeartPulse, MapPin, Milk, Thermometer, Wallet, type LucideIcon } from 'lucide-react';
import { Card, PageHeader, Section, StatusBadge, usePageMeta } from '../components/ui';
import { references } from '../data/content';
import { useI18n } from '../hooks/useI18n';
import { computeTHI } from '../utils/thi';

const ICONS: LucideIcon[] = [Flame, Thermometer, Thermometer, HeartPulse, Milk, MapPin, BatteryWarning, Wallet];
const CITED = ['nrc1971', 'west2003', 'zimbelman2009', 'dikmen2009'];

function DayPanel({ hot }: { hot: boolean }) {
  const { t, num } = useI18n();
  const C = t.climate;
  const T = hot ? 39 : 22;
  const RH = hot ? 25 : 55;
  const thi = computeTHI(T, RH);
  return (
    <div className={`relative overflow-hidden rounded-2xl p-6 ${hot ? 'bg-gradient-to-br from-[#7c2d12] via-[#b45309] to-solar text-white' : 'bg-gradient-to-br from-sky-100 to-vital-50 text-navy'}`}>
      <svg viewBox="0 0 200 80" className="absolute end-0 top-0 h-24 w-48 opacity-70" aria-hidden="true">
        <circle cx="160" cy="30" r={hot ? 22 : 14} fill={hot ? '#FDE68A' : '#F4B942'} />
        {hot && <circle cx="160" cy="30" r="34" fill="#FDE68A" opacity="0.25" />}
      </svg>
      <h3 className="relative text-xl font-bold">{hot ? C.excessiveTitle : C.favorableTitle}</h3>
      <p className={`relative mt-2 max-w-sm text-sm leading-relaxed ${hot ? 'text-white/85' : 'text-muted'}`}>{hot ? C.excessiveText : C.favorableText}</p>
      <dl className="relative mt-6 grid grid-cols-3 gap-3" dir="ltr">
        <div>
          <dt className="text-[0.7rem] opacity-75">T</dt>
          <dd className="num text-2xl font-extrabold">{T} °C</dd>
        </div>
        <div>
          <dt className="flex items-center gap-1 text-[0.7rem] opacity-75">
            <Droplets className="h-3 w-3" aria-hidden="true" /> RH
          </dt>
          <dd className="num text-2xl font-extrabold">{RH} %</dd>
        </div>
        <div>
          <dt className="text-[0.7rem] opacity-75">THI</dt>
          <dd className="num text-2xl font-extrabold">{num(thi, { maximumFractionDigits: 0 })}</dd>
        </div>
      </dl>
      <p className={`relative mt-4 text-[0.7rem] ${hot ? 'text-white/70' : 'text-muted'}`}>{C.illustrativeValues}</p>
    </div>
  );
}

export default function Climate() {
  const { t } = useI18n();
  const C = t.climate;
  usePageMeta(C.title, C.intro);
  return (
    <>
      <PageHeader eyebrow={C.eyebrow} title={C.title} intro={C.intro} photo={{ name: 'field-herd-dust', alt: t.photos.herdDust }} />
      <Section tone="light">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {C.items.map((it, i) => {
            const Icon = ICONS[i];
            return (
              <li key={it.title}>
                <Card className="h-full">
                  <Icon className={`h-6 w-6 ${i < 3 ? 'text-alert-700' : 'text-navy-600'}`} aria-hidden="true" />
                  <h3 className="mt-3 font-bold">{it.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{it.text}</p>
                </Card>
              </li>
            );
          })}
        </ul>
      </Section>
      <Section title={C.compareTitle} tone="mist">
        <div className="grid gap-6 md:grid-cols-2">
          <DayPanel hot={false} />
          <DayPanel hot />
        </div>
      </Section>
      <Section title={C.indicatorsTitle} tone="light">
        <div className="grid gap-8 lg:grid-cols-2">
          <p className="text-base leading-relaxed text-muted">{C.indicatorsText}</p>
          <Card className="bg-mist">
            <h3 className="font-bold">{C.thiTitle}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{C.thiText}</p>
            <p className="ltr-island mt-4 overflow-x-auto rounded-xl bg-white px-4 py-3 font-mono text-xs text-vital-700 ring-1 ring-line sm:text-sm">{C.thiFormula}</p>
          </Card>
        </div>
      </Section>
      <Section id="references" title={C.refsTitle} tone="mist">
        <p className="mb-5 text-sm text-muted">{C.refsNote}</p>
        <ol className="space-y-3">
          {references
            .filter((r) => CITED.includes(r.id))
            .map((r) => (
              <li key={r.id} className="rounded-xl border border-slate-200 bg-white p-4 text-sm leading-relaxed" dir="ltr">
                <span className="text-navy">{r.citation}</span>
                <span className="ms-2 inline-block align-middle">
                  <StatusBadge status={r.status} />
                </span>
              </li>
            ))}
        </ol>
      </Section>
    </>
  );
}
