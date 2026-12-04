import { useState } from 'react';
import { BookOpen, ExternalLink, FileText, Microscope, Newspaper } from 'lucide-react';
import { Card, Gate, PageHeader, Section, StatusBadge, usePageMeta } from '../components/ui';
import { references, type ResearchTheme } from '../data/content';
import { useI18n } from '../hooks/useI18n';

export default function Research() {
  const { t } = useI18n();
  const R = t.research;
  usePageMeta(R.title, R.intro);
  const [year, setYear] = useState<string>('all');
  const [theme, setTheme] = useState<ResearchTheme | 'all'>('all');
  const years = [...new Set(references.map((r) => r.year))].sort((a, b) => b - a);
  const list = references
    .filter((r) => (year === 'all' || String(r.year) === year) && (theme === 'all' || r.theme === theme))
    .sort((a, b) => b.year - a.year);

  return (
    <>
      <PageHeader eyebrow={R.eyebrow} title={R.title} intro={R.intro} />
      <Section title={R.axesTitle} tone="light">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {R.axes.map((a) => (
            <li key={a} className="flex items-center gap-3 rounded-2xl border border-slate-200 p-4">
              <Microscope className="h-5 w-5 shrink-0 text-vital-700" aria-hidden="true" />
              <span className="font-semibold">{a}</span>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="library" title={R.libraryTitle} intro={R.libraryIntro} tone="mist">
        <div className="mb-6 flex flex-wrap gap-4">
          <div>
            <label htmlFor="f-year" className="block text-xs font-bold uppercase tracking-wide text-muted">
              {R.filterYear}
            </label>
            <select id="f-year" value={year} onChange={(e) => setYear(e.target.value)} className="mt-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm">
              <option value="all">{R.all}</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="f-theme" className="block text-xs font-bold uppercase tracking-wide text-muted">
              {R.filterTheme}
            </label>
            <select id="f-theme" value={theme} onChange={(e) => setTheme(e.target.value as ResearchTheme | 'all')} className="mt-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm">
              <option value="all">{R.all}</option>
              {(Object.keys(R.themes) as ResearchTheme[]).map((k) => (
                <option key={k} value={k}>
                  {R.themes[k]}
                </option>
              ))}
            </select>
          </div>
        </div>
        <ul className="space-y-3" aria-live="polite">
          {list.length === 0 && <li className="rounded-xl bg-white p-4 text-sm text-muted">{R.noResult}</li>}
          {list.map((r) => (
            <Gate key={r.id} status={r.status}>
              <li className="flex gap-4 rounded-xl border border-slate-200 bg-white p-4">
                <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-navy-600" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-sm leading-relaxed" dir="ltr">
                    {r.citation}
                  </p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-mist px-2 py-0.5 text-[0.7rem] font-semibold">{R.themes[r.theme]}</span>
                    <span className="num text-[0.7rem] text-muted">{r.year}</span>
                    <StatusBadge status={r.status} />
                    {r.url && (
                      <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-vital-700 underline">
                        {t.common.source}
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        <span className="sr-only">({t.common.externalLink})</span>
                      </a>
                    )}
                  </div>
                </div>
              </li>
            </Gate>
          ))}
        </ul>
      </Section>
      <Section tone="light">
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <FileText className="h-7 w-7 text-vital-700" aria-hidden="true" />
            <h2 className="mt-3 text-xl font-bold">{R.hbtPubsTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{R.hbtPubsText}</p>
          </Card>
          <div id="news">
            <Card className="h-full">
              <Newspaper className="h-7 w-7 text-vital-700" aria-hidden="true" />
              <h2 className="mt-3 text-xl font-bold">{R.newsTitle}</h2>
              <p className="mt-2 rounded-xl border-2 border-dashed border-slate-200 p-6 text-center text-sm text-muted">{R.newsEmpty}</p>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}
