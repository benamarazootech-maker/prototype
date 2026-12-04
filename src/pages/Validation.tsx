import { Camera, ClipboardCheck, Eye, FlaskConical, Handshake, ImageOff, Target } from 'lucide-react';
import KeyFigures from '../components/KeyFigures';
import { Card, Disclaimer, PageHeader, PhotoImg, Section, usePageMeta } from '../components/ui';
import { useI18n } from '../hooks/useI18n';

const FIELD_GALLERY = [
  ['field-install-farmer', 'installFarmer'],
  ['field-cow-side', 'cowSide'],
  ['field-holstein-back-tall', 'holsteinBack'],
  ['field-device-closeup', 'device'],
  ['field-app', 'app'],
  ['field-farm', 'farm'],
] as const;

const CAT_ICONS = [FlaskConical, Eye, Handshake, Target, ClipboardCheck];

export default function Validation() {
  const { t } = useI18n();
  const V = t.validation;
  usePageMeta(V.title, V.intro);
  return (
    <>
      <PageHeader eyebrow={V.eyebrow} title={V.title} intro={V.intro} photo={{ name: 'field-install-holstein', alt: t.photos.install }} />
      <Section tone="light">
        <KeyFigures />
        <p className="mt-4 text-sm text-muted">{V.figuresNote}</p>
        <div className="mt-6">
          <Disclaimer>{V.notClients}</Disclaimer>
        </div>
      </Section>
      <Section title={V.categoriesTitle} tone="mist">
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
          {V.categories.map((c, i) => {
            const Icon = CAT_ICONS[i];
            return (
              <li key={c.title}>
                <Card className="h-full">
                  <Icon className="h-6 w-6 text-vital-700" aria-hidden="true" />
                  <h3 className="mt-3 font-bold">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{c.text}</p>
                </Card>
              </li>
            );
          })}
        </ul>
      </Section>
      <Section id="gallery" title={V.galleryTitle} intro={V.galleryIntro} tone="light">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FIELD_GALLERY.map(([name, key]) => (
            <li key={name}>
              <figure>
                <a href={`/images/photos/${name}-1600.webp`} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-2xl bg-mist ring-1 ring-line">
                  <PhotoImg
                    photo={{ name, alt: t.photos[key] }}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className={`aspect-[4/3] w-full ${name === 'field-app' ? '!object-contain' : ''}`}
                  />
                </a>
                <figcaption className="mt-2 text-xs leading-relaxed text-muted">{t.photos[key]}</figcaption>
              </figure>
            </li>
          ))}
          {V.gallerySlots.slice(2).map((s, i) => (
            <li key={s} className="flex aspect-[4/3] flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-300 bg-mist p-6 text-center">
              {i % 2 ? <ImageOff className="h-8 w-8 text-slate-400" aria-hidden="true" /> : <Camera className="h-8 w-8 text-slate-400" aria-hidden="true" />}
              <p className="mt-3 font-semibold">{s}</p>
              <p className="mt-1 text-xs text-muted">{V.galleryEmpty}</p>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
