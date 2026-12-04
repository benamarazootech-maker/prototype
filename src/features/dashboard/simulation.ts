/**
 * Moteur de données SIMULÉES pour « HBT Live Experience ».
 * ----------------------------------------------------------
 * Toutes les valeurs sont fictives, générées de façon déterministe.
 * Elles sont physiologiquement plausibles mais NE proviennent PAS du prototype HBT
 * et ne constituent pas des seuils cliniques validés.
 */
import { computeTHI, riskLevel, type RiskLevel } from '../../utils/thi';

export type ScenarioId = 'normal' | 'vigilance' | 'high' | 'offline';
export const SCENARIOS: ScenarioId[] = ['normal', 'vigilance', 'high', 'offline'];

interface Climate {
  ambMin: number;
  ambMax: number;
  rhAtMin: number;
  rhAtMax: number;
}

const CLIMATE: Record<ScenarioId, Climate> = {
  normal: { ambMin: 12, ambMax: 21, rhAtMin: 70, rhAtMax: 40 },
  vigilance: { ambMin: 21, ambMax: 33, rhAtMin: 60, rhAtMax: 32 },
  high: { ambMin: 21, ambMax: 42, rhAtMin: 45, rhAtMax: 18 },
  offline: { ambMin: 12, ambMax: 21, rhAtMin: 70, rhAtMax: 40 },
};

export const BATTERY: Record<ScenarioId, number> = { normal: 92, vigilance: 88, high: 84, offline: 41 };

/** Heure simulée « actuelle » du tableau de bord. */
export const NOW_HOUR = 15;
/** Heure de perte de connexion simulée. */
export const OFFLINE_FROM = 12;

export interface Animal {
  id: string;
  /** Sensibilité individuelle fictive à la chaleur. */
  sensitivity: number;
  /** Exposition fictive (zone de pâturage plus ou moins ombragée). */
  exposure: number;
  seed: number;
  /** Animal en perte de connexion dans tous les scénarios (vue troupeau). */
  alwaysOffline?: boolean;
}

export const HERD: Animal[] = [
  { id: 'HBT-001', sensitivity: 1.0, exposure: 0, seed: 11 },
  { id: 'HBT-002', sensitivity: 0.7, exposure: -2, seed: 23 },
  { id: 'HBT-003', sensitivity: 1.35, exposure: 1.5, seed: 37 },
  { id: 'HBT-004', sensitivity: 0.85, exposure: -1, seed: 41 },
  { id: 'HBT-005', sensitivity: 1.2, exposure: 2.5, seed: 53 },
  { id: 'HBT-006', sensitivity: 0.95, exposure: 0, seed: 67, alwaysOffline: true },
  { id: 'HBT-007', sensitivity: 0.6, exposure: -3, seed: 71 },
  { id: 'HBT-008', sensitivity: 1.1, exposure: 0.5, seed: 89 },
];

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const round1 = (n: number) => Math.round(n * 10) / 10;

/** Facteur journalier 0 → 1, minimum vers 4 h, maximum vers 16 h. */
function dayFactor(hour: number) {
  return 0.5 + 0.5 * Math.cos((2 * Math.PI * (hour - 16)) / 24);
}

export interface Point {
  label: string;
  hour: number;
  ambient: number | null;
  humidity: number | null;
  thi: number | null;
  body: number | null;
  hr: number | null;
}

export function climateAt(scenario: ScenarioId, hour: number, dayOffset = 0, exposure = 0) {
  const c = CLIMATE[scenario];
  const f = dayFactor(hour);
  const ambient = c.ambMin + dayOffset + (c.ambMax - c.ambMin) * f + exposure * f;
  const humidity = c.rhAtMin + (c.rhAtMax - c.rhAtMin) * f;
  return { ambient, humidity, thi: computeTHI(ambient, humidity) };
}

function physiology(thiLagged: number, hour: number, animal: Animal, noise: () => number) {
  const load = Math.max(0, thiLagged - 68) * animal.sensitivity;
  const circadian = 0.18 * Math.sin((2 * Math.PI * (hour - 12)) / 24);
  const body = Math.min(41.2, 38.45 + circadian + 0.075 * load + (noise() - 0.5) * 0.12);
  const hr = Math.min(112, 66 + 1.25 * load + (noise() - 0.5) * 6);
  return { body: round1(body), hr: Math.round(hr) };
}

