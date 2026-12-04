import { PageHeader, Section, usePageMeta } from '../components/ui';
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
        </div>
      </Section>
    </>
  );
}
