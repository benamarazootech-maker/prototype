/**
 * Simulateur économique indicatif — logique pure, testée dans economics.test.ts.
 * Aucune efficacité HBT n'est supposée : tous les paramètres sont saisis par l'utilisateur.
 */
export interface EcoInput {
  cows: string;
  litersPerCow: string;
  price: string;
  heatDays: string;
  dropPct: string;
  avoidablePct: string;
}

export type EcoField = keyof EcoInput;
export type EcoError = 'required' | 'notNumber' | 'negative' | 'integer' | 'max365' | 'max100' | 'tooLarge';

export interface EcoResult {
  annualLiters: number;
  annualValue: number;
  heatLossLiters: number;
  heatLossValue: number;
  avoidedLiters: number;
  avoidedValue: number;
}

const LIMITS: Record<EcoField, { integer?: boolean; max?: number; maxError?: EcoError }> = {
  cows: { integer: true, max: 1_000_000, maxError: 'tooLarge' },
  litersPerCow: { max: 200, maxError: 'tooLarge' },
  price: { max: 1_000_000, maxError: 'tooLarge' },
  heatDays: { integer: true, max: 365, maxError: 'max365' },
  dropPct: { max: 100, maxError: 'max100' },
  avoidablePct: { max: 100, maxError: 'max100' },
};

export function parseNumber(raw: string): number {
  const cleaned = raw.trim().replace(/\s/g, '').replace(',', '.');
  if (cleaned === '') return NaN;
  // Refuse les saisies partiellement numériques comme « 12abc »
  if (!/^-?\d*\.?\d+$/.test(cleaned) && !/^-?\d+\.?$/.test(cleaned)) return NaN;
  return Number(cleaned);
}

export function validateEco(input: EcoInput): Partial<Record<EcoField, EcoError>> {
  const errors: Partial<Record<EcoField, EcoError>> = {};
  (Object.keys(LIMITS) as EcoField[]).forEach((field) => {
    const raw = input[field];
    const rule = LIMITS[field];
    if (raw.trim() === '') {
      errors[field] = 'required';
      return;
    }
    const n = parseNumber(raw);
    if (!Number.isFinite(n)) errors[field] = 'notNumber';
    else if (n < 0) errors[field] = 'negative';
    else if (rule.integer && !Number.isInteger(n)) errors[field] = 'integer';
    else if (rule.max !== undefined && n > rule.max) errors[field] = rule.maxError;
  });
  return errors;
}

export function computeEco(input: EcoInput): EcoResult | null {
  if (Object.keys(validateEco(input)).length > 0) return null;
  const cows = parseNumber(input.cows);
  const liters = parseNumber(input.litersPerCow);
  const price = parseNumber(input.price);
  const heatDays = parseNumber(input.heatDays);
  const drop = parseNumber(input.dropPct) / 100;
  const avoidable = parseNumber(input.avoidablePct) / 100;

  const annualLiters = cows * liters * 365;
  const heatLossLiters = cows * liters * heatDays * drop;
  const avoidedLiters = heatLossLiters * avoidable;
  return {
    annualLiters,
    annualValue: annualLiters * price,
    heatLossLiters,
    heatLossValue: heatLossLiters * price,
    avoidedLiters,
    avoidedValue: avoidedLiters * price,
  };
}
