import { useMemo, useState } from 'react';
import { Area, AreaChart, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { CloudSun, Gauge, HeartPulse, Thermometer } from 'lucide-react';
import { useI18n } from '../../hooks/useI18n';
import { riskLevel } from '../../utils/thi';
import { RISK_STYLE } from './LiveExperience';
import { summerDay } from './simulation';

/** « Une journée avec HBT » — journée estivale simulée, curseur temporel. */
export default function DayWithHbt() {
  const { t, num } = useI18n();
  const L = t.live;
  const day = useMemo(() => summerDay(), []);
  const [idx, setIdx] = useState(16); // 08:00
  const p = day[idx];
  const risk = riskLevel(p.thi, p.body);
  const st = RISK_STYLE[risk];
  const phase = p.hour < 6 || p.hour >= 22 ? 'night' : p.hour < 11 ? 'morning' : p.hour < 18 ? 'peak' : 'evening';

  // position du soleil (6 h → 20 h)
  const sunT = Math.min(1, Math.max(0, (p.hour - 6) / 14));
  const sunX = 20 + sunT * 260;
  const sunY = 110 - Math.sin(sunT * Math.PI) * 90;
  const sunUp = p.hour >= 6 && p.hour <= 20;
  const d1 = (n: number | null) => (n === null ? '—' : num(n, { minimumFractionDigits: 1, maximumFractionDigits: 1 }));

  return (
    <div className="grid gap-6 lg:grid-cols-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-2">
        <svg viewBox="0 0 300 130" className="w-full" aria-hidden="true">
          <rect width="300" height="130" rx="14" fill={sunUp ? '#E8F4FB' : '#0B253C'} />
          <path d="M20 110 Q150 -70 280 110" fill="none" stroke={sunUp ? '#F4B942' : '#ffffff'} strokeOpacity="0.35" strokeDasharray="4 5" />
          {sunUp ? <circle cx={sunX} cy={sunY} r="12" fill="#F4B942" /> : <circle cx="250" cy="30" r="9" fill="#F8FAFC" />}
          <path d="M0 112 Q75 100 150 112 T300 108 V130 H0 Z" fill="#F4B942" fillOpacity="0.35" />
        </svg>
        <label htmlFor="day-slider" className="mt-5 flex items-center justify-between text-sm font-bold">
          <span>{L.hour}</span>
          <span className="num rounded-lg bg-navy px-2.5 py-1 font-mono text-white" dir="ltr">
            {p.label}
          </span>
        </label>
        <input
          id="day-slider"
          type="range"
          min={0}
          max={day.length - 1}
          value={idx}
          onChange={(e) => setIdx(Number(e.target.value))}
          aria-valuetext={p.label}
          className="mt-3 w-full accent-[#12B886]"
          dir="ltr"
        />
        <div className="mt-1 flex justify-between text-[0.7rem] text-muted" dir="ltr">
          <span>00:00</span>
          <span>06:00</span>
          <span>12:00</span>
          <span>18:00</span>
          <span>23:30</span>
        </div>
        <div className="mt-5 grid grid-cols-2 gap-3">
          {[
            { icon: CloudSun, label: L.ambient, v: `${d1(p.ambient)} °C` },
            { icon: Gauge, label: L.thi, v: d1(p.thi) },
            { icon: Thermometer, label: L.bodyTemp, v: `${d1(p.body)} °C` },
            { icon: HeartPulse, label: L.heartRate, v: `${p.hr ?? '—'} BPM` },
          ].map(({ icon: Icon, label, v }) => (
            <div key={label} className="rounded-xl bg-mist p-3">
              <p className="flex items-center gap-1 text-[0.7rem] text-muted">
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {label}
              </p>
              <p className="num mt-1 font-extrabold" dir="ltr">
                {v}
              </p>
            </div>
          ))}
        </div>
        <div className={`mt-4 rounded-xl p-3 text-sm ring-1 ${st.bg} ${st.ring}`} aria-live="polite">
          <p className={`font-bold ${st.text}`}>
            {L.risk} : {L.riskLevels[risk]}
          </p>
          <p className="mt-1 text-navy/80">{L.phases[phase]}</p>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-3">
        <div className="ltr-island h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={day} margin={{ top: 10, right: 12, left: -8, bottom: 0 }}>
              <defs>
                <linearGradient id="thiFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#F4B942" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#F4B942" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#E2E8F0" strokeDasharray="3 3" />
              <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#475569' }} interval={5} />
              <YAxis yAxisId="thi" domain={[50, 95]} tick={{ fontSize: 11, fill: '#475569' }} />
              <YAxis yAxisId="t" orientation="right" domain={[37.5, 41]} tick={{ fontSize: 11, fill: '#475569' }} />
              <Tooltip />
              <ReferenceLine yAxisId="thi" y={68} stroke="#8A5A00" strokeDasharray="4 4" />
              <ReferenceLine yAxisId="thi" x={p.label} stroke="#0B253C" strokeWidth={2} />
              <Area yAxisId="thi" type="monotone" dataKey="thi" name={L.chartThi} stroke="#F4B942" fill="url(#thiFill)" strokeWidth={2} isAnimationActive={false} />
              <Area yAxisId="t" type="monotone" dataKey="body" name={L.chartBody} stroke="#0A7C5C" fill="none" strokeWidth={2.2} isAnimationActive={false} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-4 rounded-xl bg-vital-50 p-4 text-sm leading-relaxed text-vital-700">{L.dayLesson}</p>
      </div>
    </div>
  );
}
