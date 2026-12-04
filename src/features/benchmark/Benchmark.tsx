import { Fragment, useMemo, useState } from 'react';
import { ExternalLink, Info } from 'lucide-react';
import { CRITERIA, PRODUCTS, type Cell, type CellStatus, type CriterionGroup, type CriterionId } from '../../data/benchmark';
import { useI18n } from '../../hooks/useI18n';

type Need = 'heat' | 'grazing' | 'energy' | 'local';
const NEED_CRITERIA: Record<Need, CriterionId[]> = {
  heat: ['heatStress', 'bodyTemp', 'ambientTemp', 'physio'],
  grazing: ['extensive', 'connectivity', 'infrastructure'],
  energy: ['solar', 'autonomy'],
  local: ['algeria', 'localSupport', 'price'],
};

export const STATUS_STYLE: Record<CellStatus, string> = {
  available: 'bg-vital text-navy',
  partial: 'bg-vital-50 text-vital-700 ring-1 ring-vital/40',
  inDevelopment: 'bg-sky-50 text-sky-800 ring-1 ring-sky-300',
  notAvailable: 'bg-slate-700 text-white',
  notDisclosed: 'bg-slate-100 text-slate-700 ring-1 ring-slate-300',
  unverified: 'bg-white text-solar-800 border border-dashed border-solar',
  notApplicable: 'bg-slate-50 text-slate-500 ring-1 ring-slate-200',
};

