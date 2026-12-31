import React, { Component, Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { HERO_LOGO_CONFIG, UI_LABELS } from '../../data/siteContent';
import { useLanguage } from '../../context/LanguageContext';

const LazySaurdot3DScene = lazy(() => import('./Saurdot3DScene'));

class CanvasErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

/**
 * Checks whether hardware-accelerated WebGL is available.
 * Returns false if WebGL is unsupported or backed by a slow CPU software rasterizer
 * (such as SwiftShader, llvmpipe, or Basic Render Driver), preventing multi-second CPU stalls.
 */
function canUseHardwareWebGL(): boolean {
  if (typeof window === 'undefined' || typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      (canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) as WebGLRenderingContext | null) ||
      (canvas.getContext('webgl', { failIfMajorPerformanceCaveat: true }) as WebGLRenderingContext | null);
    if (!gl) return false;

    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = dbg
      ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || '')
      : String(gl.getParameter(gl.RENDERER) || '');

    const loseExt = gl.getExtension('WEBGL_lose_context');
    loseExt?.loseContext();

    if (/swiftshader|llvmpipe|software|basic render/i.test(renderer)) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

const HeroStaticFallback: React.FC<{ hidden?: boolean }> = ({ hidden = false }) => (
  <div
    aria-hidden={hidden}
    className={`pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6 transition-opacity duration-500 ${
      hidden ? 'opacity-0' : 'opacity-100'
    }`}
  >
    <img
      src={HERO_LOGO_CONFIG.fallbackLogoSrc}
      alt="SAURDOT Satahi Saoloan"
      width={720}
      height={720}
      decoding="async"
      className="max-h-[68vh] w-auto max-w-[82vw] select-none object-contain drop-shadow-[0_18px_32px_rgba(20,10,12,0.38)]"
    />
  </div>
);

export const Saurdot3DHero: React.FC<{ onScrollDown?: () => void }> = ({ onScrollDown }) => {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);

  const [shouldMount3D, setShouldMount3D] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [forceStatic, setForceStatic] = useState(false);
  const [inView, setInView] = useState(true);
  const [pageVisible, setPageVisible] = useState(true);
  const [maxDpr, setMaxDpr] = useState(1.5);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  const handleSceneReady = useCallback(() => setSceneReady(true), []);
  const handleSceneFallback = useCallback(() => {
    setForceStatic(true);
    setSceneReady(false);
  }, []);

  // Respect prefers-reduced-motion, detect hardware WebGL, cap DPR, and defer 3D mount until after initial paint
  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches || !canUseHardwareWebGL()) {
      setForceStatic(true);
      return;
    }

    const updateViewportFlags = () => {
      const isNarrowMobile = window.innerWidth < 768;
      const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
      const isPortraitTouch = navigator.maxTouchPoints > 0 && window.innerHeight > window.innerWidth;
      setMaxDpr(isNarrowMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
      // Detects mobile phones even when "Desktop site" mode fakes a wide viewport, without affecting PC
      setIsTouchDevice(isCoarsePointer || isPortraitTouch || isNarrowMobile);
    };
    updateViewportFlags();
    window.addEventListener('resize', updateViewportFlags, { passive: true });

    let cancelled = false;
    let idleId: number | undefined;
    let timerId: number | undefined;

    const scheduleMount = () => {
      if ('requestIdleCallback' in window) {
        idleId = window.requestIdleCallback(
          () => {
            if (!cancelled) setShouldMount3D(true);
          },
          { timeout: 1000 }
        );
      } else {
        timerId = setTimeout(() => {
          if (!cancelled) setShouldMount3D(true);
        }, 280) as unknown as number;
      }
    };

    // Wait until after first paint so FCP and LCP complete unblocked
    const rafId = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(scheduleMount);
    });

    const onMotionChange = (e: MediaQueryListEvent) => {
      if (e.matches) setForceStatic(true);
    };
    motionQuery.addEventListener('change', onMotionChange);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      if (idleId !== undefined && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId);
      }
      if (timerId !== undefined) clearTimeout(timerId);
      window.removeEventListener('resize', updateViewportFlags);
      motionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  // Pause WebGL requestAnimationFrame when hero is scrolled out of view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pause WebGL requestAnimationFrame when browser tab is hidden
  useEffect(() => {
    const onVisibility = () => setPageVisible(!document.hidden);
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const show3D = shouldMount3D && !forceStatic;
  const isLoopActive = show3D && inView && pageVisible;

  return (
    <section
      ref={sectionRef}
      className="relative flex h-[100svh] min-h-[540px] w-full items-center justify-center overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 50% 48%, #f2e4d3 0%, #dfb89b 28%, #b34946 66%, #7d2224 100%)',
      }}
      aria-label="Saurdot 3D Hero"
    >
      {/* Accessible primary page heading (preserves 100vh visual 3D logo design) */}
      <h1 className="sr-only">
        SAURDOT — Satahi Saoloan | Komunitas Sosial dan Pendidikan Pemuda
      </h1>

      {/* Batak Gorga accents — center ornament is the LCP image */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src="/media/Gorga/processed/gorga-05-simetris-cream.svg"
          alt=""
          width={1210}
          height={1713}
          fetchPriority="high"
          decoding="sync"
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 h-[88vh] w-auto -translate-x-1/2 -translate-y-1/2 object-contain opacity-[0.24]"
        />
        <img
          src="/media/Gorga/processed/gorga-01-lineart-gold.svg"
          alt=""
          width={736}
          height={1042}
          decoding="async"
          aria-hidden="true"
          className="absolute -left-16 top-1/2 hidden h-[85vh] w-auto -translate-y-1/2 object-contain opacity-[0.34] md:block"
        />
        <img
          src="/media/Gorga/processed/gorga-01-lineart-gold.svg"
          alt=""
          width={736}
          height={1042}
          decoding="async"
          aria-hidden="true"
          className="absolute -right-16 top-1/2 hidden h-[85vh] w-auto -translate-y-1/2 -scale-x-100 object-contain opacity-[0.34] md:block"
        />
      </div>

      {/* Instant Static Logo Fallback (fades out seamlessly once 3D mesh finishes extruding) */}
      <HeroStaticFallback hidden={show3D && sceneReady} />

      {/* Deferred Interactive 3D Canvas */}
      {show3D && (
        <div className="relative z-10 h-full w-full cursor-grab active:cursor-grabbing">
          <CanvasErrorBoundary fallback={<HeroStaticFallback />}>
            <Suspense fallback={null}>
              <LazySaurdot3DScene
                isActive={isLoopActive}
                maxDpr={maxDpr}
                onReady={handleSceneReady}
                onFallback={handleSceneFallback}
              />
            </Suspense>
          </CanvasErrorBoundary>
        </div>
      )}

      {/* Subtle scroll cue — raised on touch/mobile (including Desktop Site mode on phones) without affecting PC */}
      <button
        type="button"
        onClick={onScrollDown}
        className={`group absolute left-1/2 z-20 flex -translate-x-1/2 flex-col items-center gap-1 whitespace-nowrap rounded-full bg-[#1a0c0e]/55 px-4 py-1.5 text-[#f5efe6] shadow-lg backdrop-blur-sm transition hover:bg-[#1a0c0e]/75 ${
          isTouchDevice ? 'bottom-24' : 'bottom-7'
        }`}
        aria-label={t(UI_LABELS.hero.scrollHint)}
      >
        <span className="font-mono-editorial text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.22em]">
          {show3D && sceneReady ? t(UI_LABELS.hero.dragHint) : t(UI_LABELS.hero.scrollHint)}
        </span>
        <ChevronDown className="h-4 w-4 animate-bounce text-[#f5efe6]" />
      </button>
    </section>
  );
};
