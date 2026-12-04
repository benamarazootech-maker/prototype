import { CheckCircle2, Search } from 'lucide-react';
import { Card, Disclaimer, PageHeader, Section, usePageMeta } from '../components/ui';
import BenchmarkTable from '../features/benchmark/Benchmark';
import { useI18n } from '../hooks/useI18n';

export default function Benchmark() {
  const { t } = useI18n();
  const B = t.benchmark;
  usePageMeta(B.title, B.intro);
  return (
    <>
      <PageHeader eyebrow={B.eyebrow} title={B.title} intro={B.intro} />
      <Section tone="light">
        <div className="mb-8 grid gap-6 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <Search className="h-5 w-5 text-vital-700" aria-hidden="true" />
              {B.methodTitle}
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {B.method.map((m) => (
                <li key={m} className="flex gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-vital-700" aria-hidden="true" />
                  {m}
                </li>
              ))}
            </ul>
          </Card>
          <Disclaimer>{B.researchPending}</Disclaimer>
        </div>
        <BenchmarkTable />
      </Section>
      <Section title={B.positioningTitle} tone="dark">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {B.positioning.map((p) => (
            <li key={p} className="rounded-2xl border border-white/10 bg-white/5 p-5 text-sm font-semibold">
              {p}
            </li>
          ))}
        </ul>
        <div className="mt-6">
          <Disclaimer tone="navy">{B.positioningNote}</Disclaimer>
        </div>
      </Section>
    </>
  );
}