function CellView({ cell, detailed }: { cell: Cell; detailed: boolean }) {
  const { t, loc } = useI18n();
  const B = t.benchmark;
  return (
    <div className="space-y-1.5">
      <span className={`inline-block rounded-md px-2 py-1 text-[0.7rem] font-semibold leading-tight ${STATUS_STYLE[cell.status]}`}>{B.statuses[cell.status]}</span>
      {detailed && (
        <>
          {cell.note && <p className="text-xs leading-snug text-muted">{loc(cell.note)}</p>}
          <p className="text-[0.68rem] text-slate-500">
            {B.certainty.label} : {B.certainty[cell.certainty]}
          </p>
          {cell.sourceUrl ? (
            <a href={cell.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[0.68rem] font-semibold text-vital-700 underline">
              {t.common.source}
              {cell.checkedOn && ` · ${B.checkedOn} ${cell.checkedOn}`}
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
              <span className="sr-only">({t.common.externalLink})</span>
            </a>
          ) : (
            cell.status === 'unverified' && <p className="text-[0.68rem] italic text-slate-500">{B.notChecked}</p>
          )}
        </>
      )}
    </div>
  );
}

export default function Benchmark() {
  const { t } = useI18n();
  const B = t.benchmark;
  const [selected, setSelected] = useState<string[]>(PRODUCTS.map((p) => p.id));
  const [group, setGroup] = useState<CriterionGroup | 'all'>('all');
  const [detailed, setDetailed] = useState(false);
  const [onlyDiff, setOnlyDiff] = useState(false);
  const [needs, setNeeds] = useState<Need[]>([]);

  const products = PRODUCTS.filter((p) => selected.includes(p.id));
  const highlighted = new Set(needs.flatMap((n) => NEED_CRITERIA[n]));

  const rows = useMemo(
    () =>
      CRITERIA.filter((c) => group === 'all' || c.group === group).filter((c) => {
        if (!onlyDiff) return true;
        const statuses = new Set(products.map((p) => p.cells[c.id]?.status));
        return statuses.size > 1;
      }),
    [group, onlyDiff, products],
  );

  const verifiedDiffs = CRITERIA.filter((c) => {
    const hbt = PRODUCTS[0].cells[c.id];
    return products.some((p) => !p.isHbt && p.cells[c.id] && p.cells[c.id]!.certainty !== 'none' && p.cells[c.id]!.status !== 'unverified' && p.cells[c.id]!.status !== hbt?.status);
  });

  const toggle = <T,>(list: T[], v: T) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  return (
    <div className="space-y-8">
      {/* contrôles */}
      <div className="grid gap-6 rounded-2xl border border-slate-200 bg-mist p-5 lg:grid-cols-2">
        <fieldset>
          <legend className="text-sm font-bold">{B.chooseProducts}</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {PRODUCTS.map((p) => (
              <label key={p.id} className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ring-1 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline has-[:focus-visible]:outline-solar ${selected.includes(p.id) ? 'bg-navy text-white ring-navy' : 'bg-white text-navy ring-slate-300'} ${p.isHbt ? 'opacity-90' : ''}`}>
                <input type="checkbox" className="sr-only" checked={selected.includes(p.id)} disabled={p.isHbt} onChange={() => setSelected(toggle(selected, p.id))} />
                {p.isHbt ? 'HBT' : p.maker}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-bold">{B.chooseGroup}</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {(['all', 'sensing', 'climate', 'deployment', 'market'] as const).map((g) => (
              <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)} className={`rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ${group === g ? 'bg-vital text-navy ring-vital' : 'bg-white ring-slate-300'}`}>
                {B.groups[g]}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-bold">{B.needsTitle}</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {(Object.keys(NEED_CRITERIA) as Need[]).map((n) => (
              <button key={n} type="button" aria-pressed={needs.includes(n)} onClick={() => setNeeds(toggle(needs, n))} className={`rounded-full px-3 py-1.5 text-xs font-semibold ring-1 ${needs.includes(n) ? 'bg-solar text-navy ring-solar' : 'bg-white ring-slate-300'}`}>
                {B.needs[n]}
              </button>
            ))}
          </div>
          <p className="mt-2 text-xs text-muted">{B.needsHint}</p>
        </fieldset>
        <div className="flex flex-wrap items-center gap-4">
          <div className="inline-flex rounded-full bg-white p-1 ring-1 ring-slate-300" role="group">
            <button type="button" aria-pressed={!detailed} onClick={() => setDetailed(false)} className={`rounded-full px-4 py-1.5 text-xs font-bold ${!detailed ? 'bg-navy text-white' : ''}`}>
              {B.viewSynthetic}
            </button>
            <button type="button" aria-pressed={detailed} onClick={() => setDetailed(true)} className={`rounded-full px-4 py-1.5 text-xs font-bold ${detailed ? 'bg-navy text-white' : ''}`}>
              {B.viewDetailed}
            </button>
          </div>
          <label className="inline-flex items-center gap-2 text-sm">
            <input type="checkbox" checked={onlyDiff} onChange={(e) => setOnlyDiff(e.target.checked)} className="h-4 w-4 accent-[#12B886]" />
            {B.onlyDiff}
          </label>
        </div>
      </div>

      {/* tableau */}
      <div className="relative overflow-x-auto rounded-2xl border border-slate-200 bg-white">
        <table className="w-full min-w-[56rem] border-collapse text-sm">
          <caption className="sr-only">{B.title}</caption>
          <thead>
            <tr className="bg-navy text-white">
              <th scope="col" className="sticky start-0 z-10 w-56 bg-navy p-3 text-start text-xs font-bold uppercase tracking-wide">
                {B.criterion}
              </th>
              {products.map((p) => (
                <th key={p.id} scope="col" className={`min-w-40 p-3 text-start align-top ${p.isHbt ? 'bg-vital text-navy' : ''}`}>
                  <span className="block font-bold">{p.isHbt ? 'HeliobiotracK' : p.maker}</span>
                  <span className="block text-xs font-medium opacity-80">{p.product}</span>
                  {!p.isHbt && <span className="mt-1 block text-[0.65rem] font-normal opacity-70">{B.modelToConfirm}</span>}
                  {p.officialUrl && (
                    <a href={p.officialUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-1 text-[0.68rem] font-semibold text-vital underline">
                      {B.officialSite}
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      <span className="sr-only">({t.common.externalLink})</span>
                    </a>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((c, idx) => {
              const hl = highlighted.has(c.id);
              const prevGroup = idx > 0 ? rows[idx - 1].group : null;
              return (
                <Fragment key={c.id}>
                  {group === 'all' && prevGroup !== c.group && (
                    <tr className="bg-mist">
                      <th colSpan={products.length + 1} scope="colgroup" className="px-3 py-2 text-start text-xs font-bold uppercase tracking-wider text-muted">
                        {B.groups[c.group]}
                      </th>
                    </tr>
                  )}
                  <tr className={`border-t border-slate-100 ${hl ? 'bg-solar-50' : ''}`}>
                    <th scope="row" className={`sticky start-0 z-10 p-3 text-start align-top font-semibold ${hl ? 'bg-solar-50' : 'bg-white'}`}>
                      {hl && <span className="me-1.5 inline-block h-2 w-2 rounded-full bg-solar" aria-hidden="true" />}
                      {B.criteria[c.id]}
                    </th>
                    {products.map((p) => (
                      <td key={p.id} className={`p-3 align-top ${p.isHbt ? 'bg-vital-50/50' : ''}`}>
                        <CellView cell={p.cells[c.id] ?? { status: 'unverified', certainty: 'none' }} detailed={detailed} />
                      </td>
                    ))}
                  </tr>
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* légende + différences */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 p-5">
          <h3 className="font-bold">{B.legend}</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {(Object.keys(STATUS_STYLE) as CellStatus[]).map((s) => (
              <li key={s} className={`rounded-md px-2 py-1 text-[0.7rem] font-semibold ${STATUS_STYLE[s]}`}>
                {B.statuses[s]}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 p-5">
          <h3 className="flex items-center gap-2 font-bold">
            <Info className="h-5 w-5 text-navy" aria-hidden="true" />
            {B.differencesTitle}
          </h3>
          {verifiedDiffs.length ? (
            <ul className="mt-3 list-disc space-y-1 ps-5 text-sm text-muted">
              {verifiedDiffs.map((c) => (
                <li key={c.id}>{B.criteria[c.id]}</li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm leading-relaxed text-muted">{B.researchPending}</p>
          )}
        </div>
      </div>
    </div>
  );
}
