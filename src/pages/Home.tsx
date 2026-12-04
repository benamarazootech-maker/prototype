import {
  Activity,
  ArrowRight,
  BarChart3,
  BellRing,
  Box,
  Brain,
  Briefcase,
  CloudSun,
  Droplets,
  GraduationCap,
  Handshake,
  HeartPulse,
  PlayCircle,
  Radio,
  Stethoscope,
  Sun,
  Thermometer,
  Tractor,
  Truck,
  Wifi,
  type LucideIcon,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import KeyFigures from '../components/KeyFigures';
import { ButtonLink, PhotoImg, Section, usePageMeta } from '../components/ui';
import Viewer3D from '../features/viewer3d/Viewer3D';
import { HERD, snapshot } from '../features/dashboard/simulation';
import { team } from '../data/content';
import { useI18n } from '../hooks/useI18n';

const STEP_ICONS: LucideIcon[] = [Thermometer, Radio, Brain, BellRing];
const PROFILE_ICONS: { id: 'farmer' | 'vet' | 'investor' | 'distributor' | 'researcher'; icon: LucideIcon }[] = [
  { id: 'farmer', icon: Tractor },
  { id: 'vet', icon: Stethoscope },
  { id: 'investor', icon: Briefcase },
  { id: 'distributor', icon: Truck },
  { id: 'researcher', icon: GraduationCap },
];
const HOTSPOT_ICONS: Record<string, LucideIcon> = {
  device: Box,
  physio: HeartPulse,
  environment: CloudSun,
  solar: Sun,
  connectivity: Wifi,
  comfort: Activity,
};

function Credit() {
  const { t, path } = useI18n();
  return (
    <Link to={path('/legal#credits')} className="text-[0.7rem] text-muted underline decoration-dotted underline-offset-2 hover:text-navy">
      {t.home2.photoCredit}
    </Link>
  );
}

export default function Home() {
  const { t, path, num } = useI18n();
  const h = t.home;
  const h2 = t.home2;
  usePageMeta();
  const preview = snapshot('vigilance', HERD[0]);
  const d1 = (n: number | null) => (n === null ? '—' : num(n, { minimumFractionDigits: 1, maximumFractionDigits: 1 }));

  return (
    <>
      {/* 1 — HERO 3D */}
      <section className="relative overflow-hidden border-b border-line bg-gradient-to-b from-white to-glacier">
        <div className="pointer-events-none absolute inset-0 bg-grid-light [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-14 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:pb-20 lg:pt-16 2xl:max-w-[88rem]">
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-full border border-vital/30 bg-vital-50 px-3 py-1 text-xs font-semibold text-vital-700">
              <Sun className="h-3.5 w-3.5 text-solar-800" aria-hidden="true" />
              <span dir="ltr">{h2.tagline}</span>
            </p>
            <h1 className="t-display mt-6 text-navy">{h.hook}</h1>
            <p className="mt-5 text-lg font-semibold text-solar-800">{h.slogan}</p>
            <p className="t-lead mt-4 max-w-xl text-muted">{h.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to={path('/solution')} icon={ArrowRight}>
                {h.ctaDiscover}
              </ButtonLink>
              <ButtonLink to={path('/demo')} variant="secondary" icon={PlayCircle}>
                {h2.ctaDemo}
              </ButtonLink>
            </div>
            <a href="#viewer-3d" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-vital-700 underline-offset-4 hover:underline">
              <Box className="h-4 w-4" aria-hidden="true" />
              {h2.ctaExplore3d}
            </a>
            <p className="mt-8 text-xs font-bold tracking-[0.22em] text-navy/50" dir="ltr">
              CONNECT · UNDERSTAND · ANTICIPATE · PROTECT
            </p>
          </div>
          <div className="lg:col-span-6">
            <Viewer3D />
          </div>
        </div>
      </section>

      {/* 2 — CRÉDIBILITÉ */}
      <Section eyebrow={h2.credibilityEyebrow} title={h2.credibilityTitle} tone="light">
        <KeyFigures />
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted">{t.validation.figuresNote}</p>
          <ButtonLink to={path('/validation')} variant="ghost" icon={ArrowRight}>
            {h.fieldCta}
          </ButtonLink>
        </div>
      </Section>

      {/* 3 — DÉFI CLIMATIQUE (photo réelle, Algérie) */}
      <section className="bg-glacier py-16 sm:py-24" aria-labelledby="climate-title">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8 2xl:max-w-[88rem]">
          <figure className="lg:col-span-7">
            <PhotoImg photo={{ name: 'algeria-tikjda', alt: t.photos.tikjda }} className="aspect-[3/2] w-full rounded-[1.75rem]" sizes="(min-width: 1024px) 58vw, 100vw" />
            <figcaption className="mt-2 flex justify-end">
              <Credit />
            </figcaption>
          </figure>
          <div className="lg:col-span-5">
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-vital-700">
              <span className="h-px w-6 bg-current" aria-hidden="true" />
              {h2.climateEyebrow}
            </p>
            <h2 id="climate-title" className="t-h2">
              {h2.climateTitle}
            </h2>
            <p className="t-lead mt-4 text-muted">{h2.climateText}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
              {[
                { icon: Thermometer, label: t.climate.items[1].title },
                { icon: Droplets, label: t.climate.items[5].title },
                { icon: Sun, label: t.climate.items[6].title },
              ].map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-sm font-semibold shadow-sm ring-1 ring-line">
                  <Icon className="h-4 w-4 shrink-0 text-solar-800" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>
            <ButtonLink to={path('/climate')} variant="ghost" icon={ArrowRight} className="mt-7">
              {h2.climateCta}
            </ButtonLink>
          </div>
        </div>
      </section>

      {/* 4 — DE L'ANIMAL À LA DÉCISION */}
      <Section eyebrow={h.journeyEyebrow} title={h.journeyTitle} intro={h.journeyIntro} tone="light">
        <ol className="grid gap-px overflow-hidden rounded-[1.5rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {t.solution.steps.map((s, i) => {
            const Icon = STEP_ICONS[i];
            return (
              <li key={s.title} className="group bg-white p-6 transition-colors hover:bg-mist">
                <div className="flex items-center justify-between">
                  <span className="num text-sm font-extrabold text-vital-700">0{i + 1}</span>
                  <Icon className="h-6 w-6 text-navy transition-colors group-hover:text-vital-700" aria-hidden="true" />
                </div>
                <h3 className="mt-6 text-xl font-extrabold">{h.pillars[i].title}</h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-wider text-muted">{s.title}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{s.text}</p>
              </li>
            );
          })}
        </ol>
      </Section>

      {/* 5 — LE PROTOTYPE */}
      <section className="bg-mist py-16 sm:py-24" aria-labelledby="proto-title">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8 2xl:max-w-[88rem]">
          <div>
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-vital-700">
              <span className="h-px w-6 bg-current" aria-hidden="true" />
              {h2.prototypeEyebrow}
            </p>
            <h2 id="proto-title" className="t-h2">
              {h2.prototypeTitle}
            </h2>
            <p className="t-lead mt-4 text-muted">{h2.prototypeText}</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {(Object.keys(t.viewer.hotspots) as (keyof typeof t.viewer.hotspots)[]).map((k) => {
                const Icon = HOTSPOT_ICONS[k];
                return (
                  <li key={k} className="flex gap-3 rounded-2xl bg-white p-4 ring-1 ring-line">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-vital-50">
                      <Icon className="h-4 w-4 text-vital-700" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-bold">{t.viewer.hotspots[k].title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted">{t.viewer.hotspots[k].text}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
            <p className="mt-5 text-xs text-muted">{h2.prototypeNote}</p>
          </div>
          <figure>
            <PhotoImg photo={{ name: 'cow-portrait', alt: t.photos.cowPortrait }} className="aspect-[4/3] w-full rounded-[1.75rem]" />
            <figcaption className="mt-2 flex justify-end">
              <Credit />
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 6 — APERÇU HBT LIVE */}
      <Section eyebrow={h2.liveEyebrow} title={h2.liveTitle} intro={h2.liveText} tone="light">
        <div className="grid items-stretch gap-6 lg:grid-cols-5">
          <div className="rounded-[1.5rem] border border-line bg-white p-5 shadow-[0_20px_50px_-30px_rgba(11,37,60,0.35)] lg:col-span-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
              <span className="font-mono text-sm font-bold" dir="ltr">
                HBT-001
              </span>
              <span className="rounded-full bg-solar-50 px-2.5 py-1 text-xs font-bold text-solar-800 ring-1 ring-solar/50">
                {t.live.scenarios.vigilance.label} · {t.live.mode}
              </span>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { icon: Thermometer, l: t.live.bodyTemp, v: `${d1(preview.current.body)} °C` },
                { icon: HeartPulse, l: t.live.heartRate, v: `${preview.current.hr ?? '—'} BPM` },
                { icon: CloudSun, l: t.live.ambient, v: `${d1(preview.current.ambient)} °C` },
                { icon: BarChart3, l: t.live.thi, v: d1(preview.current.thi) },
              ].map(({ icon: Icon, l, v }) => (
                <div key={l} className="rounded-xl bg-mist p-3">
                  <dt className="flex items-center gap-1 text-[0.7rem] text-muted">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {l}
                  </dt>
                  <dd className="num mt-1 text-lg font-extrabold" dir="ltr">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs text-muted">{t.disclaimers.live}</p>
          </div>
          <div className="flex flex-col justify-between gap-6 rounded-[1.5rem] bg-vital-50 p-6 lg:col-span-2">
            <p className="text-base leading-relaxed text-navy">{t.live.scenarios.vigilance.explain}</p>
            <ButtonLink to={path('/demo')} variant="secondary" icon={PlayCircle} className="self-start">
              {h2.ctaDemo}
            </ButtonLink>
          </div>
        </div>
      </Section>

      {/* 7 — PROFILS */}
      <Section eyebrow={h2.profilesEyebrow} title={h.profilesTitle} intro={h.profilesText} tone="glacier">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {PROFILE_ICONS.map(({ id, icon: Icon }) => (
            <li key={id}>
              <Link
                to={path('/profiles')}
                className="group flex h-full min-h-28 flex-col justify-between rounded-2xl bg-white p-5 ring-1 ring-line transition-all hover:-translate-y-0.5 hover:shadow-lg hover:ring-vital/50"
              >
                <Icon className="h-6 w-6 text-navy group-hover:text-vital-700" aria-hidden="true" />
                <span className="mt-4 flex items-center justify-between gap-2 text-sm font-bold">
                  {t.profiles.list[id].label}
                  <ArrowRight className="h-4 w-4 shrink-0 text-vital-700 rtl:-scale-x-100" aria-hidden="true" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* 8 + 9 — BENCHMARK & VALIDATION */}
      <Section tone="light">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col rounded-[1.5rem] border border-line p-7">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-vital-700">{h2.benchmarkEyebrow}</p>
            <h2 className="mt-3 text-2xl font-extrabold">{h.benchmarkTitle}</h2>
            <p className="mt-3 flex-1 text-muted">{h.benchmarkText}</p>
            <ButtonLink to={path('/benchmark')} variant="ghost" icon={ArrowRight} className="mt-6 self-start">
              {h.ctaBenchmark}
            </ButtonLink>
          </div>
          <div className="relative overflow-hidden rounded-[1.5rem]">
            <PhotoImg photo={{ name: 'solar-field', alt: t.photos.solar }} className="absolute inset-0 h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/85 to-white/20" aria-hidden="true" />
            <div className="relative flex h-full min-h-72 flex-col justify-end p-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-vital-700">{h2.validationEyebrow}</p>
              <h2 className="mt-3 text-2xl font-extrabold">{h2.validationTitle}</h2>
              <p className="mt-3 text-navy/80">{h2.validationText}</p>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <ButtonLink to={path('/validation')} variant="secondary" icon={ArrowRight}>
                  {t.nav.validation}
                </ButtonLink>
                <Credit />
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* 10 — ÉQUIPE */}
      <Section eyebrow={h2.teamEyebrow} title={h2.teamTitle} intro={h2.teamText} tone="mist">
        <ul className="grid gap-4 md:grid-cols-3">
          {team.map((m) => (
            <li key={m.id} className="flex items-center gap-4 rounded-2xl bg-white p-5 ring-1 ring-line">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-vital-50 text-lg font-extrabold text-vital-700" dir="ltr">
                {m.initials}
              </span>
              <div>
                <p className="font-bold" dir="ltr">
                  {m.name}
                </p>
                <p className="text-sm text-muted">{t.team.members[m.id as keyof typeof t.team.members].role}</p>
              </div>
            </li>
          ))}
        </ul>
        <ButtonLink to={path('/team')} variant="ghost" icon={ArrowRight} className="mt-6">
          {t.nav.team}
        </ButtonLink>
      </Section>

      {/* 11 — CONTACT */}
      <section className="relative overflow-hidden bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24 2xl:max-w-[88rem]">
          <div>
            <h2 className="t-h2">{h.finalTitle}</h2>
            <p className="t-lead mt-4 text-muted">{h.finalText}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to={path('/contact?subject=demo')} icon={ArrowRight}>
                {h.ctaRealDemo}
              </ButtonLink>
              <ButtonLink to={path('/contact?subject=partnership')} variant="ghost" icon={Handshake}>
                {h.ctaPartner}
              </ButtonLink>
              <ButtonLink to={path('/investors')} variant="ghost">
                {t.nav.investors}
              </ButtonLink>
            </div>
          </div>
          <figure>
            <PhotoImg photo={{ name: 'cow-front', alt: t.photos.cowFront }} className="aspect-[16/10] w-full rounded-[1.75rem]" />
            <figcaption className="mt-2 flex justify-end">
              <Credit />
            </figcaption>
          </figure>
        </div>
      </section>
    </>
  );
}