function point(scenario: ScenarioId, animal: Animal, hour: number, label: string, dayOffset: number, noise: () => number, offline: boolean): Point {
  const now = climateAt(scenario, hour, dayOffset, animal.exposure);
  const lag = climateAt(scenario, (hour + 22) % 24, dayOffset, animal.exposure);
  if (offline) {
    return { label, hour, ambient: null, humidity: null, thi: null, body: null, hr: null };
  }
  const p = physiology(lag.thi, hour, animal, noise);
  return {
    label,
    hour,
    ambient: round1(now.ambient),
    humidity: Math.round(now.humidity),
    thi: round1(now.thi),
    body: p.body,
    hr: p.hr,
  };
}

const hh = (h: number) => `${String(Math.floor(h)).padStart(2, '0')}:${h % 1 ? '30' : '00'}`;

function isOffline(scenario: ScenarioId, animal: Animal) {
  return scenario === 'offline' || !!animal.alwaysOffline;
}

/** Série 24 h (0 h → NOW_HOUR) au pas horaire. */
export function series24h(scenario: ScenarioId, animal: Animal): Point[] {
  const noise = rng(animal.seed * 7 + scenario.length);
  const pts: Point[] = [];
  for (let h = 0; h <= 23; h++) {
    const future = h > NOW_HOUR;
    const off = isOffline(scenario, animal) && h >= OFFLINE_FROM;
    const p = point(scenario, animal, h, hh(h), 0, noise, off || future);
    pts.push(p);
  }
  return pts;
}

/** Série 7 jours au pas de 3 h. */
export function series7d(scenario: ScenarioId, animal: Animal, dayLabel: (d: number) => string): Point[] {
  const noise = rng(animal.seed * 13 + scenario.length * 3);
  const dayShift = [-2.5, -1, 0.5, -0.5, 1.2, 0.2, 0];
  const pts: Point[] = [];
  for (let d = 0; d < 7; d++) {
    for (let h = 0; h < 24; h += 3) {
      const last = d === 6;
      const future = last && h > NOW_HOUR;
      const off = last && isOffline(scenario, animal) && h >= OFFLINE_FROM;
      pts.push(point(scenario, animal, h, `${dayLabel(d + 1)} ${hh(h)}`, dayShift[d], noise, future || off));
    }
  }
  return pts;
}

export interface Snapshot {
  current: Point;
  lastSeen: string | null;
  online: boolean;
  battery: number;
  risk: RiskLevel;
  firstVigilanceHour: number | null;
  firstHighBodyHour: number | null;
}

export function snapshot(scenario: ScenarioId, animal: Animal): Snapshot {
  const s = series24h(scenario, animal);
  const online = !isOffline(scenario, animal);
  const known = s.filter((p) => p.body !== null);
  const current = online ? s[NOW_HOUR] : known[known.length - 1];
  const firstV = known.find((p) => (p.thi ?? 0) >= 68);
  const firstB = known.find((p) => (p.body ?? 0) >= 39.3);
  return {
    current,
    online,
    lastSeen: online ? null : current.label,
    battery: animal.alwaysOffline && scenario !== 'offline' ? 37 : BATTERY[scenario],
    risk: online ? riskLevel(current.thi, current.body) : 'unknown',
    firstVigilanceHour: firstV ? firstV.hour : null,
    firstHighBodyHour: firstB ? firstB.hour : null,
  };
}

/** Journée estivale simulée (« Une journée avec HBT ») — pas de 30 min. */
export function summerDay(): Point[] {
  const animal = HERD[0];
  const noise = rng(2024);
  const pts: Point[] = [];
  for (let i = 0; i < 48; i++) {
    const h = i / 2;
    const now = climateAt('high', h, -1.5, 0);
    const lag = climateAt('high', (h + 22) % 24, -1.5, 0);
    const p = physiology(lag.thi, h, animal, noise);
    pts.push({
      label: hh(h),
      hour: h,
      ambient: round1(now.ambient),
      humidity: Math.round(now.humidity),
      thi: round1(now.thi),
      body: p.body,
      hr: p.hr,
    });
  }
  return pts;
}

export { hh as formatHour };
