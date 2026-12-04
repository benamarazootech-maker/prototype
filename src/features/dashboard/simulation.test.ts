import { describe, expect, it } from 'vitest';
import { HERD, series24h, snapshot, summerDay } from './simulation';

describe('demo simulation', () => {
  const a = HERD[0];
  it('normal scenario stays below the THI 68 vigilance threshold', () => {
    const s = snapshot('normal', a);
    expect(s.risk).toBe('low');
    expect(s.firstVigilanceHour).toBeNull();
  });
  it('vigilance and high scenarios escalate', () => {
    expect(snapshot('vigilance', a).risk).toBe('moderate');
    expect(snapshot('high', a).risk).toBe('high');
  });
  it('offline scenario reports last known value and unknown risk', () => {
    const s = snapshot('offline', a);
    expect(s.online).toBe(false);
    expect(s.risk).toBe('unknown');
    expect(s.lastSeen).not.toBeNull();
    expect(series24h('offline', a)[14].body).toBeNull();
  });
  it('values stay physiologically plausible', () => {
    for (const p of summerDay()) {
      expect(p.body!).toBeGreaterThan(37.5);
      expect(p.body!).toBeLessThan(41.3);
      expect(p.hr!).toBeGreaterThan(50);
      expect(p.hr!).toBeLessThanOrEqual(112);
    }
  });
});
