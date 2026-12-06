import { useEffect, useRef, useState, type RefObject } from 'react';
import type { OrbitCardItem } from '../types/problemOptionB.types';
import type { OrbitGeometry } from './useOrbitGeometry';

/** Full clockwise editorial cycle duration (32s, within spec 28s–36s) */
export const ORBIT_CYCLE_MS = 32_000;

const DEG_TO_RAD = Math.PI / 180;
const BASE_ANGLE_RAD = 35 * DEG_TO_RAD;
const STATIC_PRIMARY_ANGLES_RAD = [
  35 * DEG_TO_RAD,
  90 * DEG_TO_RAD,
  145 * DEG_TO_RAD,
] as const;
const STATIC_SECONDARY_ANGLES_RAD = [
  215 * DEG_TO_RAD,
  270 * DEG_TO_RAD,
  325 * DEG_TO_RAD,
] as const;

const MAX_FRAME_DELTA_MS = 64;

export interface UseOrbitMotionOptions {
  readonly sectionRef: RefObject<HTMLElement | null>;
  readonly cardRefs: RefObject<(HTMLDivElement | null)[]>;
  readonly labelRefs: RefObject<(HTMLDivElement | null)[]>;
  readonly items: readonly OrbitCardItem[];
  readonly geometry: OrbitGeometry;
  readonly isDesktop: boolean;
  readonly prefersReducedMotion: boolean;
  readonly isManuallyPaused: boolean;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function applyOrbitPositions(
  items: readonly OrbitCardItem[],
  geometry: OrbitGeometry,
  elapsedMs: number,
  isStaticReducedMotion: boolean,
  cardNodes: readonly (HTMLDivElement | null)[],
  labelNodes: readonly (HTMLDivElement | null)[],
): void {
  const total = items.length;
  if (total === 0 || !geometry.isReady) {
    return;
  }

  let primarySlot = 0;
  let secondarySlot = 0;
  const angleStep = (2 * Math.PI) / total;
  const cycleRadians = (elapsedMs / ORBIT_CYCLE_MS) * 2 * Math.PI;

  for (let index = 0; index < total; index += 1) {
    const item = items[index];
    const cardEl = cardNodes[index];
    const labelEl = labelNodes[index];

    if (!item || !cardEl) {
      continue;
    }

    let theta: number;
    let scale: number;
    let cardOpacity: number;
    let labelOpacity: number;
    let zIndex: string;

    if (isStaticReducedMotion) {
      if (item.priority === 'primary') {
        const angleIndex = Math.min(
          primarySlot,
          STATIC_PRIMARY_ANGLES_RAD.length - 1,
        );
        theta = STATIC_PRIMARY_ANGLES_RAD[angleIndex] ?? 90 * DEG_TO_RAD;
        primarySlot += 1;
        scale = 1;
        cardOpacity = 1;
        labelOpacity = 1;
        zIndex = '20';
      } else {
        const angleIndex = Math.min(
          secondarySlot,
          STATIC_SECONDARY_ANGLES_RAD.length - 1,
        );
        theta = STATIC_SECONDARY_ANGLES_RAD[angleIndex] ?? 270 * DEG_TO_RAD;
        secondarySlot += 1;
        scale = 0.8;
        cardOpacity = 0.45;
        labelOpacity = 0;
        zIndex = '10';
      }
    } else {
      theta = BASE_ANGLE_RAD + cycleRadians + index * angleStep;
      const sin = Math.sin(theta);
      const depth = (1 + sin) / 2;

      if (sin >= 0) {
        const frontProgress = (depth - 0.5) / 0.5;
        scale = 0.94 + 0.06 * frontProgress;
        cardOpacity = 1;
        labelOpacity = clamp((depth - 0.5) / 0.08, 0, 1);
        zIndex = '20';
      } else {
        const backProgress = depth / 0.5;
        scale = 0.76 + 0.14 * backProgress;
        cardOpacity = 0.42 + 0.3 * backProgress;
        labelOpacity = 0;
        zIndex = '10';
      }
    }

    const x = geometry.radiusX * Math.cos(theta);
    const y = geometry.radiusY * Math.sin(theta);

    cardEl.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
    cardEl.style.opacity = cardOpacity.toFixed(3);
    cardEl.style.zIndex = zIndex;

    if (labelEl) {
      labelEl.style.opacity = labelOpacity.toFixed(3);
    }
  }
}

export function useOrbitMotion({
  sectionRef,
  cardRefs,
  labelRefs,
  items,
  geometry,
  isDesktop,
  prefersReducedMotion,
  isManuallyPaused,
}: UseOrbitMotionOptions): void {
  const elapsedMsRef = useRef<number>(0);
  const [isInViewport, setIsInViewport] = useState<boolean>(true);
  const [isTabVisible, setIsTabVisible] = useState<boolean>(() =>
    typeof document === 'undefined' ? true : !document.hidden,
  );

  // Viewport visibility gate via IntersectionObserver
  useEffect(() => {
    if (!isDesktop || prefersReducedMotion) {
      return;
    }

    const sectionEl = sectionRef.current;
    if (!sectionEl || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInViewport(entry.isIntersecting);
        }
      },
      { threshold: 0, rootMargin: '80px 0px' },
    );

    observer.observe(sectionEl);

    return () => {
      observer.disconnect();
    };
  }, [isDesktop, prefersReducedMotion, sectionRef]);

  // Browser tab visibility gate via visibilitychange
  useEffect(() => {
    if (!isDesktop || prefersReducedMotion || typeof document === 'undefined') {
      return;
    }

    const handleVisibilityChange = () => {
      setIsTabVisible(!document.hidden);
    };

    handleVisibilityChange();
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [isDesktop, prefersReducedMotion]);

  // Immediate position sync when layout, items, or reduced-motion state changes
  useEffect(() => {
    if (!isDesktop || !geometry.isReady) {
      return;
    }

    applyOrbitPositions(
      items,
      geometry,
      elapsedMsRef.current,
      prefersReducedMotion,
      cardRefs.current,
      labelRefs.current,
    );
  }, [cardRefs, geometry, isDesktop, items, labelRefs, prefersReducedMotion]);

  // GPU-only rAF loop (transform + opacity exclusively)
  useEffect(() => {
    const shouldAnimate =
      isDesktop &&
      !prefersReducedMotion &&
      !isManuallyPaused &&
      isInViewport &&
      isTabVisible &&
      geometry.isReady &&
      items.length > 0;

    if (!shouldAnimate) {
      return;
    }

    let frameId = 0;
    let lastTimestamp = performance.now();

    const tick = (now: number) => {
      const delta = Math.min(Math.max(0, now - lastTimestamp), MAX_FRAME_DELTA_MS);
      lastTimestamp = now;
      elapsedMsRef.current = (elapsedMsRef.current + delta) % ORBIT_CYCLE_MS;

      applyOrbitPositions(
        items,
        geometry,
        elapsedMsRef.current,
        false,
        cardRefs.current,
        labelRefs.current,
      );

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [
    cardRefs,
    geometry,
    isDesktop,
    isInViewport,
    isManuallyPaused,
    isTabVisible,
    items,
    labelRefs,
    prefersReducedMotion,
  ]);
}
