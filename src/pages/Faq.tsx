import { useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { PageHeader, Section, usePageMeta } from '../components/ui';
import { useI18n } from '../hooks/useI18n';

type Cat = 'all' | 'general' | 'tech' | 'market' | 'partner' | 'data';
const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export default function Faq() {
  const { t } = useI18n();
  const F = t.faq;
  usePageMeta(F.title);
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<Cat>('all');
  const items = F.items.filter((it) => (cat === 'all' || it.cat === cat) && (!q.trim() || norm(`${it.q} ${it.a}`).includes(norm(q.trim()))));

  return (
    <>
      <PageHeader eyebrow={F.eyebrow} title={F.title} />
      <Section tone="light">
        <div className="mx-auto max-w-3xl">
          <div className="relative">
            <label htmlFor="faq-search" className="sr-only">
              {F.searchLabel}
            </label>
            <Search className="pointer-events-none absolute start-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" aria-hidden="true" />
            <input
              id="faq-search"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={F.search}
              className="w-full rounded-full border border-slate-300 py-3 pe-4 ps-12 text-base focus:border-vital focus:outline-none focus:ring-2 focus:ring-vital/30"
            />
          </div>
          <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label={F.eyebrow}>
            {(Object.keys(F.categories) as Cat[]).map((c) => (
              <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={`rounded-full px-4 py-1.5 text-sm font-semibold ring-1 ${cat === c ? 'bg-navy text-white ring-navy' : 'ring-slate-300'}`}>
                {F.categories[c]}
              </button>
            ))}
          </div>
          <div className="mt-8 space-y-3" aria-live="polite">
            {items.length === 0 && <p className="rounded-xl bg-mist p-5 text-muted">{F.noResult}</p>}
            {items.map((it) => (
              <details key={it.q} className="group rounded-2xl border border-slate-200 bg-white open:shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-semibold [&::-webkit-details-marker]:hidden">
                  {it.q}
                  <ChevronDown className="h-5 w-5 shrink-0 text-muted transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="px-5 pb-5 text-sm leading-relaxed text-muted">{it.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
