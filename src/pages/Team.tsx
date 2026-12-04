import { Linkedin } from 'lucide-react';
import { PageHeader, Section, StatusBadge, usePageMeta } from '../components/ui';
import { team } from '../data/content';
import { useI18n } from '../hooks/useI18n';

export default function Team() {
  const { t } = useI18n();
  const T = t.team;
  usePageMeta(T.title, T.intro);
  return (
    <>
      <PageHeader eyebrow={T.eyebrow} title={T.title} intro={T.intro} />
      <Section tone="light">
        <ul className="grid gap-6 md:grid-cols-3">
          {team.map((m) => {
            const info = T.members[m.id as keyof typeof T.members];
            return (
              <li key={m.id} className="overflow-hidden rounded-3xl border border-slate-200 bg-white">
                <div className="relative flex aspect-[4/3] items-center justify-center bg-glacier bg-grid-light">
                  {m.photo ? (
                    <img src={m.photo} alt={m.name} className="h-full w-full object-cover" loading="lazy" />
                  ) : (
                    <div className="text-center">
                      <span className="inline-flex h-24 w-24 items-center justify-center rounded-full bg-vital/15 text-3xl font-extrabold text-vital-700 ring-2 ring-vital/40" dir="ltr">
                        {m.initials}
                      </span>
                      <p className="mt-3 text-xs text-muted">{T.photoPlaceholder}</p>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h2 className="text-xl font-extrabold" dir="ltr">
                    {m.name}
                  </h2>
                  <p className="mt-1 font-semibold text-vital-700">{info.role}</p>
                  <p className="mt-2 text-sm text-muted">{info.title}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {info.domains.map((d) => (
                      <li key={d} className="rounded-full bg-mist px-2.5 py-1 text-xs font-medium">
                        {d}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                    {m.roleStatus !== 'confirmed' ? <span className="text-xs text-muted">{T.roleToConfirm}</span> : <span />}
                    <StatusBadge status={m.roleStatus} />
                  </div>
                  {m.linkedin ? (
                    <a href={m.linkedin} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-vital-700">
                      <Linkedin className="h-4 w-4" aria-hidden="true" /> LinkedIn
                      <span className="sr-only">({t.common.externalLink})</span>
                    </a>
                  ) : (
                    <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-muted">
                      <Linkedin className="h-4 w-4" aria-hidden="true" /> {T.linkedinPending}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </Section>
    </>
  );
}
