import { ButtonLink, PageHeader, Section, usePageMeta } from '../components/ui';
import { useI18n } from '../hooks/useI18n';

export default function NotFound() {
  const { t, path } = useI18n();
  usePageMeta(t.common.notFoundTitle);
  return (
    <>
      <PageHeader eyebrow="404" title={t.common.notFoundTitle} intro={t.common.notFoundText} />
      <Section tone="light">
        <ButtonLink to={path()} variant="secondary">
          {t.common.backHome}
        </ButtonLink>
      </Section>
    </>
  );
}
