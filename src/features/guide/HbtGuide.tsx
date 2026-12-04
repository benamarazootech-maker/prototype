import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircleQuestion, Send, X } from 'lucide-react';
import { useI18n } from '../../hooks/useI18n';

/**
 * HBT Guide — assistant de navigation 100 % local.
 * Recherche par mots-clés dans les réponses publiques de la FAQ.
 * Aucune API, aucun service tiers, aucune donnée envoyée ou conservée.
 */
const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[ً-ْ]/g, '')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ');

const STOP = new Set(['le', 'la', 'les', 'de', 'des', 'du', 'un', 'une', 'est', 'il', 'et', 'a', 'the', 'is', 'of', 'to', 'and', 'an', 'it', 'how', 'what', 'comment', 'quel', 'quels', 'quelle', 'ce', 'que', 'qu', 'هل', 'ما', 'كيف', 'من', 'في', 'هو', 'على']);

const tokens = (s: string) => normalize(s).split(/\s+/).filter((w) => w.length > 1 && !STOP.has(w));

interface Msg {
  from: 'user' | 'bot';
  text: string;
  link?: boolean;
}

export default function HbtGuide() {
  const { t, path } = useI18n();
  const g = t.faq.guide;
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMsgs([{ from: 'bot', text: g.hello }]);
  }, [g.hello]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight });
  }, [msgs]);

  const answer = (q: string): Msg => {
    const qn = normalize(q);
    if (g.vetKeywords.some((k) => qn.includes(normalize(k)))) return { from: 'bot', text: g.vet };
    const qt = tokens(q);
    let best = { score: 0, a: '' };
    t.faq.items.forEach((item) => {
      const hay = new Set(tokens(`${item.q} ${item.q} ${item.a}`));
      const score = qt.reduce((s, w) => s + (hay.has(w) ? 1 : [...hay].some((h) => h.length > 4 && (h.startsWith(w) || w.startsWith(h))) ? 0.5 : 0), 0);
      if (score > best.score) best = { score, a: item.a };
    });
    return best.score >= 1 ? { from: 'bot', text: best.a, link: true } : { from: 'bot', text: g.fallback, link: true };
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const q = input.trim();
    if (!q) return;
    setMsgs((m) => [...m, { from: 'user', text: q }, answer(q)]);
    setInput('');
  };

  return (
    <div className="fixed bottom-4 end-4 z-50 print:hidden">
      {open && (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="hbt-guide-title"
          className="mb-3 flex h-[min(32rem,75vh)] w-[min(22rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl"
        >
          <div className="flex items-start justify-between gap-3 bg-navy px-4 py-3 text-white">
            <div>
              <p id="hbt-guide-title" className="font-bold">
                {g.title}
              </p>
              <p className="mt-0.5 text-xs leading-snug text-white/70">{g.intro}</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="rounded-lg p-1.5 hover:bg-white/10" aria-label={g.close}>
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-mist p-4" aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${m.from === 'user' ? 'bg-navy text-white' : 'border border-slate-200 bg-white text-navy'}`}>
                  {m.text}
                  {m.link && (
                    <Link to={path('/faq')} onClick={() => setOpen(false)} className="mt-2 block text-xs font-semibold text-vital-700 underline">
                      {g.seeAlso}
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
          <form onSubmit={submit} className="flex gap-2 border-t border-slate-200 p-3">
            <label htmlFor="hbt-guide-input" className="sr-only">
              {g.placeholder}
            </label>
            <input
              id="hbt-guide-input"
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={g.placeholder}
              autoComplete="off"
              maxLength={200}
              className="min-w-0 flex-1 rounded-full border border-slate-300 px-4 py-2 text-sm focus:border-vital focus:outline-none"
            />
            <button type="submit" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-vital text-navy hover:bg-[#0fd197]" aria-label={g.send}>
              <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="inline-flex items-center gap-2 rounded-full bg-navy px-4 py-3 text-sm font-semibold text-white shadow-lg ring-2 ring-vital/40 hover:bg-navy-700"
        >
          <MessageCircleQuestion className="h-5 w-5 text-vital" aria-hidden="true" />
          <span>{open ? g.close : g.title}</span>
        </button>
      </div>
    </div>
  );
}
