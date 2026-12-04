import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import Logo from '../components/Logo';
import HbtGuide from '../features/guide/HbtGuide';
import { LANGS, LANG_LABELS, LANG_SHORT, useI18n, type Lang } from '../hooks/useI18n';
import { NAV, isGroup } from './navigation';

function useLangHref() {
  const { pathname, search, hash } = useLocation();
  return (l: Lang) => pathname.replace(/^\/(fr|en|ar)(?=\/|$)/, `/${l}`) + search + hash;
}

function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { lang, t } = useI18n();
  const href = useLangHref();
  return (
    <nav aria-label={t.nav.language} className="flex items-center gap-1">
      {!compact && <Globe className="h-4 w-4 text-muted" aria-hidden="true" />}
      {LANGS.map((l) => (
        <Link
          key={l}
          to={href(l)}
          lang={l}
          hrefLang={l}
          aria-current={l === lang ? 'true' : undefined}
          aria-label={LANG_LABELS[l]}
          className={`min-w-9 rounded-full px-2.5 py-1.5 text-center text-xs font-bold transition-colors ${
            l === lang ? 'bg-navy text-white' : 'text-navy hover:bg-mist'
          }`}
        >
          {LANG_SHORT[l]}
        </Link>
      ))}
    </nav>
  );
}

function Header() {
  const { t, path } = useI18n();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const { pathname } = useLocation();
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(null);
        setMobile(false);
      }
    };
    document.addEventListener('mousedown', onDoc);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive ? 'bg-vital-50 text-vital-700' : 'text-navy hover:bg-mist'}`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link to={path()} aria-label={`HeliobiotracK — ${t.nav.home}`} className="shrink-0">
          <Logo />
        </Link>

        <div ref={navRef} className="hidden items-center gap-1 xl:flex">
          <nav aria-label={t.nav.mainNav}>
            <ul className="flex items-center gap-1">
              {NAV.map((n) =>
                isGroup(n) ? (
                  <li key={n.key} className="relative">
                    <button
                      type="button"
                      aria-expanded={open === n.key}
                      aria-controls={`menu-${n.key}`}
                      onClick={() => setOpen(open === n.key ? null : n.key)}
                      className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-semibold text-navy hover:bg-mist"
                    >
                      {t.nav[n.key]}
                      <ChevronDown className={`h-4 w-4 transition-transform ${open === n.key ? 'rotate-180' : ''}`} aria-hidden="true" />
                    </button>
                    {open === n.key && (
                      <ul id={`menu-${n.key}`} className="absolute start-0 top-full mt-2 w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                        {n.items.map((it) => (
                          <li key={it.key}>
                            <NavLink to={path(it.to)} className={linkCls}>
                              {t.nav[it.key]}
                            </NavLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ) : (
                  <li key={n.key}>
                    <NavLink to={path(n.to)} className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-semibold ${isActive ? 'text-vital-700' : 'text-navy hover:bg-mist'}`}>
                      {t.nav[n.key]}
                    </NavLink>
                  </li>
                ),
              )}
            </ul>
          </nav>
        </div>

        <div className="hidden items-center gap-3 xl:flex">
          <LanguageSwitcher />
          <Link to={path('/demo')} className="rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white hover:bg-navy-700">
            {t.home.ctaDemo}
          </Link>
        </div>

        <div className="flex items-center gap-2 xl:hidden">
          <LanguageSwitcher compact />
          <button
            type="button"
            onClick={() => setMobile((m) => !m)}
            aria-expanded={mobile}
            aria-controls="mobile-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-navy hover:bg-mist"
          >
            {mobile ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            <span className="sr-only">{mobile ? t.nav.close : t.nav.menu}</span>
          </button>
        </div>
      </div>

      {mobile && (
        <nav id="mobile-menu" aria-label={t.nav.mainNav} className="max-h-[calc(100vh-4rem)] overflow-y-auto border-t border-slate-200 bg-white px-4 pb-6 xl:hidden">
          {NAV.map((n) =>
            isGroup(n) ? (
              <div key={n.key} className="pt-4">
                <p className="px-3 pb-1 text-xs font-bold uppercase tracking-widest text-muted">{t.nav[n.key]}</p>
                {n.items.map((it) => (
                  <NavLink key={it.key} to={path(it.to)} className={linkCls}>
                    {t.nav[it.key]}
                  </NavLink>
                ))}
              </div>
            ) : (
              <NavLink key={n.key} to={path(n.to)} className={(s) => `${linkCls(s)} mt-3 font-semibold`}>
                {t.nav[n.key]}
              </NavLink>
            ),
          )}
          <Link to={path('/demo')} className="mt-5 block rounded-full bg-navy px-4 py-3 text-center text-sm font-semibold text-white">
            {t.home.ctaDemo}
          </Link>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  const { t, path } = useI18n();
  const col = (title: string, links: [string, string][]) => (
    <div>
      <h2 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-vital">{title}</h2>
      <ul className="space-y-2.5">
        {links.map(([label, to]) => (
          <li key={to}>
            <Link to={path(to)} className="text-sm text-white/75 hover:text-white">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <footer className="bg-navy text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-5 lg:px-8">
        <div className="lg:col-span-2">
          <Logo variant="dark" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/70">{t.footer.tagline}</p>
          <p className="mt-6 text-xs font-bold tracking-[0.2em] text-solar" dir="ltr">
            CONNECT · UNDERSTAND · ANTICIPATE · PROTECT
          </p>
        </div>
        {col(t.footer.explore, [
          [t.nav.solution, '/solution'],
          [t.nav.live, '/demo'],
          [t.nav.validation, '/validation'],
          [t.nav.benchmark, '/benchmark'],
          [t.nav.research, '/research'],
        ])}
        {col(t.footer.partners, [
          [t.nav.profiles, '/profiles'],
          [t.nav.simulator, '/simulator'],
          [t.nav.business, '/business'],
          [t.nav.investors, '/investors'],
          [t.nav.contact, '/contact'],
        ])}
        {col(t.footer.info, [
          [t.nav.about, '/about'],
          [t.nav.team, '/team'],
          [t.nav.faq, '/faq'],
          [t.nav.privacy, '/privacy'],
          [t.nav.legal, '/legal'],
        ])}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            © {new Date().getFullYear()} HeliobiotracK (HBT). {t.footer.rights} · {t.footer.origin}
          </p>
          <p>{t.footer.noTracking}</p>
        </div>
      </div>
    </footer>
  );
}

export default function MainLayout({ children }: { children: ReactNode }) {
  const { t } = useI18n();
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-solar focus:px-4 focus:py-2 focus:font-semibold focus:text-navy">
        {t.nav.skip}
      </a>
      <Header />
      <main id="main" className="flex-1" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <HbtGuide />
    </div>
  );
}
