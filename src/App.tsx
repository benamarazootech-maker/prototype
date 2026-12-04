import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { I18nProvider, getStoredLang, isLang, storeLang } from './hooks/useI18n';
import { site } from './config/site';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';

const About = lazy(() => import('./pages/About'));
const Climate = lazy(() => import('./pages/Climate'));
const Solution = lazy(() => import('./pages/Solution'));
const Demo = lazy(() => import('./pages/Demo'));
const Validation = lazy(() => import('./pages/Validation'));
const Benchmark = lazy(() => import('./pages/Benchmark'));
const Profiles = lazy(() => import('./pages/Profiles'));
const Simulator = lazy(() => import('./pages/Simulator'));
const Business = lazy(() => import('./pages/Business'));
const Team = lazy(() => import('./pages/Team'));
const Research = lazy(() => import('./pages/Research'));
const Roadmap = lazy(() => import('./pages/Roadmap'));
const Investors = lazy(() => import('./pages/Investors'));
const Faq = lazy(() => import('./pages/Faq'));
const Contact = lazy(() => import('./pages/Contact'));
const LegalPage = lazy(() => import('./pages/LegalPage'));
const NotFound = lazy(() => import('./pages/NotFound'));

function RootRedirect() {
  const { pathname, search, hash } = useLocation();
  const lang = getStoredLang() ?? site.defaultLang;
  const rest = pathname === '/' ? '' : pathname;
  return <Navigate to={`/${lang}${rest}${search}${hash}`} replace />;
}

function LangShell() {
  const { lang } = useParams();
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!isLang(lang)) return;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    storeLang(lang);
  }, [lang]);

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  if (!isLang(lang)) return <RootRedirect />;
  return (
    <I18nProvider lang={lang}>
      <MainLayout>
        <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </MainLayout>
    </I18nProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RootRedirect />} />
        <Route path="/:lang" element={<LangShell />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="climate" element={<Climate />} />
          <Route path="solution" element={<Solution />} />
          <Route path="demo" element={<Demo />} />
          <Route path="validation" element={<Validation />} />
          <Route path="benchmark" element={<Benchmark />} />
          <Route path="profiles" element={<Profiles />} />
          <Route path="simulator" element={<Simulator />} />
          <Route path="business" element={<Business />} />
          <Route path="team" element={<Team />} />
          <Route path="research" element={<Research />} />
          <Route path="roadmap" element={<Roadmap />} />
          <Route path="investors" element={<Investors />} />
          <Route path="faq" element={<Faq />} />
          <Route path="contact" element={<Contact />} />
          <Route path="privacy" element={<LegalPage kind="privacy" />} />
          <Route path="legal" element={<LegalPage kind="legal" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
