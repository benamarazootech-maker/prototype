import { useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Info, Mail, MessageCircle, Linkedin } from 'lucide-react';
import { Card, PageHeader, Section, usePageMeta } from '../components/ui';
import { site } from '../config/site';
import { fmt, useI18n } from '../hooks/useI18n';

type Profession = 'farmer' | 'vet' | 'investor' | 'distributor' | 'researcher' | 'other';
type Subject = 'demo' | 'trials' | 'partnership' | 'distribution' | 'investment' | 'meeting' | 'research' | 'quote' | 'founder' | 'other';
const PROFESSIONS: Profession[] = ['farmer', 'vet', 'investor', 'distributor', 'researcher', 'other'];
const SUBJECTS: Subject[] = ['demo', 'trials', 'partnership', 'distribution', 'investment', 'meeting', 'research', 'quote', 'founder', 'other'];

interface FormState {
  name: string;
  country: string;
  region: string;
  email: string;
  phone: string;
  profession: Profession | '';
  farmType: string;
  herdSize: string;
  subject: Subject | '';
  message: string;
  consent: boolean;
}
type Field = keyof FormState;
type ErrKey = 'required' | 'email' | 'phone' | 'herd' | 'consent' | 'short';

const EMPTY: FormState = { name: '', country: '', region: '', email: '', phone: '', profession: '', farmType: '', herdSize: '', subject: '', message: '', consent: false };

function validate(f: FormState): Partial<Record<Field, ErrKey>> {
  const e: Partial<Record<Field, ErrKey>> = {};
  if (!f.name.trim()) e.name = 'required';
  if (!f.country.trim()) e.country = 'required';
  if (!f.email.trim()) e.email = 'required';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'email';
  if (f.phone.trim() && !/^\+?[\d\s().-]{6,20}$/.test(f.phone.trim())) e.phone = 'phone';
  if (!f.profession) e.profession = 'required';
  if (f.profession === 'farmer') {
    if (!f.farmType) e.farmType = 'required';
    if (!f.herdSize.trim()) e.herdSize = 'required';
    else if (!/^\d+$/.test(f.herdSize.trim()) || Number(f.herdSize) <= 0) e.herdSize = 'herd';
  }
  if (!f.subject) e.subject = 'required';
  if (!f.message.trim()) e.message = 'required';
  else if (f.message.trim().length < 10) e.message = 'short';
  if (!f.consent) e.consent = 'consent';
  return e;
}

