import { ArrowRight, Boxes, Building2, Layers, Sprout } from 'lucide-react';
import { ButtonLink, Card, Disclaimer, PageHeader, Section, StatusBadge, usePageMeta } from '../components/ui';
import { useI18n } from '../hooks/useI18n';

const TIER_ICONS = [Sprout, Layers, Building2];

export default function Business() {
  const { t, path } = useI18n();
  const B = t.business;
  usePageMeta(B.title, B.intro);
  return (
    <>
      <PageHeader eyebrow={B.eyebrow} title={B.title} intro={B.intro} />
      <Section tone="light">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {B.pillars.map((p) => (
            <li key={p} className="flex items-center gap-3 rounded-2xl border border-slate-200 p-4">
              <Boxes className="h-5 w-5 shrink-0 text-vital-700" aria-hidden="true" />
              <span className="text-sm font-semibold">{p}</span>
            </li>
          ))}
        </ul>
      </Section>
      <Section title={B.tiersTitle} tone="mist">
        <div className="mb-8">
          <Disclaimer>{B.tiersNote}</Disclaimer>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {B.tiers.map((tier, i) => {
            const Icon = TIER_ICONS[i];
            return (
              <Card key={tier.name} className={`flex flex-col ${i === 1 ? 'ring-2 ring-vital' : ''}`}>
                <Icon className="h-8 w-8 text-vital-700" aria-hidden="true" />
                <h3 className="mt-4 text-xl font-extrabold">{tier.name}</h3>
                <p className="mt-1 text-sm text-muted">{tier.target}</p>
                <div className="mt-4">
                  <StatusBadge status="toVerify" />
                </div>
                <p className="mt-6 flex-1 border-t border-slate-200 pt-4 text-sm font-semibold text-navy">{B.priceLabel}</p>
                <ButtonLink to={path('/contact?subject=quote')} variant={i === 1 ? 'primary' : 'ghost'} icon={ArrowRight} className="mt-5">
                  {B.quote}
                </ButtonLink>
              </Card>
            );
          })}
        </div>
      </Section>
    </>
  );
}
