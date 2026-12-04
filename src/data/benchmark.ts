/**
 * HBT Global Benchmark — données comparatives.
 * =============================================
 * RÈGLE : aucune donnée n'est inventée. Tant qu'une information n'a pas été
 * vérifiée sur une source publique officielle (fiche produit, publication),
 * elle reste au statut « unverified ». L'absence d'information n'est JAMAIS
 * interprétée comme l'absence de la fonctionnalité.
 *
 * Pour compléter une cellule : renseigner status, note, sourceUrl, checkedOn
 * (AAAA-MM-JJ) et certainty, puis documenter la source dans BENCHMARK_SOURCES.md.
 */
import type { Localized } from './content';

export type CellStatus =
  | 'available'
  | 'partial'
  | 'inDevelopment'
  | 'notAvailable'
  | 'notDisclosed'
  | 'unverified'
  | 'notApplicable';

export type Certainty = 'high' | 'medium' | 'low' | 'none';

export interface Cell {
  status: CellStatus;
  note?: Localized;
  sourceUrl?: string;
  checkedOn?: string;
  certainty: Certainty;
}

export type CriterionId =
  | 'deviceType'
  | 'bodyTemp'
  | 'heartRate'
  | 'ambientTemp'
  | 'physio'
  | 'behaviour'
  | 'heatStress'
  | 'solar'
  | 'autonomy'
  | 'extensive'
  | 'semiArid'
  | 'infrastructure'
  | 'alerts'
  | 'connectivity'
  | 'algeria'
  | 'localSupport'
  | 'price'
  | 'subscription'
  | 'maturity';

export type CriterionGroup = 'sensing' | 'climate' | 'deployment' | 'market';

export const CRITERIA: { id: CriterionId; group: CriterionGroup }[] = [
  { id: 'deviceType', group: 'sensing' },
  { id: 'bodyTemp', group: 'sensing' },
  { id: 'heartRate', group: 'sensing' },
  { id: 'ambientTemp', group: 'sensing' },
  { id: 'physio', group: 'sensing' },
  { id: 'behaviour', group: 'sensing' },
  { id: 'heatStress', group: 'climate' },
  { id: 'solar', group: 'climate' },
  { id: 'autonomy', group: 'climate' },
  { id: 'extensive', group: 'climate' },
  { id: 'semiArid', group: 'climate' },
  { id: 'infrastructure', group: 'deployment' },
  { id: 'alerts', group: 'deployment' },
  { id: 'connectivity', group: 'deployment' },
  { id: 'algeria', group: 'market' },
  { id: 'localSupport', group: 'market' },
  { id: 'price', group: 'market' },
  { id: 'subscription', group: 'market' },
  { id: 'maturity', group: 'market' },
];

export interface Product {
  id: string;
  maker: string;
  product: string;
  officialUrl: string | null;
  isHbt?: boolean;
  cells: Partial<Record<CriterionId, Cell>>;
}

const U: Cell = { status: 'unverified', certainty: 'none' };

/** Remplit toutes les cellules non renseignées par « Information non vérifiée ». */
function withDefaults(cells: Partial<Record<CriterionId, Cell>>): Partial<Record<CriterionId, Cell>> {
  const out: Partial<Record<CriterionId, Cell>> = {};
  CRITERIA.forEach((c) => {
    out[c.id] = cells[c.id] ?? U;
  });
  return out;
}

const hbtNote = (fr: string, en: string, ar: string): Localized => ({ fr, en, ar });
const TO_CONFIRM = hbtNote(
  'Déclaration HBT à confirmer par la fondatrice avant publication.',
  'HBT statement to be confirmed by the founder before publication.',
  'تصريح خاص بـ HBT يجب أن تؤكده المؤسِّسة قبل النشر.',
);

