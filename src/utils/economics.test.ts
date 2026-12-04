import { describe, expect, it } from 'vitest';
import { computeEco, parseNumber, validateEco, type EcoInput } from './economics';
import { computeTHI, riskLevel } from './thi';

const base: EcoInput = {
  cows: '20',
  litersPerCow: '15',
  price: '60',
  heatDays: '60',
  dropPct: '10',
  avoidablePct: '20',
};

describe('economics', () => {
  it('computes the documented formulas', () => {
    const r = computeEco(base)!;
    expect(r.annualLiters).toBe(20 * 15 * 365);
    expect(r.annualValue).toBe(20 * 15 * 365 * 60);
    expect(r.heatLossLiters).toBeCloseTo(20 * 15 * 60 * 0.1);
    expect(r.avoidedLiters).toBeCloseTo(20 * 15 * 60 * 0.1 * 0.2);
    expect(r.avoidedValue).toBeCloseTo(r.avoidedLiters * 60);
  });

  it('accepts zero values', () => {
    const r = computeEco({ ...base, cows: '0', avoidablePct: '0' })!;
    expect(r.annualLiters).toBe(0);
    expect(r.avoidedValue).toBe(0);
  });

  it('rejects empty, negative, non numeric and out-of-range values', () => {
    const errors = validateEco({
      cows: '',
      litersPerCow: '-3',
      price: '12abc',
      heatDays: '400',
      dropPct: '150',
      avoidablePct: '2.5.1',
    });
    expect(errors.cows).toBe('required');
    expect(errors.litersPerCow).toBe('negative');
    expect(errors.price).toBe('notNumber');
    expect(errors.heatDays).toBe('max365');
    expect(errors.dropPct).toBe('max100');
    expect(errors.avoidablePct).toBe('notNumber');
    expect(computeEco({ ...base, cows: '-1' })).toBeNull();
  });

  it('rejects non-integer herd size', () => {
    expect(validateEco({ ...base, cows: '10.5' }).cows).toBe('integer');
  });

  it('parses comma decimals', () => {
    expect(parseNumber('12,5')).toBe(12.5);
    expect(parseNumber(' 1 000 ')).toBe(1000);
  });
});

describe('THI', () => {
  it('matches the NRC (1971) formula', () => {
    // T = 25 °C, RH = 45 % → 77 − (0.55 − 0.2475) × 19 = 71.2525
    expect(computeTHI(25, 45)).toBeCloseTo(71.2525, 3);
    expect(computeTHI(41, 20)).toBeCloseTo(84.77, 1);
  });
  it('classifies risk with illustrative thresholds', () => {
    expect(riskLevel(65, 38.6)).toBe('low');
    expect(riskLevel(70, 38.8)).toBe('moderate');
    expect(riskLevel(82, 39.2)).toBe('high');
    expect(riskLevel(null, 38.6)).toBe('unknown');
  });
});
