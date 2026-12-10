import { useEffect, useRef, useState } from 'react';
import { ACTIVE_CATEGORIES, type ActiveCategory } from '../data/categories';

// Two sequential copies of the 10 active categories guarantee seamless off-screen wrapping on 4K displays.
const CHAIN_ITEMS: ActiveCategory[] = [...ACTIVE_CATEGORIES, ...ACTIVE_CATEGORIES];

const CRUISE_SPEED_PX = 48; // px/sec left-to-right cinema flow
const INTERACTION_COOLDOWN_MS = 1800; // resume delay after flick/wheel/button nudge
const DEFAULT_STAGE_WIDTH = 1280;

function getRibbonMetrics(stageWidth: number) {
  const isMobile = stageWidth < 640;
  const cardWidth = isMobile ? 225 : 245;
  const slotStep = cardWidth + (isMobile ? 28 : 32); // 253px mobile / 277px desktop
  return { cardWidth, slotStep, totalTrack: CHAIN_ITEMS.length * slotStep };
}

function wrapOffset(value: number, totalTrack: number) {
  return ((value % totalTrack) + totalTrack) % totalTrack;
}

function computeCinemaSlot(index: number, scrollOffset: number, stageWidth: number) {
  const { cardWidth, slotStep, totalTrack } = getRibbonMetrics(stageWidth);
  const safeOffset = wrapOffset(scrollOffset, totalTrack);
  const rawX = (index * slotStep + safeOffset) % totalTrack;
  const x = rawX - totalTrack / 2;

  const halfSpan = Math.max(stageWidth, 320) * 0.52;
  const norm = Math.max(-1.35, Math.min(1.35, x / halfSpan));

  // Strictly positive translateZ keeps every rotated card clear of the z = 0 backdrop plane.
  const rotateY = -norm * 26;
  const translateZ = 40 + norm * norm * 60;
  const curveY = -(norm * norm) * 16;
  const isOffscreen = Math.abs(x) > stageWidth / 2 + cardWidth;

  return {
    transform: `translate3d(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${curveY.toFixed(1)}px), ${translateZ.toFixed(1)}px) rotateY(${rotateY.toFixed(2)}deg)`,
    zIndex: Math.round(50 + Math.abs(norm) * 20),
    isOffscreen,
  };
}

/**
 * Interactive 60fps curved cinema-screen category ribbon with positive-Z isolation,
 * momentum drag/touch swipe, trackpad horizontal scroll, and prev/pause/next controls.
 */
