import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Maximize2, Minimize2, Minus, Pause, Play, Plus, RotateCcw, X } from 'lucide-react';
import { useI18n } from '../../hooks/useI18n';
import { createViewer, type HotspotId, type ScreenHotspot, type ViewerApi, type ViewMode } from './scene';

/** Visionneuse 3D interactive (chargée à la demande). Lève une erreur si WebGL échoue → ErrorBoundary. */
export default function ProductViewer() {
  const { t } = useI18n();
  const V = t.viewer;
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const apiRef = useRef<ViewerApi | null>(null);
  const [mode, setMode] = useState<ViewMode>('product');
  const reduced = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const [auto, setAuto] = useState(!reduced);
  const [spots, setSpots] = useState<ScreenHotspot[]>([]);
  const [open, setOpen] = useState<HotspotId | null>(null);
  const [isFull, setIsFull] = useState(false);
  const [initError, setInitError] = useState<Error | null>(null);

  if (initError) throw initError;

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    let api: ViewerApi;
    try {
      api = createViewer(canvas, stage, { reducedMotion: !!reduced, onHotspots: setSpots });
    } catch (e) {
      setInitError(e instanceof Error ? e : new Error('WebGL'));
      return;
    }
    apiRef.current = api;
    const ro = new ResizeObserver(() => api.resize());
    ro.observe(stage);
    const io = new IntersectionObserver(([entry]) => api.setActive(entry.isIntersecting && !document.hidden), { threshold: 0.05 });
    io.observe(stage);
    const onVis = () => api.setActive(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    const onLost = (e: Event) => {
      e.preventDefault();
      setInitError(new Error('WebGL context lost'));
    };
    canvas.addEventListener('webglcontextlost', onLost);
    return () => {
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      canvas.removeEventListener('webglcontextlost', onLost);
      api.dispose();
      apiRef.current = null;
    };
  }, [reduced]);

  useEffect(() => apiRef.current?.setAutoRotate(auto), [auto]);
  useEffect(() => {
    apiRef.current?.setMode(mode);
    setOpen(null);
  }, [mode]);

  useEffect(() => {
    const onFs = () => setIsFull(document.fullscreenElement === wrapRef.current);
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  const toggleFull = useCallback(() => {
    const el = wrapRef.current;
    if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else if (el.requestFullscreen) void el.requestFullscreen().catch(() => undefined);
  }, []);

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const api = apiRef.current;
    if (!api) return;
    const map: Record<string, () => void> = {
      ArrowLeft: () => api.rotate(-0.18),
      ArrowRight: () => api.rotate(0.18),
      ArrowUp: () => api.rotate(0, -0.12),
      ArrowDown: () => api.rotate(0, 0.12),
      '+': () => api.zoom(0.85),
      '=': () => api.zoom(0.85),
      '-': () => api.zoom(1.18),
      '0': () => api.reset(),
    };
    if (map[e.key]) {
      e.preventDefault();
      setAuto(false);
      map[e.key]();
    }
  };

  const btn =
    'inline-flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white/90 text-navy shadow-sm backdrop-blur transition-colors hover:bg-white hover:text-vital-700';
  const fsSupported = typeof document !== 'undefined' && !!document.fullscreenEnabled;
  const openSpot = spots.find((s) => s.id === open);

  return (
    <div ref={wrapRef} className={`relative flex h-full w-full flex-col ${isFull ? 'bg-glacier' : ''}`}>
      {/* modes */}
      <div className="absolute start-3 top-3 z-20 inline-flex rounded-full border border-line bg-white/90 p-1 shadow-sm backdrop-blur" role="group" aria-label={V.viewMode}>
        {(['product', 'animal'] as const).map((m) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => setMode(m)}
            className={`min-h-9 rounded-full px-3.5 text-xs font-bold transition-colors ${mode === m ? 'bg-navy text-white' : 'text-navy hover:bg-glacier'}`}
          >
            {m === 'product' ? V.product : V.animal}
          </button>
        ))}
      </div>

      <div
        ref={stageRef}
        tabIndex={0}
        role="application"
        aria-roledescription="3D"
        aria-label={`${V.canvasLabel}. ${V.keyboardHint}`}
        onKeyDown={onKey}
        onPointerDown={() => setAuto(false)}
        className="relative min-h-0 flex-1 cursor-grab touch-none rounded-[inherit] active:cursor-grabbing"
      >
        <canvas ref={canvasRef} className="block h-full w-full" />
        {/* hotspots */}
        <ul aria-label={V.hotspotsLabel} className="pointer-events-none absolute inset-0">
          {spots.map((s) => (
            <li key={s.id} className="absolute" style={{ left: s.x, top: s.y, display: s.visible ? 'block' : 'none' }} dir="ltr">
              <button
                type="button"
                aria-expanded={open === s.id}
                aria-label={V.hotspots[s.id].title}
                onClick={() => setOpen(open === s.id ? null : s.id)}
                className="pointer-events-auto relative -ms-3.5 -mt-3.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/95 shadow-md ring-2 ring-vital transition-transform hover:scale-110"
              >
                <span className={`h-2.5 w-2.5 rounded-full ${open === s.id ? 'bg-solar' : 'bg-vital'}`} />
              </button>
            </li>
          ))}
        </ul>
        {openSpot && (
          <div
            role="dialog"
            aria-label={V.hotspots[openSpot.id].title}
            className="absolute z-30 w-64 max-w-[80%] rounded-2xl border border-line bg-white p-4 text-start shadow-xl"
            style={{
              left: Math.min(Math.max(openSpot.x - 128, 8), (stageRef.current?.clientWidth ?? 300) - 264),
              top: Math.max(openSpot.y + 20, 8),
            }}
          >
            <div className="flex items-start justify-between gap-2">
              <p className="font-bold text-navy">{V.hotspots[openSpot.id].title}</p>
              <button type="button" onClick={() => setOpen(null)} aria-label={V.close} className="-me-1 -mt-1 rounded-full p-1 text-muted hover:bg-glacier">
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{V.hotspots[openSpot.id].text}</p>
          </div>
        )}
      </div>

      {/* commandes */}
      <div className="absolute bottom-3 end-3 z-20 flex flex-wrap justify-end gap-2">
        <button type="button" className={btn} onClick={() => setAuto((a) => !a)} aria-label={auto ? V.autorotateOff : V.autorotateOn} title={auto ? V.autorotateOff : V.autorotateOn}>
          {auto ? <Pause className="h-4 w-4" aria-hidden="true" /> : <Play className="h-4 w-4" aria-hidden="true" />}
        </button>
        <button type="button" className={btn} onClick={() => apiRef.current?.zoom(0.85)} aria-label={V.zoomIn} title={V.zoomIn}>
          <Plus className="h-4 w-4" aria-hidden="true" />
        </button>
        <button type="button" className={btn} onClick={() => apiRef.current?.zoom(1.18)} aria-label={V.zoomOut} title={V.zoomOut}>
          <Minus className="h-4 w-4" aria-hidden="true" />
        </button>
        <button type="button" className={btn} onClick={() => apiRef.current?.reset()} aria-label={V.reset} title={V.reset}>
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
        </button>
        {fsSupported && (
          <button type="button" className={btn} onClick={toggleFull} aria-label={isFull ? V.exitFullscreen : V.fullscreen} title={isFull ? V.exitFullscreen : V.fullscreen}>
            {isFull ? <Minimize2 className="h-4 w-4" aria-hidden="true" /> : <Maximize2 className="h-4 w-4" aria-hidden="true" />}
          </button>
        )}
      </div>
    </div>
  );
}