export default function Contact() {
  const { t } = useI18n();
  const C = t.contact;
  usePageMeta(C.title, C.intro);
  const [params] = useSearchParams();
  const initialSubject = SUBJECTS.includes(params.get('subject') as Subject) ? (params.get('subject') as Subject) : '';
  const initialProfile = PROFESSIONS.includes(params.get('profile') as Profession) ? (params.get('profile') as Profession) : '';
  const [form, setForm] = useState<FormState>({ ...EMPTY, subject: initialSubject, profession: initialProfile });
  const [submitted, setSubmitted] = useState(false);
  const [done, setDone] = useState<string | null>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const errors = validate(form);
  const show = (f: Field) => (submitted ? errors[f] : undefined);
  const set = <K extends Field>(k: K, v: FormState[K]) => setForm((s) => ({ ...s, [k]: v }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const errs = validate(form);
    if (Object.keys(errs).length) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    // MODE DÉMONSTRATION : aucune donnée n'est envoyée, stockée ou transmise.
    setDone(form.name.trim());
    setForm(EMPTY);
    setSubmitted(false);
  };

  const inputCls = (f: Field) =>
    `mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-base focus:outline-none focus:ring-2 ${show(f) ? 'border-alert focus:ring-alert/40' : 'border-slate-300 focus:border-vital focus:ring-vital/30'}`;

  const label = (f: Field, text: string, required = true) => (
    <label htmlFor={`c-${f}`} className="block text-sm font-semibold">
      {text}
      {required && (
        <span className="text-alert-700" aria-hidden="true">
          {' '}*
        </span>
      )}
      {required && <span className="sr-only"> ({C.required})</span>}
    </label>
  );
  const err = (f: Field) =>
    show(f) ? (
      <p id={`c-${f}-err`} className="mt-1 text-sm font-medium text-alert-700">
        {C.errors[show(f)!]}
      </p>
    ) : null;
  const aria = (f: Field) => ({ 'aria-invalid': !!show(f), 'aria-describedby': show(f) ? `c-${f}-err` : undefined });
  const errCount = Object.keys(errors).length;

  return (
    <>
      <PageHeader eyebrow={C.eyebrow} title={C.title} intro={C.intro} />
      <Section tone="light">
        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <p role="note" className="mb-6 flex items-start gap-2 rounded-xl border border-solar/50 bg-solar-50 px-4 py-3 text-sm text-[#5b3d00]">
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {C.demoBanner}
            </p>

            {done !== null ? (
              <div role="status" className="rounded-2xl border border-vital/40 bg-vital-50 p-6">
                <p className="flex items-center gap-2 text-lg font-bold text-vital-700">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  {fmt(C.success, { name: done })}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-navy/80">{C.successDetail}</p>
                <button type="button" onClick={() => setDone(null)} className="mt-5 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white">
                  {C.newRequest}
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                {submitted && errCount > 0 && (
                  <div ref={summaryRef} tabIndex={-1} role="alert" className="rounded-xl border border-alert/40 bg-red-50 px-4 py-3 text-sm font-semibold text-alert-700">
                    {fmt(C.errors.summary, { count: errCount })}
                  </div>
                )}
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    {label('name', C.fields.name)}
                    <input id="c-name" autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} className={inputCls('name')} {...aria('name')} />
                    {err('name')}
                  </div>
                  <div>
                    {label('email', C.fields.email)}
                    <input id="c-email" type="email" autoComplete="email" value={form.email} onChange={(e) => set('email', e.target.value)} className={inputCls('email')} dir="ltr" {...aria('email')} />
                    {err('email')}
                  </div>
                  <div>
                    {label('country', C.fields.country)}
                    <input id="c-country" autoComplete="country-name" value={form.country} onChange={(e) => set('country', e.target.value)} className={inputCls('country')} {...aria('country')} />
                    {err('country')}
                  </div>
                  <div>
                    {label('region', C.fields.region, false)}
                    <input id="c-region" value={form.region} onChange={(e) => set('region', e.target.value)} className={inputCls('region')} />
                  </div>
                  <div>
                    {label('phone', C.fields.phone, false)}
                    <input id="c-phone" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} className={inputCls('phone')} dir="ltr" {...aria('phone')} />
                    {err('phone')}
                  </div>
                  <div>
                    {label('profession', C.fields.profession)}
                    <select id="c-profession" value={form.profession} onChange={(e) => set('profession', e.target.value as Profession)} className={inputCls('profession')} {...aria('profession')}>
                      <option value="">{C.choose}</option>
                      {PROFESSIONS.map((p) => (
                        <option key={p} value={p}>
                          {C.professions[p]}
                        </option>
                      ))}
                    </select>
                    {err('profession')}
                  </div>
                  {form.profession === 'farmer' && (
                    <>
                      <div>
                        {label('farmType', C.fields.farmType)}
                        <select id="c-farmType" value={form.farmType} onChange={(e) => set('farmType', e.target.value)} className={inputCls('farmType')} {...aria('farmType')}>
                          <option value="">{C.choose}</option>
                          {(Object.keys(C.farmTypes) as (keyof typeof C.farmTypes)[]).map((k) => (
                            <option key={k} value={k}>
                              {C.farmTypes[k]}
                            </option>
                          ))}
                        </select>
                        {err('farmType')}
                      </div>
                      <div>
                        {label('herdSize', C.fields.herdSize)}
                        <input id="c-herdSize" inputMode="numeric" value={form.herdSize} onChange={(e) => set('herdSize', e.target.value)} className={inputCls('herdSize')} dir="ltr" {...aria('herdSize')} />
                        {err('herdSize')}
                      </div>
                    </>
                  )}
                  <div className="sm:col-span-2">
                    {label('subject', C.fields.subject)}
                    <select id="c-subject" value={form.subject} onChange={(e) => set('subject', e.target.value as Subject)} className={inputCls('subject')} {...aria('subject')}>
                      <option value="">{C.choose}</option>
                      {SUBJECTS.map((s) => (
                        <option key={s} value={s}>
                          {C.subjects[s]}
                        </option>
                      ))}
                    </select>
                    {err('subject')}
                  </div>
                  <div className="sm:col-span-2">
                    {label('message', C.fields.message)}
                    <textarea id="c-message" rows={5} value={form.message} onChange={(e) => set('message', e.target.value)} className={inputCls('message')} {...aria('message')} />
                    {err('message')}
                  </div>
                </div>
                <div>
                  <label className="flex items-start gap-3 text-sm">
                    <input type="checkbox" checked={form.consent} onChange={(e) => set('consent', e.target.checked)} className="mt-1 h-4 w-4 accent-[#12B886]" {...aria('consent')} id="c-consent" />
                    <span>{C.fields.consent}</span>
                  </label>
                  {err('consent')}
                </div>
                <button type="submit" className="rounded-full bg-vital px-6 py-3 text-sm font-bold text-navy hover:bg-[#0fd197]">
                  {C.submit}
                </button>
                <p className="text-xs text-muted">{t.disclaimers.form}</p>
              </form>
            )}
          </div>

          <aside>
            <Card className="bg-mist">
              <h2 className="text-lg font-bold">{C.channelsTitle}</h2>
              <ul className="mt-4 space-y-3 text-sm">
                {[
                  { icon: Mail, label: C.fields.email, v: site.contact.email, href: site.contact.email ? `mailto:${site.contact.email}` : null },
                  { icon: MessageCircle, label: 'WhatsApp Business', v: site.contact.whatsapp, href: null },
                  { icon: Linkedin, label: 'LinkedIn', v: site.contact.linkedin, href: site.contact.linkedin },
                ].map(({ icon: Icon, label: l, v, href }) => (
                  <li key={l} className="flex items-center gap-3">
                    <Icon className="h-5 w-5 text-navy" aria-hidden="true" />
                    {href ? (
                      <a href={href} className="font-semibold text-vital-700 underline" target="_blank" rel="noopener noreferrer">
                        {v}
                      </a>
                    ) : (
                      <span className="text-muted">
                        {l} — {v ?? '…'}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-muted">{C.channelsPending}</p>
            </Card>
          </aside>
        </div>
      </Section>
    </>
  );
}
