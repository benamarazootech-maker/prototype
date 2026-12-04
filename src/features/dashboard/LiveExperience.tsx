import { useMemo, useState } from 'react';
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  Battery,
  BatteryLow,
  Bell,
  CloudSun,
  Download,
  Droplets,
  Gauge,
  HeartPulse,
  Info,
  Thermometer,
  Wifi,
  WifiOff,
  type LucideIcon,
} from 'lucide-react';
import { fmt, useI18n } from '../../hooks/useI18n';
import type { RiskLevel } from '../../utils/thi';
import { HERD, NOW_HOUR, SCENARIOS, formatHour, series24h, series7d, snapshot, type Animal, type Point, type ScenarioId } from './simulation';

export const RISK_STYLE: Record<RiskLevel, { text: string; bg: string; ring: string; dot: string; hex: string }> = {
  low: { text: 'text-vital-700', bg: 'bg-vital-50', ring: 'ring-vital/40', dot: 'bg-vital', hex: '#12B886' },
  moderate: { text: 'text-solar-800', bg: 'bg-solar-50', ring: 'ring-solar/60', dot: 'bg-solar', hex: '#F4B942' },
  high: { text: 'text-alert-700', bg: 'bg-red-50', ring: 'ring-alert/50', dot: 'bg-alert', hex: '#EF4444' },
  unknown: { text: 'text-slate-600', bg: 'bg-slate-100', ring: 'ring-slate-300', dot: 'bg-slate-400', hex: '#94A3B8' },
};

const COMPARE_COLORS = ['#0B253C', '#12B886', '#F4B942'];

/** Export CSV des données SIMULÉES uniquement (généré dans le navigateur, rien n'est envoyé). */
function downloadCsv(rows: Point[], filename: string, label: string) {
  const head = 'time,body_temp_C,heart_rate_bpm,ambient_temp_C,humidity_pct_simulated,thi_simulated';
  const lines = rows.map((p) => [p.label, p.body, p.hr, p.ambient, p.humidity, p.thi].map((v) => (v === null ? '' : String(v))).join(','));
  const csv = `# ${label}\n${head}\n${lines.join('\n')}\n`;
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function Kpi({ icon: Icon, label, value, unit, hint, tone = 'navy' }: { icon: LucideIcon; label: string; value: string; unit?: string; hint?: string; tone?: 'navy' | 'vital' | 'solar' | 'alert' | 'slate' }) {
  const toneCls = { navy: 'text-navy', vital: 'text-vital-700', solar: 'text-solar-800', alert: 'text-alert-700', slate: 'text-slate-500' }[tone];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4">
      <p className="flex items-center gap-1.5 text-xs font-medium text-muted">
        <Icon className="h-4 w-4" aria-hidden="true" />
        {label}
      </p>
      <p className={`num mt-1.5 text-2xl font-extrabold ${toneCls}`} dir="ltr">
        {value}
        {unit && <span className="ms-1 text-sm font-semibold text-muted">{unit}</span>}
      </p>
      {hint && <p className="mt-1 text-[0.7rem] leading-snug text-muted">{hint}</p>}
    </div>
  );
}