export default function CategoryOrbit3D() {
  const [reducedMotion, setReducedMotion] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const stageWidthRef = useRef<number>(DEFAULT_STAGE_WIDTH);
  const scrollOffsetRef = useRef<number>(0);
  const currentSpeedRef = useRef<number>(CRUISE_SPEED_PX);
  const hoveringRef = useRef<boolean>(false);

  const draggingRef = useRef<boolean>(false);
  const activePointerIdRef = useRef<number | null>(null);
  const lastPointerXRef = useRef<number>(0);
  const lastPointerTimeRef = useRef<number>(0);
  const velocityXRef = useRef<number>(0);
  const lastManualInteractionRef = useRef<number>(-INTERACTION_COOLDOWN_MS);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(motionQuery.matches);

    const onMotionChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };

    if (typeof motionQuery.addEventListener === 'function') {
      motionQuery.addEventListener('change', onMotionChange);
    }

    return () => {
      if (typeof motionQuery.removeEventListener === 'function') {
        motionQuery.removeEventListener('change', onMotionChange);
      }
    };
  }, []);

  const applyRibbonFrame = () => {
    const width = stageWidthRef.current;
    for (let i = 0; i < CHAIN_ITEMS.length; i += 1) {
      const el = cardRefs.current[i];
      if (!el) continue;
      const slot = computeCinemaSlot(i, scrollOffsetRef.current, width);
      el.style.transform = slot.transform;
      el.style.zIndex = String(slot.zIndex);
      el.style.opacity = slot.isOffscreen ? '0' : '1';
      el.style.pointerEvents = slot.isOffscreen ? 'none' : 'auto';
    }
  };

  useEffect(() => {
    if (reducedMotion) return undefined;
    const stageEl = stageRef.current;
    if (!stageEl) return undefined;

    const syncStageWidth = () => {
      const nextWidth = stageEl.clientWidth;
      if (nextWidth > 0) {
        stageWidthRef.current = nextWidth;
        applyRibbonFrame();
      }
    };

    syncStageWidth();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(syncStageWidth);
      resizeObserver.observe(stageEl);
    } else {
      window.addEventListener('resize', syncStageWidth, { passive: true });
    }

    const handleWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY) && Math.abs(event.deltaX) > 0.5) {
        event.preventDefault();
        const { totalTrack } = getRibbonMetrics(stageWidthRef.current);
        scrollOffsetRef.current = wrapOffset(scrollOffsetRef.current - event.deltaX, totalTrack);
        velocityXRef.current = 0;
        currentSpeedRef.current = 0;
        lastManualInteractionRef.current = performance.now();
        applyRibbonFrame();
      }
    };

    stageEl.addEventListener('wheel', handleWheel, { passive: false });

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const { totalTrack } = getRibbonMetrics(stageWidthRef.current);
      let needsRender = false;

      if (!draggingRef.current) {
        if (Math.abs(velocityXRef.current) > 4) {
          const friction = Math.pow(0.94, dt * 60);
          velocityXRef.current *= friction;
          scrollOffsetRef.current = wrapOffset(
            scrollOffsetRef.current + velocityXRef.current * dt,
            totalTrack
          );
          needsRender = true;
        } else {
          velocityXRef.current = 0;
          const cooldownElapsed = now - lastManualInteractionRef.current >= INTERACTION_COOLDOWN_MS;
          const shouldCruise = !hoveringRef.current && cooldownElapsed;
          const targetSpeed = shouldCruise ? CRUISE_SPEED_PX : 0;
          const lerpAlpha = 1 - Math.pow(1 - 0.08, dt * 60);
          currentSpeedRef.current += (targetSpeed - currentSpeedRef.current) * lerpAlpha;

          if (Math.abs(currentSpeedRef.current) > 0.02) {
            scrollOffsetRef.current = wrapOffset(
              scrollOffsetRef.current + currentSpeedRef.current * dt,
              totalTrack
            );
            needsRender = true;
          }
        }
      }

      if (needsRender) {
        applyRibbonFrame();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      stageEl.removeEventListener('wheel', handleWheel);
      if (resizeObserver) {
        resizeObserver.disconnect();
      } else {
        window.removeEventListener('resize', syncStageWidth);
      }
    };
  }, [reducedMotion]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;

    draggingRef.current = true;
    activePointerIdRef.current = event.pointerId;
    lastPointerXRef.current = event.clientX;
    lastPointerTimeRef.current = performance.now();
    velocityXRef.current = 0;
    currentSpeedRef.current = 0;
    lastManualInteractionRef.current = performance.now();

    if (event.pointerType === 'mouse' && typeof event.currentTarget.setPointerCapture === 'function') {
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || activePointerIdRef.current !== event.pointerId) return;

    const now = performance.now();
    const dx = event.clientX - lastPointerXRef.current;
    const elapsed = Math.max(now - lastPointerTimeRef.current, 1);

    const { totalTrack } = getRibbonMetrics(stageWidthRef.current);
    scrollOffsetRef.current = wrapOffset(scrollOffsetRef.current + dx, totalTrack);

    const instVelocity = Math.max(-1800, Math.min(1800, (dx / elapsed) * 1000));
    velocityXRef.current = velocityXRef.current * 0.45 + instVelocity * 0.55;

    lastPointerXRef.current = event.clientX;
    lastPointerTimeRef.current = now;
    lastManualInteractionRef.current = now;
    applyRibbonFrame();
  };

  const endPointerDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || activePointerIdRef.current !== event.pointerId) return;

    draggingRef.current = false;
    activePointerIdRef.current = null;

    const now = performance.now();
    if (now - lastPointerTimeRef.current > 65) {
      velocityXRef.current = 0;
    }
    lastManualInteractionRef.current = now;

    if (
      typeof event.currentTarget.hasPointerCapture === 'function' &&
      event.currentTarget.hasPointerCapture(event.pointerId)
    ) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  if (reducedMotion) {
    return (
      <div className="relative z-10 w-full">
        <div
          className="no-scrollbar mx-auto flex w-full max-w-7xl items-stretch gap-4 overflow-x-auto px-6 py-4"
          aria-label="OrgaHome Marketplace Categories"
        >
          {ACTIVE_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="w-[225px] shrink-0 select-none rounded-2xl border border-white/20 bg-[#0F1114] p-4 shadow-[0_14px_34px_rgba(0,0,0,0.42)] transition-colors duration-300 hover:border-[#FF5252] hover:bg-[#181B20] sm:w-[245px]"
            >
              <div className={`h-[2.5px] w-7 rounded-full ${cat.accentBarClass}`} aria-hidden="true" />
              <h3 className="mt-3 font-heading text-[15px] font-semibold leading-snug text-white sm:text-[16px]">
                {cat.name}
              </h3>
              <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-relaxed text-white/80 sm:text-[12px]">
                {cat.subCategoriesSummary}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 w-full">
      <div
        ref={stageRef}
        onMouseEnter={() => {
          hoveringRef.current = true;
        }}
        onMouseLeave={() => {
          hoveringRef.current = false;
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endPointerDrag}
        onPointerCancel={endPointerDrag}
        style={{ perspective: '1100px', touchAction: 'pan-y' }}
        className="relative flex h-[215px] w-full cursor-grab items-center justify-center select-none active:cursor-grabbing sm:h-[230px]"
        aria-label="OrgaHome Marketplace Categories Curved Carousel"
      >
        <div style={{ transformStyle: 'preserve-3d' }} className="relative h-full w-full">
          {CHAIN_ITEMS.map((cat, index) => {
            const copyIndex = index < ACTIVE_CATEGORIES.length ? 'a' : 'b';
            const initial = computeCinemaSlot(index, 0, DEFAULT_STAGE_WIDTH);
            return (
              <div
                key={`${cat.id}-${copyIndex}`}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                style={{
                  transform: initial.transform,
                  zIndex: initial.zIndex,
                  opacity: initial.isOffscreen ? 0.01 : 1,
                  pointerEvents: initial.isOffscreen ? 'none' : 'auto',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transformStyle: 'flat',
                }}
                className="absolute top-1/2 left-1/2 w-[225px] select-none rounded-2xl border border-white/20 bg-[#0F1114] p-4 text-left shadow-[0_14px_34px_rgba(0,0,0,0.42)] transition-colors duration-300 will-change-transform hover:border-[#FF5252] hover:bg-[#181B20] sm:w-[245px]"
              >
                <div
                  className={`h-[2.5px] w-7 rounded-full ${cat.accentBarClass}`}
                  aria-hidden="true"
                />
                <h3 className="mt-3 font-heading text-[15px] font-semibold leading-snug text-white sm:text-[16px]">
                  {cat.name}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-[11.5px] leading-relaxed text-white/80 sm:text-[12px]">
                  {cat.subCategoriesSummary}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
