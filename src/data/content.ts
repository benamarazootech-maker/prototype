/**
 * Chiffres clés et contenus soumis à validation.
 * Chaque élément porte un statut éditorial (voir CONTENT_REVIEW.md) :
 *  - confirmed      : information confirmée
 *  - toVerify       : à vérifier avant publication (masquable via site.publication.showUnverified)
 *  - inDevelopment  : fonctionnalité en développement
 *  - demo           : donnée fictive de démonstration
 */
import type { ContentStatus } from '../config/site';

export type Lang = 'fr' | 'en' | 'ar';
export type Localized = Record<Lang, string>;

export interface KeyFigure {
  id: 'cows' | 'farms' | 'vets';
  value: number;
  status: ContentStatus;
}

/** Chiffres terrain — sous réserve de validation finale par la fondatrice. */
export const keyFigures: KeyFigure[] = [
  { id: 'cows', value: 41, status: 'toVerify' },
  { id: 'farms', value: 30, status: 'toVerify' },
  { id: 'vets', value: 5, status: 'toVerify' },
];

export type RoadmapState = 'done' | 'current' | 'future';
export interface RoadmapStep {
  key: string;
  state: RoadmapState;
  status: ContentStatus;
}

/** Aucune date n'est affichée tant qu'elle n'est pas confirmée. */
export const roadmap: RoadmapStep[] = [
  { key: 'problem', state: 'done', status: 'confirmed' },
  { key: 'research', state: 'done', status: 'confirmed' },
  { key: 'prototype', state: 'done', status: 'confirmed' },
  { key: 'field', state: 'done', status: 'confirmed' },
  { key: 'analysis', state: 'current', status: 'toVerify' },
  { key: 'gen2', state: 'current', status: 'confirmed' },
  { key: 'validation', state: 'future', status: 'inDevelopment' },
  { key: 'industrial', state: 'future', status: 'inDevelopment' },
  { key: 'commercial', state: 'future', status: 'inDevelopment' },
  { key: 'expansion', state: 'future', status: 'inDevelopment' },
];

export interface TeamMember {
  id: string;
  name: string;
  initials: string;
  /** Chemin d'une photo réelle (public/images/team/...) — null tant qu'elle n'est pas fournie. */
  photo: string | null;
  /** URL LinkedIn réelle — null tant qu'elle n'est pas fournie. */
  linkedin: string | null;
  roleStatus: ContentStatus;
}

export const team: TeamMember[] = [
  { id: 'benamara', name: 'Dr Nasria Benamara', initials: 'NB', photo: null, linkedin: null, roleStatus: 'confirmed' },
  { id: 'ghazli', name: 'Pr Abdelkader Ghazli', initials: 'AG', photo: null, linkedin: null, roleStatus: 'toVerify' },
  { id: 'abid', name: 'Dr Dhiya Eddine Abid', initials: 'DA', photo: null, linkedin: null, roleStatus: 'toVerify' },
];

export type ResearchTheme = 'heat' | 'physiology' | 'precision' | 'welfare';

export interface Reference {
  id: string;
  year: number;
  theme: ResearchTheme;
  citation: string;
  /** Lien public (page éditeur / institution) — null si non vérifié. */
  url: string | null;
  status: ContentStatus;
}

/**
 * Références scientifiques publiques citées sur le site (aucune publication HBT inventée).
 * Statut « toVerify » : relire chaque référence avant publication (CONTENT_REVIEW.md).
 */
export const references: Reference[] = [
  {
    id: 'nrc1971',
    year: 1971,
    theme: 'heat',
    citation: 'National Research Council (1971). A Guide to Environmental Research on Animals. Washington, DC: National Academy of Sciences.',
    url: null,
    status: 'toVerify',
  },
  {
    id: 'west2003',
    year: 2003,
    theme: 'heat',
    citation: 'West, J. W. (2003). Effects of heat-stress on production in dairy cattle. Journal of Dairy Science, 86(6), 2131–2144.',
    url: null,
    status: 'toVerify',
  },
  {
    id: 'zimbelman2009',
    year: 2009,
    theme: 'heat',
    citation:
      'Zimbelman, R. B., Rhoads, R. P., Rhoads, M. L., Duff, G. C., Baumgard, L. H., & Collier, R. J. (2009). A re-evaluation of the impact of temperature humidity index (THI) and black globe humidity index (BGHI) on milk production in high producing dairy cows. Proceedings of the 24th Southwest Nutrition Conference, Tucson, AZ.',
    url: null,
    status: 'toVerify',
  },
  {
    id: 'dikmen2009',
    year: 2009,
    theme: 'physiology',
    citation:
      'Dikmen, S., & Hansen, P. J. (2009). Is the temperature-humidity index the best indicator of heat stress in lactating dairy cows in a subtropical environment? Journal of Dairy Science, 92(1), 109–116.',
    url: null,
    status: 'toVerify',
  },
  {
    id: 'polsky2017',
    year: 2017,
    theme: 'welfare',
    citation:
      'Polsky, L., & von Keyserlingk, M. A. G. (2017). Invited review: Effects of heat stress on dairy cattle welfare. Journal of Dairy Science, 100(11), 8645–8657.',
    url: null,
    status: 'toVerify',
  },
  {
    id: 'msdvet',
    year: 2024,
    theme: 'physiology',
    citation: 'MSD Veterinary Manual — Reference guides: normal rectal temperature ranges and resting heart rates of domestic animals (version professionnelle, consultation en ligne).',
    url: 'https://www.msdvetmanual.com/',
    status: 'toVerify',
  },
];
