import { FlaskConical } from 'lucide-react';
import AnimatedCounter from './AnimatedCounter';
import { Gate, StatusBadge } from './ui';
import { keyFigures } from '../data/content';
import { useI18n } from '../hooks/useI18n';

export default function KeyFigures({ dark = false }: { dark?: boolean }) {
  const { t } = useI18n();
  const box = dark ? 'border-white/10 bg-white/5' : 'border-slate-200 bg-white';
  const label = dark ? 'text-white/70' : 'text-muted';
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {keyFigures.map((f) => (
        <Gate key={f.id} status={f.status}>
          <div className={`rounded-2xl border p-6 ${box}`}>
            <p className={`text-4xl font-extrabold sm:text-5xl ${dark ? 'text-vital' : 'text-vital-700'}`}>
              <AnimatedCounter value={f.value} />
            </p>
            <p className={`mt-2 text-sm leading-snug ${label}`}>{t.home.figures[f.id]}</p>
            <div className="mt-3">
              <StatusBadge status={f.status} />
            </div>
          </div>
        </Gate>
      ))}
      <div className={`rounded-2xl border p-6 ${box}`}>
        <FlaskConical className={`h-11 w-11 ${dark ? 'text-solar' : 'text-solar-800'}`} aria-hidden="true" />
        <p className={`mt-3 text-sm font-semibold leading-snug ${dark ? 'text-white' : 'text-navy'}`}>{t.home.figures.prototype}</p>
        <div className="mt-3">
          <StatusBadge status="confirmed" />
        </div>
      </div>
    </div>
  );
}