export const PRODUCTS: Product[] = [
  {
    id: 'hbt',
    maker: 'HeliobiotracK',
    product: 'HBT',
    officialUrl: null,
    isHbt: true,
    cells: withDefaults({
      deviceType: {
        status: 'notDisclosed',
        certainty: 'high',
        note: hbtNote(
          'Dispositif porté par l’animal — forme et architecture non communiquées publiquement (propriété intellectuelle).',
          'Animal-worn device — form factor and architecture not publicly disclosed (intellectual property).',
          'جهاز يُثبَّت على الحيوان — الشكل والبنية غير معلنين (ملكية فكرية).',
        ),
      },
      bodyTemp: { status: 'partial', certainty: 'medium', note: hbtNote('Mesurée par le prototype testé sur le terrain. ' + TO_CONFIRM.fr, 'Measured by the field-tested prototype. ' + TO_CONFIRM.en, 'يقيسها النموذج الأولي المختبَر ميدانياً. ' + TO_CONFIRM.ar) },
      heartRate: { status: 'partial', certainty: 'medium', note: hbtNote('Mesurée par le prototype. ' + TO_CONFIRM.fr, 'Measured by the prototype. ' + TO_CONFIRM.en, 'يقيسها النموذج الأولي. ' + TO_CONFIRM.ar) },
      ambientTemp: { status: 'partial', certainty: 'medium', note: TO_CONFIRM },
      physio: { status: 'partial', certainty: 'medium', note: TO_CONFIRM },
      behaviour: { status: 'notDisclosed', certainty: 'medium' },
      heatStress: { status: 'inDevelopment', certainty: 'medium', note: TO_CONFIRM },
      solar: { status: 'inDevelopment', certainty: 'medium', note: TO_CONFIRM },
      autonomy: { status: 'notDisclosed', certainty: 'medium' },
      extensive: { status: 'inDevelopment', certainty: 'medium', note: hbtNote('Objectif de conception : compatibilité avec le pâturage extensif.', 'Design goal: compatibility with extensive grazing.', 'هدف التصميم: التوافق مع الرعي الواسع.') },
      semiArid: { status: 'partial', certainty: 'medium', note: hbtNote('Essais terrain en Algérie. ' + TO_CONFIRM.fr, 'Field trials in Algeria. ' + TO_CONFIRM.en, 'تجارب ميدانية في الجزائر. ' + TO_CONFIRM.ar) },
      infrastructure: { status: 'notDisclosed', certainty: 'medium' },
      alerts: { status: 'inDevelopment', certainty: 'medium' },
      connectivity: { status: 'notDisclosed', certainty: 'medium' },
      algeria: { status: 'inDevelopment', certainty: 'high', note: hbtNote('Non commercialisé à ce jour.', 'Not commercially available yet.', 'غير مُسوَّق حالياً.') },
      localSupport: { status: 'inDevelopment', certainty: 'medium' },
      price: { status: 'notDisclosed', certainty: 'high' },
      subscription: { status: 'notDisclosed', certainty: 'high' },
      maturity: { status: 'inDevelopment', certainty: 'high', note: hbtNote('Prototype fonctionnel testé ; 2ᵉ génération en amélioration.', 'Working prototype tested; 2nd generation being improved.', 'نموذج أولي عامل مُختبَر؛ الجيل الثاني قيد التحسين.') },
    }),
  },
  {
    id: 'smaxtec',
    maker: 'smaXtec',
    product: 'smaXtec',
    officialUrl: 'https://smaxtec.com',
    cells: withDefaults({
      deviceType: { status: 'unverified', certainty: 'low', note: hbtNote('Décrit publiquement comme un bolus réticulo-ruminal — à vérifier sur la fiche produit.', 'Publicly described as a reticulo-ruminal bolus — to be checked on the product sheet.', 'يوصف علناً بأنه كبسولة في الكرش الشبكي — يجب التحقق من بطاقة المنتج.') },
    }),
  },
  {
    id: 'cowmanager',
    maker: 'CowManager',
    product: 'CowManager',
    officialUrl: 'https://www.cowmanager.com',
    cells: withDefaults({
      deviceType: { status: 'unverified', certainty: 'low', note: hbtNote('Décrit publiquement comme un capteur auriculaire — à vérifier.', 'Publicly described as an ear sensor — to be checked.', 'يوصف علناً بأنه مستشعر أذني — يجب التحقق.') },
    }),
  },
  {
    id: 'sensehub',
    maker: 'MSD Animal Health (Allflex)',
    product: 'SenseHub Dairy',
    officialUrl: 'https://www.allflex.global',
    cells: withDefaults({
      deviceType: { status: 'unverified', certainty: 'low', note: hbtNote('Collier ou boucle auriculaire selon la gamme — à vérifier.', 'Collar or ear tag depending on the range — to be checked.', 'طوق أو حلقة أذن حسب الطراز — يجب التحقق.') },
    }),
  },
  {
    id: 'nedap',
    maker: 'Nedap Livestock Management',
    product: 'Nedap CowControl',
    officialUrl: 'https://www.nedap-livestockmanagement.com',
    cells: withDefaults({
      deviceType: { status: 'unverified', certainty: 'low', note: hbtNote('Capteurs de cou ou de patte selon la gamme — à vérifier.', 'Neck or leg sensors depending on the range — to be checked.', 'مستشعرات للرقبة أو القدم حسب الطراز — يجب التحقق.') },
    }),
  },
  {
    id: 'afimilk',
    maker: 'Afimilk',
    product: 'AfiCollar / AfiAct',
    officialUrl: 'https://www.afimilk.com',
    cells: withDefaults({
      deviceType: { status: 'unverified', certainty: 'low', note: hbtNote('Collier ou podomètre selon la gamme — à vérifier.', 'Collar or pedometer depending on the range — to be checked.', 'طوق أو عدّاد خطوات حسب الطراز — يجب التحقق.') },
    }),
  },
  {
    id: 'moocall',
    maker: 'Moocall',
    product: 'Moocall Calving Sensor',
    officialUrl: 'https://moocall.com',
    cells: withDefaults({
      deviceType: { status: 'unverified', certainty: 'low', note: hbtNote('Capteur de queue orienté détection du vêlage — à vérifier.', 'Tail sensor focused on calving detection — to be checked.', 'مستشعر للذيل موجّه لرصد الولادة — يجب التحقق.') },
    }),
  },
];