export default function LiveExperience() {
  const { t, num } = useI18n();
  const L = t.live;
  const [scenario, setScenario] = useState<ScenarioId>('normal');
  const [animalId, setAnimalId] = useState(HERD[0].id);
  const [range, setRange] = useState<'24h' | '7d'>('24h');
  const [filter, setFilter] = useState<RiskLevel | 'all'>('all');
  const [compare, setCompare] = useState<string[]>([HERD[0].id, HERD[2].id]);
  const [compareMsg, setCompareMsg] = useState('');

  const animal = HERD.find((a) => a.id === animalId) as Animal;
  const snap = useMemo(() => snapshot(scenario, animal), [scenario, animal]);
  const data = useMemo(
    () => (range === '24h' ? series24h(scenario, animal) : series7d(scenario, animal, (d) => fmt(L.dayShort, { n: d }))),
    [range, scenario, animal, L.dayShort],
  );
  const herd = useMemo(() => HERD.map((a) => ({ a, s: snapshot(scenario, a) })), [scenario]);
  const compareData = useMemo(() => {
    const series = compare.map((id) => series24h(scenario, HERD.find((a) => a.id === id)!));
    return series[0]?.map((p, i) => {
      const row: Record<string, string | number | null> = { label: p.label };
      compare.forEach((id, k) => (row[id] = series[k][i].body));
      return row;
    }) ?? [];
  }, [compare, scenario]);

  const c = snap.current;
  const style = RISK_STYLE[snap.risk];
  const d1 = (n: number | null) => (n === null ? '—' : num(n, { minimumFractionDigits: 1, maximumFractionDigits: 1 }));
  const d0 = (n: number | null) => (n === null ? '—' : num(n, { maximumFractionDigits: 0 }));

  const notifications: { tone: RiskLevel; text: string }[] = [];
  if (!snap.online) notifications.push({ tone: 'unknown', text: fmt(L.notif.offline, { time: snap.lastSeen ?? '' }) });
  if (snap.risk === 'high') notifications.push({ tone: 'high', text: L.notif.high });
  if (snap.firstHighBodyHour !== null) notifications.push({ tone: 'high', text: fmt(L.notif.body, { time: formatHour(snap.firstHighBodyHour) }) });
  if (snap.firstVigilanceHour !== null) notifications.push({ tone: 'moderate', text: fmt(L.notif.thi, { time: formatHour(snap.firstVigilanceHour) }) });
  if (snap.battery < 50) notifications.push({ tone: 'moderate', text: fmt(L.notif.battery, { value: snap.battery }) });

  const toggleCompare = (id: string) => {
    setCompareMsg('');
    setCompare((cur) => {
      if (cur.includes(id)) return cur.filter((x) => x !== id);
      if (cur.length >= 3) {
        setCompareMsg(L.compareMax);
        return cur;
      }
      return [...cur, id];
    });
  };

  const tickStyle = { fontSize: 11, fill: '#475569' };

  return (
    <div className="space-y-8">
      {/* barre d'état */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-glacier px-5 py-4 text-navy">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-lg bg-white px-3 py-1.5 text-sm font-bold ring-1 ring-line">
            {L.animal} <span className="font-mono" dir="ltr">{animal.id}</span>
          </span>
          <span className="rounded-full bg-solar px-3 py-1 text-xs font-bold text-navy">{L.mode}</span>
          <span className="text-sm text-muted">{fmt(L.nowLabel, { time: formatHour(NOW_HOUR) })}</span>
        </div>
        <span className={`inline-flex items-center gap-2 text-sm font-semibold ${snap.online ? 'text-vital-700' : 'text-solar-800'}`}>
          {snap.online ? <Wifi className="h-4 w-4" aria-hidden="true" /> : <WifiOff className="h-4 w-4" aria-hidden="true" />}
          {snap.online ? L.online : L.offline}
        </span>
      </div>

      {/* scénarios */}
      <fieldset>
        <legend className="mb-3 text-sm font-bold text-navy">{L.scenarioTitle}</legend>
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4" role="radiogroup">
          {SCENARIOS.map((s) => (
            <label
              key={s}
              className={`cursor-pointer rounded-xl border px-4 py-3 text-sm font-semibold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-solar ${
                scenario === s ? 'border-navy bg-navy text-white' : 'border-slate-200 bg-white text-navy hover:border-navy/40'
              }`}
            >
              <input type="radio" name="scenario" value={s} checked={scenario === s} onChange={() => setScenario(s)} className="sr-only" />
              {L.scenarios[s].label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className={`flex items-start gap-3 rounded-2xl p-4 ring-1 ${style.bg} ${style.ring}`} aria-live="polite">
        <Info className={`mt-0.5 h-5 w-5 shrink-0 ${style.text}`} aria-hidden="true" />
        <div>
          <p className={`font-bold ${style.text}`}>
            {L.scenarios[scenario].label} — {L.risk} : {L.riskLevels[snap.risk]}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-navy/80">{L.scenarios[scenario].explain}</p>
        </div>
      </div>

      {/* indicateurs */}
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <Kpi icon={Thermometer} label={L.bodyTemp} value={d1(c.body)} unit="°C" tone={(c.body ?? 0) >= 39.3 ? 'alert' : 'vital'} hint={!snap.online ? fmt(L.lastSeen, { time: snap.lastSeen ?? '' }) : undefined} />
        <Kpi icon={HeartPulse} label={L.heartRate} value={d0(c.hr)} unit="BPM" tone={(c.hr ?? 0) >= 84 ? 'solar' : 'vital'} />
        <Kpi icon={CloudSun} label={L.ambient} value={d1(c.ambient)} unit="°C" />
        <Kpi icon={Droplets} label={L.humidity} value={d0(c.humidity)} unit="%" hint={L.humiditySim} tone="slate" />
        <Kpi icon={Gauge} label={L.thi} value={d1(c.thi)} hint={L.thiHint} tone={(c.thi ?? 0) >= 79 ? 'alert' : (c.thi ?? 0) >= 68 ? 'solar' : 'vital'} />
        <div className={`rounded-2xl p-4 ring-1 ${style.bg} ${style.ring}`}>
          <p className="text-xs font-medium text-muted">{L.risk}</p>
          <p className={`mt-1.5 flex items-center gap-2 text-xl font-extrabold ${style.text}`}>
            <span className={`h-3 w-3 rounded-full ${style.dot}`} aria-hidden="true" />
            {L.riskLevels[snap.risk]}
          </p>
        </div>
        <Kpi icon={snap.battery < 50 ? BatteryLow : Battery} label={L.battery} value={d0(snap.battery)} unit="%" tone={snap.battery < 50 ? 'solar' : 'vital'} />
        <Kpi icon={snap.online ? Wifi : WifiOff} label={L.connection} value={snap.online ? '●' : '○'} hint={snap.online ? L.online : L.offline} tone={snap.online ? 'vital' : 'solar'} />
      </div>

      {/* historique + notifications */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-2">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold">{L.history}</h3>
            <div className="inline-flex rounded-full bg-mist p-1" role="group" aria-label={L.history}>
              {(['24h', '7d'] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  aria-pressed={range === r}
                  onClick={() => setRange(r)}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold ${range === r ? 'bg-navy text-white' : 'text-navy'}`}
                >
                  {r === '24h' ? L.h24 : L.d7}
                </button>
              ))}
            </div>
          </div>
          <div className="ltr-island grid gap-6">
            <div className="h-56">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 5, right: 12, left: -8, bottom: 0 }}>
                  <CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" />
                  <XAxis dataKey="label" tick={tickStyle} interval={range === '24h' ? 3 : 7} />
                  <YAxis yAxisId="t" domain={[37.5, 41]} tick={tickStyle} />
                  <YAxis yAxisId="h" orientation="right" domain={[50, 120]} tick={tickStyle} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <ReferenceLine yAxisId="t" y={39.3} stroke="#EF4444" strokeDasharray="4 4" />
                  <Line yAxisId="t" type="monotone" dataKey="body" name={L.chartBody} stroke="#0A7C5C" strokeWidth={2.2} dot={false} connectNulls={false} isAnimationActive={false} />
                  <Line yAxisId="h" type="monotone" dataKey="hr" name={L.chartHr} stroke="#0B253C" strokeWidth={1.6} strokeDasharray="5 3" dot={false} connectNulls={false} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 5, right: 12, left: -8, bottom: 0 }}>
                  <CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" />
                  <XAxis dataKey="label" tick={tickStyle} interval={range === '24h' ? 3 : 7} />
                  <YAxis domain={[0, 95]} tick={tickStyle} />
                  <Tooltip />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <ReferenceLine y={68} stroke="#F4B942" strokeDasharray="4 4" label={{ value: 'THI 68', fontSize: 10, fill: '#8A5A00', position: 'insideTopLeft' }} />
                  <Line type="monotone" dataKey="ambient" name={L.chartAmbient} stroke="#F4B942" strokeWidth={2} dot={false} connectNulls={false} isAnimationActive={false} />
                  <Line type="monotone" dataKey="thi" name={L.chartThi} stroke="#2A5A80" strokeWidth={2} dot={false} connectNulls={false} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-muted">{t.common.unitsNote}</p>
            <button
              type="button"
              onClick={() => downloadCsv(data, `hbt-simulation-${animal.id}-${scenario}-${range}.csv`, L.csvLabel)}
              className="inline-flex min-h-10 items-center gap-2 rounded-full border border-line px-4 text-xs font-bold text-navy hover:bg-mist"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              {L.exportCsv}
            </button>
          </div>
          <details className="mt-3 rounded-xl border border-line">
            <summary className="cursor-pointer px-4 py-2.5 text-sm font-semibold">{L.tableView}</summary>
            <div className="max-h-72 overflow-auto">
              <table className="w-full text-xs" dir="ltr">
                <thead className="sticky top-0 bg-mist">
                  <tr>
                    {['', L.chartBody, L.chartHr, L.chartAmbient, L.chartThi].map((h) => (
                      <th key={h} scope="col" className="px-3 py-2 text-start font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="num">
                  {data.map((p) => (
                    <tr key={p.label} className="border-t border-line">
                      <th scope="row" className="px-3 py-1.5 text-start font-medium">
                        {p.label}
                      </th>
                      <td className="px-3 py-1.5">{p.body ?? '—'}</td>
                      <td className="px-3 py-1.5">{p.hr ?? '—'}</td>
                      <td className="px-3 py-1.5">{p.ambient ?? '—'}</td>
                      <td className="px-3 py-1.5">{p.thi ?? '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h3 className="flex items-center gap-2 font-bold">
            <Bell className="h-5 w-5 text-navy" aria-hidden="true" />
            {L.notifications}
          </h3>
          <ul className="mt-4 space-y-3" aria-live="polite">
            {notifications.length === 0 && <li className="rounded-xl bg-vital-50 p-3 text-sm text-vital-700">{L.noNotif}</li>}
            {notifications.map((n, i) => (
              <li key={i} className={`flex gap-2 rounded-xl p-3 text-sm ${RISK_STYLE[n.tone].bg}`}>
                <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${RISK_STYLE[n.tone].dot}`} aria-hidden="true" />
                <span className="text-navy">{n.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* troupeau */}
      <section aria-labelledby="herd-title" className="rounded-2xl border border-slate-200 bg-mist p-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h3 id="herd-title" className="text-lg font-bold">
              {L.herdTitle}
            </h3>
            <p className="mt-1 text-sm text-muted">{L.herdIntro}</p>
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label={L.filter}>
            {(['all', 'low', 'moderate', 'high', 'unknown'] as const).map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`rounded-full px-3 py-1.5 text-xs font-bold ring-1 ${filter === f ? 'bg-navy text-white ring-navy' : 'bg-white text-navy ring-slate-200'}`}
              >
                {f === 'all' ? L.filterAll : L.riskLevels[f]}
                <span className="ms-1 opacity-70">({f === 'all' ? herd.length : herd.filter((h) => h.s.risk === f).length})</span>
              </button>
            ))}
          </div>
        </div>

        <p className="mt-4 text-xs font-bold uppercase tracking-wider text-muted">{L.summary}</p>
        <div className="mt-2 flex h-3 overflow-hidden rounded-full bg-slate-200" aria-hidden="true">
          {(['low', 'moderate', 'high', 'unknown'] as const).map((r) => {
            const n = herd.filter((h) => h.s.risk === r).length;
            return n ? <div key={r} className={RISK_STYLE[r].dot} style={{ width: `${(n / herd.length) * 100}%` }} /> : null;
          })}
        </div>

        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {herd
            .filter((h) => filter === 'all' || h.s.risk === filter)
            .map(({ a, s }) => {
              const st = RISK_STYLE[s.risk];
              const selected = a.id === animalId;
              return (
                <li key={a.id} className={`rounded-xl border bg-white p-4 ${selected ? 'border-navy ring-2 ring-navy' : 'border-slate-200'}`}>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold" dir="ltr">
                      {a.id}
                    </span>
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[0.7rem] font-bold ${st.bg} ${st.text}`}>
                      <span className={`h-2 w-2 rounded-full ${st.dot}`} aria-hidden="true" />
                      {L.riskLevels[s.risk]}
                    </span>
                  </div>
                  <p className="num mt-2 text-sm text-muted" dir="ltr">
                    {d1(s.current.body)} °C · {d0(s.current.hr)} BPM
                  </p>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setAnimalId(a.id)}
                      aria-pressed={selected}
                      className="rounded-full bg-navy px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-700"
                    >
                      {fmt(L.selectAnimal, { id: a.id })}
                    </button>
                    <label className="flex items-center gap-1.5 text-xs text-muted">
                      <input type="checkbox" checked={compare.includes(a.id)} onChange={() => toggleCompare(a.id)} className="h-4 w-4 accent-[#12B886]" />
                      {L.compareTitle.split(' ')[0]}
                    </label>
                  </div>
                </li>
              );
            })}
        </ul>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
          <h4 className="font-bold">{L.compareTitle}</h4>
          <p className="mt-1 text-sm text-muted">{L.compareHint}</p>
          {compareMsg && (
            <p className="mt-2 text-sm font-semibold text-alert-700" role="alert">
              {compareMsg}
            </p>
          )}
          <div className="ltr-island mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={compareData} margin={{ top: 5, right: 12, left: -8, bottom: 0 }}>
                <CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" />
                <XAxis dataKey="label" tick={tickStyle} interval={3} />
                <YAxis domain={[37.5, 41]} tick={tickStyle} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                {compare.map((id, i) => (
                  <Line key={id} type="monotone" dataKey={id} name={`${id} (°C)`} stroke={COMPARE_COLORS[i]} strokeWidth={2} dot={false} connectNulls={false} isAnimationActive={false} />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </div>
  );
}
