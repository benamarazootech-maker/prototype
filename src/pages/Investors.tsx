import { ArrowRight, CalendarDays, FileLock2, Handshake, Mail } from 'lucide-react';
import KeyFigures from '../components/KeyFigures';
import { ButtonLink, Disclaimer, PageHeader, Section, usePageMeta } from '../components/ui';
import { useI18n } from '../hooks/useI18n';

export default function Investors() {
  const { t, path } = useI18n();
  const I = t.investors;
  usePageMeta(I.title, I.intro);
  return (
    <>
      <PageHeader eyebrow={I.eyebrow} title={I.title} intro={I.intro}>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink to={path('/contact?subject=investment&profile=investor')} icon={FileLock2}>
            {I.ctas.deck}
          </ButtonLink>
          <ButtonLink to={path('/contact?subject=meeting&profile=investor')} variant="solar" icon={CalendarDays}>
            {I.ctas.meeting}
          </ButtonLink>
          <ButtonLink to={path('/contact?subject=founder')} variant="onDark" icon={Mail}>
            {I.ctas.founder}
          </ButtonLink>
          <ButtonLink to={path('/contact?subject=partnership')} variant="onDark" icon={Handshake}>
            {I.ctas.partnership}
          </ButtonLink>
        </div>
      </PageHeader>
      <Section tone="light">
        <ol className="grid gap-4 md:grid-cols-2">
          {I.blocks.map((b, i) => (
            <li key={b.title} className="flex gap-4 rounded-2xl border border-slate-200 p-5">
              <span className="num flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-navy text-sm font-extrabold text-vital">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h2 className="font-bold">{b.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted">{b.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>
      <Section title={t.home.figuresTitle} tone="mist">
        <KeyFigures />
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <Disclaimer>{I.noFinancials}</Disclaimer>
          <ButtonLink to={path('/demo')} variant="secondary" icon={ArrowRight}>
            {t.home.ctaDemo}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
