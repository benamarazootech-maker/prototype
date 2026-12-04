import { ExternalLink } from 'lucide-react';
import { PageHeader, Section, usePageMeta } from '../components/ui';
import { photoCredits } from '../data/photoCredits';
import { useI18n } from '../hooks/useI18n';

export default function LegalPage({ kind }: { kind: 'privacy' | 'legal' }) {
  const { t } = useI18n();
  const P = t[kind];
  usePageMeta(P.title);
  return (
    <>
      <PageHeader eyebrow="HeliobiotracK — HBT" title={P.title} intro={P.updated} />
      <Section tone="light">
        <div className="max-w-3xl space-y-8">
          {P.sections.map((s) => (
            <section key={s.h}>
              <h2 className="text-xl font-bold">{s.h}</h2>
              <p className="mt-2 leading-relaxed text-muted">{s.p}</p>
            </section>
          ))}
          {kind === 'legal' && (
            <section id="credits" className="scroll-mt-24">
              <h2 className="text-xl font-bold">{t.footer.credits}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">{t.home2.photoCredit.split('—')[0].trim()} · Wikimedia Commons</p>
              <ul className="mt-4 divide-y divide-line rounded-2xl border border-line" dir="ltr">
                {photoCredits.map((c) => (
                  <li key={c.file} className="flex flex-wrap items-center justify-between gap-2 p-4 text-sm">
                    <a href={c.source} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-navy underline-offset-2 hover:underline">
                      {c.title}
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                    <span className="text-muted">
                      {c.author} ·{' '}
                      <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer" className="text-vital-700 underline">
                        {c.license}
                      </a>
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </Section>
    </>
  );
}
