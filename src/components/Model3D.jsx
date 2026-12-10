import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

let modelViewerPromise = null;
function loadModelViewer() {
  if (!modelViewerPromise) {
    modelViewerPromise = import('@google/model-viewer');
  }
  return modelViewerPromise;
}

/**
 * Lazy-loaded @google/model-viewer wrapper with:
 * - IntersectionObserver (loads only near viewport, never blocks Intro)
 * - Gold shimmer skeleton + poster while loading
 * - Graceful transparent PNG fallback if .glb is missing/fails or device is low-end
 * - Respects prefers-reduced-motion (disables auto-rotate)
 */
export default function Model3D({
  src,
  poster,
  fallbackSrc,
  alt,
  className = 'w-full h-56',
  shadowIntensity = '1',
  exposure = '1.1',
  cameraOrbit = '0deg 75deg 105%',
  eager = false,
}) {
  const containerRef = useRef(null);
  const viewerRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const [inView, setInView] = useState(eager);
  const [viewerDefined, setViewerDefined] = useState(false);
  const [modelLoaded, setModelLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Detect very low-end devices (<= 1GB RAM) and prefer lightweight PNG fallback
  const isLowEndDevice =
    typeof navigator !== 'undefined' &&
    typeof navigator.deviceMemory === 'number' &&
    navigator.deviceMemory <= 1;

  useEffect(() => {
    if (eager || inView || isLowEndDevice) return;
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '220px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [eager, inView, isLowEndDevice]);

  useEffect(() => {
    if (!inView || isLowEndDevice || hasError) return;
    let mounted = true;
    loadModelViewer()
      .then(() => {
        if (mounted) setViewerDefined(true);
      })
      .catch(() => {
        if (mounted) setHasError(true);
      });
    return () => {
      mounted = false;
    };
  }, [inView, isLowEndDevice, hasError]);

  useEffect(() => {
    const el = viewerRef.current;
    if (!el || !viewerDefined) return;

    const handleLoad = () => setModelLoaded(true);
    const handleError = () => setHasError(true);

    el.addEventListener('load', handleLoad);
    el.addEventListener('error', handleError);
    return () => {
      el.removeEventListener('load', handleLoad);
      el.removeEventListener('error', handleError);
    };
  }, [viewerDefined]);

  if (hasError || isLowEndDevice) {
    return (
      <div
        ref={containerRef}
        className={`relative flex items-center justify-center ${className}`}
      >
        <img
          src={fallbackSrc || poster}
          alt={alt}
          loading="lazy"
          className={`max-h-full max-w-full object-contain drop-shadow-[0_10px_24px_rgba(212,168,75,0.35)] ${
            prefersReduced ? '' : 'animate-gentle-float'
          }`}
        />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative flex items-center justify-center ${className}`}
    >
      {/* Gold shimmer loading skeleton + poster */}
      {!modelLoaded && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-36 h-36 rounded-full bg-gradient-to-tr from-gold/10 via-gold/25 to-gold/10 animate-pulse flex items-center justify-center p-4">
            {poster && (
              <img
                src={poster}
                alt={alt}
                loading="lazy"
                className="max-h-full max-w-full object-contain opacity-80"
              />
            )}
          </div>
        </div>
      )}

      {viewerDefined && (
        <model-viewer
          ref={viewerRef}
          src={src}
          poster={poster}
          alt={alt}
          loading="lazy"
          reveal="auto"
          camera-controls=""
          disable-zoom=""
          touch-action="pan-y"
          auto-rotate={prefersReduced ? undefined : ''}
          rotation-per-second="18deg"
          shadow-intensity={shadowIntensity}
          exposure={exposure}
          environment-image="neutral"
          camera-orbit={cameraOrbit}
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: 'transparent',
            opacity: modelLoaded ? 1 : 0,
            transition: 'opacity 0.5s ease',
          }}
        />
      )}
    </div>
  );
}
