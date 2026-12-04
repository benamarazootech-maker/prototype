import type { ReactNode } from 'react';
import { Activity, HeartPulse, Sun, Thermometer, Wifi } from 'lucide-react';
import { useI18n } from '../hooks/useI18n';

/**
 * Illustration vectorielle ORIGINALE et CONCEPTUELLE d'une vache connectée.
 * Aucune forme de dispositif n'est représentée : seules des « zones de mesure »
 * lumineuses symbolisent le principe. Valeurs affichées : fictives.
 */
const P: [number, number][] = [
  [56, 152], [46, 132], [52, 110], [66, 92], [90, 86], [120, 100], [168, 92], [222, 98], [276, 94], [318, 100],
  [334, 124], [332, 160], [322, 200], [324, 254], [306, 254], [300, 204], [282, 182], [266, 194], [246, 186],
  [196, 184], [178, 190], [176, 254], [158, 254], [152, 196], [130, 172], [108, 160], [84, 158], [66, 160],
];
const I: [number, number][] = [
  [150, 130], [210, 136], [272, 138], [240, 116], [182, 112], [96, 122],
];
const EDGES: [string, string][] = [
  ['p5', 'i4'], ['p6', 'i4'], ['i4', 'i0'], ['i4', 'i3'], ['p7', 'i3'], ['i3', 'p8'], ['i3', 'i1'], ['i1', 'i0'],
  ['i1', 'i2'], ['i2', 'p8'], ['i2', 'p10'], ['i2', 'p16'], ['i1', 'p19'], ['i0', 'p24'], ['i0', 'p23'], ['i0', 'p20'],
  ['i1', 'p18'], ['p11', 'i2'], ['i5', 'p3'], ['i5', 'p26'], ['i5', 'p5'], ['i5', 'p1'], ['i5', 'i0'], ['p15', 'i2'],
];
const pt = (k: string) => (k[0] === 'p' ? P[Number(k.slice(1))] : I[Number(k.slice(1))]);

