import { Component, lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react';
import { Box, Info, MousePointer2 } from 'lucide-react';
import { useI18n } from '../../hooks/useI18n';
import DevicePoster from './DevicePoster';
import { webglAvailable } from './webgl';

const ProductViewer = lazy(() => import('./ProductViewer'));

class ViewerBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/**
 * Bloc 3D : affiche d'abord une image fixe légère, puis charge la visionneuse
 * (Three.js, chunk séparé) quand le bloc est visible et que WebGL est disponible.
 * En cas d'échec, l'image fixe reste affichée avec un message.
 */
export default function Viewer3D({ className = '' }: { className?: string }) {
  const { t } = useI18n();
  const V = t.viewer;
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'poster' | 'live' | 'unsupported'>('poster');

  useEffect(() => {
    if (!webglAvailable()) {
      setState('unsupported');
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setState('live');
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = () => setState('live');
        const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback;
        if (ric) ric(start, { timeout: 1200 });
        else window.setTimeout(start, 300);
      },
      { rootMargin: '200px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const poster = (msg?: string) => (
    <div className="relative flex h-full w-full items-center justify-center p-8">
      <DevicePoster label={V.fallbackAlt} />
      {msg && (
        <p role="status" className="absolute inset-x-4 bottom-4 flex items-start gap-2 rounded-xl bg-white/90 px-3 py-2 text-xs text-muted shadow-sm">
          <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {msg}
        </p>
      )}
    </div>
  );

  return (
    <figure className={`flex flex-col ${className}`}>
      <div
        ref={ref}
        id="viewer-3d"
        className="relative aspect-[5/4] w-full overflow-hidden rounded-[2rem] border border-line bg-gradient-to-b from-white via-mist to-glacier shadow-[0_40px_80px_-40px_rgba(11,37,60,0.35)] sm:aspect-[4/3] lg:aspect-[1/1] xl:aspect-[6/5]"
      >
        <div className="pointer-events-none absolute inset-0 bg-grid-light opacity-60" aria-hidden="true" />
        {state === 'unsupported' && poster(V.error)}
        {state === 'poster' && (
          <div className="relative h-full w-full">
            {poster()}
            <span className="sr-only" role="status">
              {V.loading}
            </span>
          </div>
        )}
        {state === 'live' && (
          <ViewerBoundary fallback={poster(V.error)}>
            <Suspense
              fallback={
                <div className="relative h-full w-full">
                  {poster()}
                  <span className="absolute inset-x-0 bottom-5 mx-auto w-max rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-muted shadow-sm" role="status">
                    {V.loading}
                  </span>
                </div>
              }
            >
              <ProductViewer />
            </Suspense>
          </ViewerBoundary>
        )}
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-1 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5 font-medium text-navy">
          <MousePointer2 className="h-3.5 w-3.5 text-vital-700" aria-hidden="true" />
          {V.instruction}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Box className="h-3.5 w-3.5" aria-hidden="true" />
          {V.conceptual}
        </span>
      </figcaption>
    </figure>
  );
}
