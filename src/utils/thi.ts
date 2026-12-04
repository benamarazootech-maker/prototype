/**
 * Indice Température-Humidité (THI).
 * Formule NRC (1971) — National Research Council, « A Guide to Environmental
 * Research on Animals », reprise notamment par Dikmen & Hansen (2009, J. Dairy Sci.).
 *
 *   THI = (1.8 × T + 32) − (0.55 − 0.0055 × RH) × (1.8 × T − 26)
 *
 * T  : température de l'air en °C
 * RH : humidité relative en %
 *
 * Usage sur ce site : DÉMONSTRATION uniquement. L'humidité relative est une
 * variable simulée et ne correspond pas à une mesure du prototype HBT.
 */
export function computeTHI(tempC: number, rhPct: number): number {
  if (!Number.isFinite(tempC) || !Number.isFinite(rhPct)) return NaN;
  const rh = Math.min(100, Math.max(0, rhPct));
  return 1.8 * tempC + 32 - (0.55 - 0.0055 * rh) * (1.8 * tempC - 26);
}

/**
 * Seuil de 68 : seuil d'apparition du stress thermique chez la vache laitière
 * à haut rendement proposé par Zimbelman et al. (2009). Les autres seuils
 * ci-dessous sont ILLUSTRATIFS et ne sont pas des seuils cliniques validés pour HBT.
 */
export const THI_VIGILANCE = 68;
export const THI_HIGH_ILLUSTRATIVE = 79;

export type RiskLevel = 'low' | 'moderate' | 'high' | 'unknown';

export function riskLevel(thi: number | null, bodyTemp: number | null): RiskLevel {
  if (thi === null || bodyTemp === null || !Number.isFinite(thi) || !Number.isFinite(bodyTemp)) {
    return 'unknown';
  }
  if (thi >= THI_HIGH_ILLUSTRATIVE || bodyTemp >= 39.8) return 'high';
  if (thi >= THI_VIGILANCE || bodyTemp >= 39.3) return 'moderate';
  return 'low';
}