export default function CowIllustration() {
  const { t } = useI18n();
  const v = t.heroViz;
  return (
    <figure className="relative mx-auto w-full max-w-xl">
      <div role="img" aria-label={v.ariaLabel} className="relative aspect-[7/5] overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-navy-800 to-navy shadow-2xl">
        <svg viewBox="0 0 420 300" className="absolute inset-0 h-full w-full" aria-hidden="true" focusable="false">
          <defs>
            <radialGradient id="sunGlow" cx="0.5" cy="0.5" r="0.5">
              <stop offset="0%" stopColor="#F4B942" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#F4B942" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F4B942" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#F4B942" stopOpacity="0.02" />
            </linearGradient>
          </defs>

          {/* soleil */}
          <circle cx="368" cy="46" r="60" fill="url(#sunGlow)" />
          <circle cx="368" cy="46" r="17" fill="#F4B942" />
          {/* paysage semi-aride */}
          <path d="M0 250 Q70 232 140 246 T280 240 T420 236 V300 H0 Z" fill="url(#ground)" />
          <path d="M0 262 Q90 252 190 262 T420 256" fill="none" stroke="#F4B942" strokeOpacity="0.25" />
          <g stroke="#12B886" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" fill="none">
            <path d="M28 250v-12M28 242l-6-6M28 244l6-7" />
            <path d="M384 246v-10M384 240l-5-5M384 241l5-6" />
          </g>

          {/* pattes côté éloigné */}
          <g stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1.2">
            <path d="M196 186 L192 252 M290 186 L292 252" />
          </g>

          {/* maillage */}
          <g stroke="#12B886" strokeOpacity="0.28" strokeWidth="1">
            {EDGES.map(([a, b]) => {
              const A = pt(a);
              const B = pt(b);
              return <line key={a + b} x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} />;
            })}
          </g>
          {/* silhouette */}
          <polygon points={P.map((p) => p.join(',')).join(' ')} fill="#12B886" fillOpacity="0.06" stroke="#E8FFF7" strokeOpacity="0.9" strokeWidth="1.6" strokeLinejoin="round" />
          {/* corne, oreille, queue, œil */}
          <path d="M78 89 Q62 80 68 64" fill="none" stroke="#E8FFF7" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M96 90 L120 82 L110 100 Z" fill="none" stroke="#E8FFF7" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M330 108 Q354 150 346 198" fill="none" stroke="#E8FFF7" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="346" cy="203" r="4" fill="#E8FFF7" fillOpacity="0.8" />
          <circle cx="68" cy="112" r="2.6" fill="#E8FFF7" />
          {/* nœuds */}
          {[...P, ...I].map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i >= P.length ? 2.6 : 1.8} fill="#12B886" />
          ))}

          {/* zones de mesure conceptuelles */}
          <g>
            <circle cx="150" cy="130" r="7" fill="#12B886" className="anim-ping" />
            <circle cx="150" cy="130" r="5" fill="#12B886" />
            <circle cx="96" cy="122" r="6" fill="#F4B942" className="anim-ping" style={{ animationDelay: '0.8s' }} />
            <circle cx="96" cy="122" r="4" fill="#F4B942" />
          </g>

          {/* liaison de données vers l'interface */}
          <path d="M150 130 C 200 200, 300 230, 392 270" fill="none" stroke="#12B886" strokeWidth="1.6" className="anim-dash" />
          {/* rayon solaire vers l'animal */}
          <path d="M352 58 C 300 70, 250 80, 222 98" fill="none" stroke="#F4B942" strokeWidth="1.2" strokeOpacity="0.7" className="anim-dash" />

          {/* courbe physiologique */}
          <path
            d="M8 285 H120 l8 -12 l8 22 l8 -30 l8 26 l6 -6 H260 l8 -12 l8 22 l8 -30 l8 26 l6 -6 H412"
            fill="none"
            stroke="#12B886"
            strokeWidth="1.8"
            strokeLinejoin="round"
            className="anim-pulse-line"
          />
        </svg>

        {/* indicateurs flottants (HTML pour une lecture nette) */}
        <div className="ltr-island absolute inset-0 text-white">
          <Chip className="left-[4%] top-[6%]" icon={<Thermometer className="h-4 w-4 text-vital" />} label={v.bodyTemp} value="38.6 °C" />
          <Chip className="left-[4%] top-[58%]" icon={<HeartPulse className="h-4 w-4 text-vital" />} label={v.heartRate} value="72 BPM" delay="1.5s" />
          <Chip className="right-[24%] top-[5%]" icon={<Thermometer className="h-4 w-4 text-solar" />} label={v.ambient} value="31 °C" delay="0.7s" />
          <Chip className="right-[3%] top-[30%]" icon={<Sun className="h-4 w-4 text-solar" />} label={v.solar} value={v.solarValue} delay="2.2s" />
          <div className="absolute bottom-[4%] right-[3%] flex items-center gap-2 rounded-xl border border-vital/40 bg-navy/85 px-3 py-2 text-xs backdrop-blur">
            <Wifi className="h-4 w-4 text-vital" aria-hidden="true" />
            <span className="font-semibold">{v.link}</span>
            <Activity className="h-4 w-4 text-vital" aria-hidden="true" />
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs text-white/55">
        {v.simulated} · {t.common.illustrative}
      </figcaption>
    </figure>
  );
}

function Chip({ className, icon, label, value, delay = '0s' }: { className: string; icon: ReactNode; label: string; value: string; delay?: string }) {
  return (
    <div className={`anim-float absolute rounded-xl border border-white/15 bg-navy/80 px-3 py-2 shadow-lg backdrop-blur ${className}`} style={{ animationDelay: delay }}>
      <div className="flex items-center gap-1.5 text-[0.65rem] font-medium uppercase tracking-wide text-white/65">
        <span aria-hidden="true">{icon}</span>
        {label}
      </div>
      <div className="num mt-0.5 text-sm font-bold sm:text-base">{value}</div>
    </div>
  );
}
