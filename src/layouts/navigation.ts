import type { Dict } from '../locales/fr';

type NavKey = keyof Dict['nav'];

export interface NavItem {
  key: NavKey;
  to: string;
}
export interface NavGroup {
  key: NavKey;
  items: NavItem[];
}

/** Menu principal — modifiez l'ordre ou les regroupements ici. */
export const NAV: (NavGroup | NavItem)[] = [
  {
    key: 'project',
    items: [
      { key: 'about', to: '/about' },
      { key: 'climate', to: '/climate' },
      { key: 'team', to: '/team' },
      { key: 'roadmap', to: '/roadmap' },
    ],
  },
  {
    key: 'solutionGroup',
    items: [
      { key: 'solution', to: '/solution' },
      { key: 'validation', to: '/validation' },
      { key: 'benchmark', to: '/benchmark' },
      { key: 'research', to: '/research' },
    ],
  },
  {
    key: 'demoGroup',
    items: [
      { key: 'live', to: '/demo' },
      { key: 'simulator', to: '/simulator' },
    ],
  },
  {
    key: 'partnersGroup',
    items: [
      { key: 'profiles', to: '/profiles' },
      { key: 'business', to: '/business' },
      { key: 'investors', to: '/investors' },
    ],
  },
  { key: 'faq', to: '/faq' },
  { key: 'contact', to: '/contact' },
];

export const isGroup = (n: NavGroup | NavItem): n is NavGroup => 'items' in n;
