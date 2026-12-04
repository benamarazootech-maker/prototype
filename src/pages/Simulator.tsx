import { useMemo, useState } from 'react';
import { Calculator, RotateCcw } from 'lucide-react';
import { Card, Disclaimer, PageHeader, Section, usePageMeta } from '../components/ui';
import { useI18n } from '../hooks/useI18n';
import { computeEco, validateEco, type EcoField, type EcoInput } from '../utils/economics';

const EXAMPLE: EcoInput = { cows: '20', litersPerCow: '15', price: '60', heatDays: '60', dropPct: '10', avoidablePct: '20' };
const FIELDS: EcoField[] = ['cows', 'litersPerCow', 'price', 'heatDays', 'dropPct', 'avoidablePct'];
const CURRENCIES = ['DZD', 'EUR', 'USD'] as const;

export default function Simulator() {
  const { t, num } = useI18n();
  const S = t.simulator;
  usePageMeta(S.title, S.intro);
  const [input, setInput] = useState<EcoInput>(EXAMPLE);
  const [currency, setCurrency] = useState<(typeof CURRENCIES)[number]>('DZD');
  const [touched, setTouched] = useState<Partial<Record<EcoField, boolean>>>({});

  const errors = useMemo(() => validateEco(input), [input]);
  const result = useMemo(() => computeEco(input), [input]);
  const money = (n: number) => `${num(n, { maximumFractionDigits: 0 })} ${currency}`;
  const liters = (n: number) => `${num(n, { maximumFractionDigits: 0 })} ${S.liters}`;

  return (
    <>
      <PageHeader eyebrow={S.eyebrow} title={S.title} intro={S.intro} />
      <Section tone="light">
        <div className="mb-8">
          <Disclaimer>{t.disclaimers.economic}</Disclaimer>
        </div>
        <div className="grid gap-8 lg:grid-cols-2">
          <Card>
            <form onSubmit={(e) => e.preventDefault()} noValidate className="space-y-5">
              {FIELDS.map((f) => {
                const err = touched[f] || input[f] !== EXAMPLE[f] ? errors[f] : undefined;
                return (
                  <div key={f}>
                    <label htmlFor={`eco-${f}`} className="block text-sm font-semibold">
                      {S.inputs[f]}
                    </label>
                    <input
                      id={`eco-${f}`}
                      inputMode="decimal"
                      value={input[f]}
                      onChange={(e) => setInput({ ...input, [f]: e.target.value })}
                      onBlur={() => setTouched({ ...touched, [f]: true })}
                      aria-invalid={!!err}
                      aria-describedby={err ? `eco-${f}-err` : undefined}
                      className={`num mt-1.5 w-full rounded-xl border px-4 py-2.5 text-base focus:outline-none focus:ring-2 ${err ? 'border-alert focus:ring-alert/40' : 'border-slate-300 focus:border-vital focus:ring-vital/30'}`}
                      dir="ltr"
                    />
                    {err && (
                      <p id={`eco-${f}-err`} className="mt-1 text-sm font-medium text-alert-700">
                        {S.errors[err]}
                      </p>
                    )}
                  </div>
                );
              })}
              <fieldset>
                <legend className="text-sm font-semibold">{S.currency}</legend>
                <div className="mt-2 flex gap-2">
                  {CURRENCIES.map((c) => (
                    <label key={c} className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-bold ring-1 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline has-[:focus-visible]:outline-solar ${currency === c ? 'bg-navy text-white ring-navy' : 'ring-slate-300'}`}>
                      <input type="radio" name="currency" className="sr-only" checked={currency === c} onChange={() => setCurrency(c)} />
                      {c}
                    </label>
                  ))}
                </div>
                <p className="mt-2 text-xs text-muted">{S.currencyNote}</p>
              </fieldset>
              <button
                type="button"
                onClick={() => {
                  setInput(EXAMPLE);
                  setTouched({});
                }}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-mist"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                {S.reset}
              </button>
            </form>
          </Card>

          <div className="space-y-6">
            <div className="rounded-2xl bg-navy p-6 text-white" aria-live="polite">
              <h2 className="flex items-center gap-2 text-lg font-bold">
                <Calculator className="h-5 w-5 text-vital" aria-hidden="true" />
                {S.results}
              </h2>
              {result ? (
                <dl className="mt-5 grid gap-3 sm:grid-cols-2">
                  {(
                    [
                      ['annualLiters', liters(result.annualLiters)],
                      ['annualValue', money(result.annualValue)],
                      ['heatLossLiters', liters(result.heatLossLiters)],
                      ['heatLossValue', money(result.heatLossValue)],
                      ['avoidedLiters', liters(result.avoidedLiters)],
                      ['avoidedValue', money(result.avoidedValue)],
                    ] as const
                  ).map(([k, v]) => (
                    <div key={k} className={`rounded-xl p-4 ${k.startsWith('avoided') ? 'bg-vital/15 ring-1 ring-vital/40' : 'bg-white/5'}`}>
                      <dt className="text-xs text-white/70">{S.out[k]}</dt>
                      <dd className="num mt-1 text-xl font-extrabold" dir="ltr">
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="mt-5 rounded-xl bg-alert/15 p-4 text-sm font-medium text-red-100" role="alert">
                  {S.fixErrors}
                </p>
              )}
              <p className="mt-5 text-xs leading-relaxed text-white/60">{t.disclaimers.economic}</p>
            </div>
            <Card>
              <h3 className="font-bold">{S.formulasTitle}</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-muted">
                {S.formulas.map((f) => (
                  <li key={f} className="rounded-lg bg-mist px-3 py-2 font-mono text-[0.8rem]">
                    {f}
                  </li>
                ))}
              </ul>
              <h3 className="mt-6 font-bold">{S.limitsTitle}</h3>
              <ul className="mt-3 list-disc space-y-1.5 ps-5 text-sm text-muted">
                {S.limits.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}
