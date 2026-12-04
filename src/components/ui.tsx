import { useEffect, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AlertTriangle, FlaskConical, ShieldCheck, Sparkles, type LucideIcon } from 'lucide-react';
import { site, type ContentStatus } from '../config/site';
import { LANGS, useI18n } from '../hooks/useI18n';

/* ---------- Boutons ---------- */
type Variant = 'primary' | 'secondary' | 'solar' | 'ghost' | 'onDark';
const VARIANTS: Record<Variant, string> = {
  primary: 'bg-vital text-navy hover:bg-[#0fd197] shadow-sm',
  secondary: 'bg-navy text-white hover:bg-navy-700',
  solar: 'bg-solar text-navy hover:bg-[#f7c862]',
  ghost: 'border border-navy/15 text-navy hover:border-navy/40 hover:bg-mist',
  onDark: 'border border-white/25 text-white hover:bg-white/10',
};

export function ButtonLink({
  to,
  children,
  variant = 'primary',
  icon: Icon,
  className = '',
}: {
  to: string;
  children: ReactNode;
  variant?: Variant;
  icon?: LucideIcon;
  className?: string;
}) {
  return (
    <Link
      to={to}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${VARIANTS[variant]} ${className}`}
    >
      {children}
      {Icon && <Icon className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />}
    </Link>
  );
}

/* ---------- Sections ---------- */
type Tone = 'light' | 'mist' | 'dark';
export function Section({
  id,
  eyebrow,
  title,
  intro,
  tone = 'light',
  children,
  className = '',
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  intro?: string;
  tone?: Tone;
  children?: ReactNode;
  className?: string;
}) {
  const bg = tone === 'dark' ? 'bg-navy text-white bg-grid' : tone === 'mist' ? 'bg-mist' : 'bg-white';
  return (
    <section id={id} className={`${bg} py-16 sm:py-20 ${className}`} aria-labelledby={id && title ? `${id}-title` : undefined}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {(eyebrow || title || intro) && (
          <header className="mb-10 max-w-3xl">
            {eyebrow && (
              <p className={`mb-3 text-xs font-bold uppercase tracking-[0.18em] ${tone === 'dark' ? 'text-vital' : 'text-vital-700'}`}>{eyebrow}</p>
            )}
            {title && (
              <h2 id={id ? `${id}-title` : undefined} className="text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
                {title}
              </h2>
            )}
            {intro && <p className={`mt-4 text-base leading-relaxed sm:text-lg ${tone === 'dark' ? 'text-white/75' : 'text-muted'}`}>{intro}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

export function PageHeader({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children?: ReactNode }) {
  return (
    <div className="relative overflow-hidden bg-navy bg-grid text-white">
      <div className="pointer-events-none absolute -top-24 end-[-10%] h-72 w-72 rounded-full bg-vital/20 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute -bottom-24 start-[-5%] h-60 w-60 rounded-full bg-solar/10 blur-3xl" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-vital">{eyebrow}</p>
        <h1 className="max-w-4xl text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">{title}</h1>
        {intro && <p className="mt-5 max-w-3xl text-base leading-relaxed text-white/75 sm:text-lg">{intro}</p>}
        {children}
      </div>
    </div>
  );
}

/* ---------- Statuts éditoriaux ---------- */
const STATUS_STYLE: Record<ContentStatus, { cls: string; icon: LucideIcon }> = {
  confirmed: { cls: 'bg-vital-50 text-vital-700 ring-vital/30', icon: ShieldCheck },
  toVerify: { cls: 'bg-solar-50 text-solar-800 ring-solar/40', icon: AlertTriangle },
  inDevelopment: { cls: 'bg-sky-50 text-sky-800 ring-sky-300', icon: FlaskConical },
  demo: { cls: 'bg-slate-100 text-slate-700 ring-slate-300', icon: Sparkles },
};

export function StatusBadge({ status, force = false }: { status: ContentStatus; force?: boolean }) {
  const { t } = useI18n();
  if (!force && !site.publication.showReviewBadges && status !== 'demo') return null;
  const s = STATUS_STYLE[status];
  const Icon = s.icon;
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[0.7rem] font-semibold ring-1 ${s.cls}`}>
      <Icon className="h-3 w-3" aria-hidden="true" />
      {t.status[status]}
    </span>
  );
}

/** Masque automatiquement un contenu « à vérifier » si la publication l'exige. */
export function Gate({ status, children }: { status: ContentStatus; children: ReactNode }) {
  if (status === 'toVerify' && !site.publication.showUnverified) return null;
  return <>{children}</>;
}

export function Disclaimer({ children, tone = 'solar' }: { children: ReactNode; tone?: 'solar' | 'navy' }) {
  const cls = tone === 'solar' ? 'border-solar/50 bg-solar-50 text-[#5b3d00]' : 'border-white/20 bg-white/5 text-white/85';
  return (
    <p role="note" className={`flex items-start gap-2 rounded-xl border px-4 py-3 text-sm leading-relaxed ${cls}`}>
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{children}</span>
    </p>
  );
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(11,37,60,0.04)] ${className}`}>{children}</div>;
}

/* ---------- SEO ---------- */
function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(id: string, rel: string, href: string, hreflang?: string) {
  let el = document.getElementById(id) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.id = id;
    document.head.appendChild(el);
  }
  el.rel = rel;
  el.href = href;
  if (hreflang) el.hreflang = hreflang;
}

/** Métadonnées par page : titre, description, Open Graph, canonical et hreflang. */
export function usePageMeta(title?: string, description?: string) {
  const { t, lang } = useI18n();
  const { pathname } = useLocation();
  useEffect(() => {
    const fullTitle = title ? `${title} | HeliobiotracK (HBT)` : t.meta.defaultTitle;
    const desc = description ?? t.meta.defaultDescription;
    document.title = fullTitle;
    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:locale', lang === 'fr' ? 'fr_FR' : lang === 'en' ? 'en_GB' : 'ar_DZ');
    const rest = pathname.replace(/^\/(fr|en|ar)/, '');
    setLink('canonical', 'canonical', `${site.url}${pathname}`);
    LANGS.forEach((l) => setLink(`alt-${l}`, 'alternate', `${site.url}/${l}${rest}`, l));
    setLink('alt-x-default', 'alternate', `${site.url}/fr${rest}`, 'x-default');
  }, [title, description, t, lang, pathname]);
}
