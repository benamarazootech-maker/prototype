import { ArrowRight, BarChart3, Brain, Handshake, Link2, PlayCircle, ShieldCheck, Sun, Users, Video, type LucideIcon } from 'lucide-react';
import CowIllustration from '../components/CowIllustration';
import KeyFigures from '../components/KeyFigures';
import { ButtonLink, Card, Section, usePageMeta } from '../components/ui';
import { site } from '../config/site';
import { useI18n } from '../hooks/useI18n';

const PILLAR_ICONS: LucideIcon[] = [Link2, Brain, BarChart3, ShieldCheck];
const IDEA_ICONS: LucideIcon[] = [Sun, ShieldCheck, Users];

export default function Home() {
  const { t, path } = useI18n();
  const h = t.home;
  usePageMeta();

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy bg-grid text-white">
        <div className="pointer-events-none absolute -top-40 end-[-10%] h-[28rem] w-[28rem] rounded-full bg-vital/20 blur-3xl" aria-hidden="true" />
        <div className="pointer-events-none absolute bottom-[-10rem] start-[-10%] h-[22rem] w-[22rem] rounded-full bg-solar/15 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-2 lg:px-8 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-vital/30 bg-vital/10 px-3 py-1 text-xs font-semibold text-vital">
              <span className="h-1.5 w-1.5 rounded-full bg-vital" aria-hidden="true" />
              {h.eyebrow}
            </p>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.5rem]">{h.hook}</h1>
            <p className="mt-5 text-lg font-medium text-solar">{h.slogan}</p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">{h.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink to={path('/solution')} icon={ArrowRight}>
                {h.ctaDiscover}
              </ButtonLink>
              <ButtonLink to={path('/demo')} variant="solar" icon={PlayCircle}>
                {h.ctaDemo}
              </ButtonLink>
            </div>
            <div className="mt-3 flex flex-wrap gap-3">
              <ButtonLink to={path('/contact?subject=demo')} variant="onDark">
                {h.ctaRealDemo}
              </ButtonLink>
              <ButtonLink to={path('/contact?subject=partnership')} variant="onDark" icon={Handshake}>
                {h.ctaPartner}
              </ButtonLink>
            </div>
          </div>
          <CowIllustration />
        </div>
      </section>

      {/* TROIS IDÉES */}
      <Section title={h.ideasTitle} tone="light">
        <div className="grid gap-5 md:grid-cols-3">
          {h.ideas.map((idea, i) => {
            const Icon = IDEA_ICONS[i];
            return (
              <Card key={idea.title}>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-vital">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{idea.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{idea.text}</p>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* CHIFFRES CLÉS */}
      <Section id="figures" title={h.figuresTitle} tone="dark">
        <KeyFigures dark />
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-white/60">{t.validation.figuresNote}</p>
          <ButtonLink to={path('/validation')} variant="onDark" icon={ArrowRight}>
            {h.fieldCta}
          </ButtonLink>
        </div>
      </Section>

      {/* DE L'ANIMAL À LA DÉCISION */}
      <Section eyebrow={h.journeyEyebrow} title={h.journeyTitle} intro={h.journeyIntro} tone="mist">
        <ol className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {h.pillars.map((p, i) => {
            const Icon = PILLAR_ICONS[i];
            return (
              <li key={p.title} className="relative rounded-2xl border border-slate-200 bg-white p-6">
                <span className="num text-xs font-bold text-vital-700">0{i + 1}</span>
                <Icon className="mt-3 h-7 w-7 text-navy" aria-hidden="true" />
                <h3 className="mt-3 text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
              </li>
            );
          })}
        </ol>
        <div className="mt-8">
          <ButtonLink to={path('/solution')} variant="secondary" icon={ArrowRight}>
            {t.common.learnMore}
          </ButtonLink>
        </div>
      </Section>

      {/* VIDÉO + PROFILS + BENCHMARK */}
      <Section tone="light">
        <div className="grid gap-6 lg:grid-cols-3">
          <Card className="flex flex-col">
            <Video className="h-7 w-7 text-vital-700" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-bold">{h.videoTitle}</h2>
            {site.officialVideoUrl ? (
              <video className="mt-4 w-full rounded-xl" controls preload="none" src={site.officialVideoUrl} />
            ) : (
              <div className="mt-4 flex aspect-video items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-mist p-4 text-center text-sm text-muted">
                {h.videoText}
              </div>
            )}
          </Card>
          <Card className="flex flex-col">
            <Users className="h-7 w-7 text-vital-700" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-bold">{h.profilesTitle}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{h.profilesText}</p>
            <ButtonLink to={path('/profiles')} variant="ghost" icon={ArrowRight} className="mt-5 self-start">
              {h.ctaProfiles}
            </ButtonLink>
          </Card>
          <Card className="flex flex-col">
            <BarChart3 className="h-7 w-7 text-vital-700" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-bold">{h.benchmarkTitle}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{h.benchmarkText}</p>
            <ButtonLink to={path('/benchmark')} variant="ghost" icon={ArrowRight} className="mt-5 self-start">
              {h.ctaBenchmark}
            </ButtonLink>
          </Card>
        </div>
      </Section>

      {/* APPEL FINAL */}
      <section className="bg-gradient-to-br from-vital-50 to-solar-50">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 px-4 py-16 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{h.finalTitle}</h2>
            <p className="mt-3 text-muted">{h.finalText}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to={path('/contact')} variant="secondary" icon={ArrowRight}>
              {t.nav.contact}
            </ButtonLink>
            <ButtonLink to={path('/investors')} variant="ghost">
              {t.nav.investors}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
