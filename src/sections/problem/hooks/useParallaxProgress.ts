import { useEffect, useRef, type RefObject } from 'react';

export const MAX_PARALLAX_TRAVEL_PX = 42;
const SETTLE_EPSILON_PX = 0.05;
const DAMPING_PER_FRAME = 0.2;

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function computeParallaxOffset(delta: number, factor: number): number {
  return clamp(
    delta * factor * MAX_PARALLAX_TRAVEL_PX,
    -MAX_PARALLAX_TRAVEL_PX,
    MAX_PARALLAX_TRAVEL_PX,
  );
}

export interface UseParallaxCardsOptions {
  readonly containerRef: RefObject<HTMLElement | null>;
  readonly cardRefs: RefObject<(HTMLElement | null)[]>;
  readonly factors: readonly number[];
  readonly enabled: boolean;
}

/**
 * Direct-ref GPU-only parallax driver:
 * - Zero React re-renders during scroll.
 * - Critically damped exponential settle (dry mechanical stop, no overshoot).
 * - Automatically suspends rAF when settled or offscreen via IntersectionObserver.
 */
export function useParallaxCards({
  containerRef,
  cardRefs,
  factors,
  enabled,
}: UseParallaxCardsOptions): void {
  const currentOffsetsRef = useRef<number[]>([]);
  const targetOffsetsRef = useRef<number[]>([]);

  useEffect(() => {
    const container = containerRef.current;

    const resetTransforms = () => {
      for (let i = 0; i < factors.length; i += 1) {
        const node = cardRefs.current[i];
        if (node) {
          node.style.transform = '';
          node.style.willChange = '';
        }
      }
      currentOffsetsRef.current = factors.map(() => 0);
      targetOffsetsRef.current = factors.map(() => 0);
    };

    if (!enabled || !container || typeof window === 'undefined') {
      resetTransforms();
      return;
    }

    currentOffsetsRef.current = factors.map(
      (_, idx) => currentOffsetsRef.current[idx] ?? 0,
    );
    targetOffsetsRef.current = factors.map(
      (_, idx) => targetOffsetsRef.current[idx] ?? 0,
    );

    let isListening = false;
    let rafId: number | null = null;
    let lastTimestamp = performance.now();

    const computeTargets = (snapImmediately: boolean): void => {
      const rect = container.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const totalDistance = viewportHeight + rect.height;

      if (totalDistance <= 0) {
        return;
      }

      const rawProgress = (viewportHeight - rect.top) / totalDistance;
      const clampedProgress = clamp(rawProgress, 0, 1);
      const delta = (clampedProgress - 0.5) * 2;

      for (let i = 0; i < factors.length; i += 1) {
        const factor = factors[i] ?? 0;
        const target = computeParallaxOffset(delta, factor);
        targetOffsetsRef.current[i] = target;

        if (snapImmediately) {
          currentOffsetsRef.current[i] = target;
          const node = cardRefs.current[i];
          if (node) {
            node.style.transform = `translate3d(0, ${target.toFixed(2)}px, 0)`;
          }
        }
      }
    };

    const tick = (now: number): void => {
      rafId = null;
      const dt = Math.min(Math.max(1, now - lastTimestamp), 64);
      lastTimestamp = now;
      // Frame-rate independent exponential dry brake (matches cubic-bezier(0.16, 1, 0.3, 1) feel)
      const alpha = 1 - Math.pow(1 - DAMPING_PER_FRAME, dt / 16.67);

      let needsNextFrame = false;

      for (let i = 0; i < factors.length; i += 1) {
        const current = currentOffsetsRef.current[i] ?? 0;
        const target = targetOffsetsRef.current[i] ?? 0;
        const diff = target - current;

        let next: number;
        if (Math.abs(diff) <= SETTLE_EPSILON_PX) {
          next = target;
        } else {
          next = current + diff * alpha;
          needsNextFrame = true;
        }

        currentOffsetsRef.current[i] = next;
        const node = cardRefs.current[i];
        if (node) {
          node.style.transform = `translate3d(0, ${next.toFixed(2)}px, 0)`;
        }
      }

      if (needsNextFrame && isListening) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleFrame = (): void => {
      computeTargets(false);
      if (rafId === null) {
        lastTimestamp = performance.now();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const startListening = (): void => {
      if (isListening) {
        return;
      }
      isListening = true;
      for (let i = 0; i < factors.length; i += 1) {
        const node = cardRefs.current[i];
        if (node) {
          node.style.willChange = 'transform';
        }
      }
      computeTargets(true);
      window.addEventListener('scroll', scheduleFrame, { passive: true });
      window.addEventListener('resize', scheduleFrame, { passive: true });
    };

    const stopListening = (): void => {
      if (!isListening) {
        return;
      }
      isListening = false;
      window.removeEventListener('scroll', scheduleFrame);
      window.removeEventListener('resize', scheduleFrame);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      for (let i = 0; i < factors.length; i += 1) {
        const node = cardRefs.current[i];
        if (node) {
          node.style.willChange = '';
        }
      }
    };

    if (typeof IntersectionObserver === 'undefined') {
      startListening();
      return () => {
        stopListening();
        resetTransforms();
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          startListening();
        } else {
          stopListening();
        }
      },
      { rootMargin: '150px 0px 150px 0px' },
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      stopListening();
      resetTransforms();
    };
  }, [cardRefs, containerRef, enabled, factors]);
}
