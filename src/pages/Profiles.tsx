import { useState } from 'react';
import { ArrowRight, Briefcase, CheckCircle2, GraduationCap, Stethoscope, Tractor, Truck, type LucideIcon } from 'lucide-react';
import { ButtonLink, PageHeader, Section, usePageMeta } from '../components/ui';
import { useI18n } from '../hooks/useI18n';

type ProfileId = 'farmer' | 'vet' | 'investor' | 'distributor' | 'researcher';
const PROFILES: { id: ProfileId; icon: LucideIcon; subject: string; to?: string }[] = [
  { id: 'farmer', icon: Tractor, subject: 'demo' },
  { id: 'vet', icon: Stethoscope, subject: 'research' },
  { id: 'investor', icon: Briefcase, subject: 'investment', to: '/investors' },
  { id: 'distributor', icon: Truck, subject: 'distribution' },
  { id: 'researcher', icon: GraduationCap, subject: 'research' },
];

export default function Profiles() {
  const { t, path } = useI18n();
  const P = t.profiles;
  usePageMeta(P.title, P.intro);
  const [active, setActive] = useState<ProfileId>('farmer');
  const current = PROFILES.find((p) => p.id === active)!;
  const data = P.list[active];
  const Icon = current.icon;

  return (
    <>
      <PageHeader eyebrow={P.eyebrow} title={P.title} intro={P.intro} photo={{ name: 'field-holstein-back', alt: t.photos.holsteinBack }} />
      <Section tone="light">
        <div role="tablist" aria-label={P.eyebrow} className="flex flex-wrap gap-2">
          {PROFILES.map((p) => {
            const I = p.icon;
            const on = p.id === active;
            return (
              <button
                key={p.id}
                role="tab"
                id={`tab-${p.id}`}
                aria-selected={on}
                aria-controls="profile-panel"
                onClick={() => setActive(p.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold ring-1 transition-colors ${on ? 'bg-navy text-white ring-navy' : 'bg-white ring-slate-300 hover:ring-navy/40'}`}
              >
                <I className={`h-4 w-4 ${on ? 'text-vital' : 'text-navy'}`} aria-hidden="true" />
                {P.list[p.id].label}
              </button>
            );
          })}
        </div>

        <div id="profile-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="mt-8 grid gap-8 rounded-3xl bg-mist p-6 sm:p-10 lg:grid-cols-3">
          <div>
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-navy">
              <Icon className="h-8 w-8 text-vital" aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-2xl font-extrabold">{data.label}</h2>
            <p className="mt-3 text-sm text-muted">{P.potentialNote}</p>
          </div>
          <ul className="space-y-3 lg:col-span-2">
            {data.points.map((pt) => (
              <li key={pt} className="flex items-start gap-3 rounded-xl bg-white p-4 ring-1 ring-slate-200">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-vital-700" aria-hidden="true" />
                <span className="font-medium">{pt}</span>
              </li>
            ))}
            <li className="pt-3">
              <ButtonLink to={path(current.to ?? `/contact?subject=${current.subject}&profile=${active}`)} variant="secondary" icon={ArrowRight}>
                {data.cta}
              </ButtonLink>
            </li>
          </ul>
        </div>
      </Section>
    </>
  );
}
