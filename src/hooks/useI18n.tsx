import { createContext, useContext, useMemo, type ReactNode } from 'react';
import fr, { type Dict } from '../locales/fr';
import en from '../locales/en';
import ar from '../locales/ar';
import type { Lang, Localized } from '../data/content';

export type { Lang };
export const LANGS: Lang[] = ['fr', 'en', 'ar'];
export const DICTS: Record<Lang, Dict> = { fr, en, ar };
export const LANG_LABELS: Record<Lang, string> = { fr: 'Français', en: 'English', ar: 'العربية' };
export const LANG_SHORT: Record<Lang, string> = { fr: 'FR', en: 'EN', ar: 'ع' };
const NUMBER_LOCALE: Record<Lang, string> = { fr: 'fr-FR', en: 'en-GB', ar: 'ar-DZ-u-nu-latn' };
const STORAGE_KEY = 'hbt-lang';

export function isLang(value: unknown): value is Lang {
  return value === 'fr' || value === 'en' || value === 'ar';
}

export function getStoredLang(): Lang | null {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return isLang(v) ? v : null;
  } catch {
    return null;
  }
}

export function storeLang(lang: Lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* stockage indisponible (navigation privée) : sans conséquence */
  }
}

/** Remplace les variables {nom} dans une chaîne traduite. */
export function fmt(template: string, vars: Record<string, string | number> = {}) {
  return template.replace(/\{(\w+)\}/g, (_, k: string) => (k in vars ? String(vars[k]) : `{${k}}`));
}

interface I18nValue {
  lang: Lang;
  t: Dict;
  dir: 'ltr' | 'rtl';
  /** Construit un chemin préfixé par la langue active. */
  path: (p?: string) => string;
  num: (n: number, opts?: Intl.NumberFormatOptions) => string;
  loc: (l: Localized) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const value = useMemo<I18nValue>(() => {
    const nf = (n: number, opts?: Intl.NumberFormatOptions) =>
      new Intl.NumberFormat(NUMBER_LOCALE[lang], opts).format(n);
    return {
      lang,
      t: DICTS[lang],
      dir: lang === 'ar' ? 'rtl' : 'ltr',
      path: (p = '') => `/${lang}${p && !p.startsWith('/') ? '/' : ''}${p}`.replace(/\/$/, '') || `/${lang}`,
      num: nf,
      loc: (l) => l[lang],
    };
  }, [lang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside I18nProvider');
  return ctx;
}
