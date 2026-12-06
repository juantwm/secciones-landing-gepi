import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type RefObject,
} from 'react';

const HYSTERESIS_MARGIN_PX = 12;
const FOCUS_LOCK_SCROLL_THRESHOLD_PX = 24;
const FOCUS_LOCK_GRACE_MS = 250;

export interface UseActiveServicePillarOptions {
  readonly containerRef: RefObject<HTMLElement | null>;
  readonly itemRefs: RefObject<(HTMLElement | null)[]>;
  readonly pillarIds: readonly string[];
  readonly isDesktop: boolean;
}

export interface UseActiveServicePillarResult {
  readonly activeServiceId: string;
  readonly activateByFocus: (pillarId: string) => void;
}

interface FocusLockState {
  locked: boolean;
  scrollY: number;
  timestamp: number;
}

export function useActiveServicePillar({
  containerRef,
  itemRefs,
  pillarIds,
  isDesktop,
}: UseActiveServicePillarOptions): UseActiveServicePillarResult {
  const firstId = pillarIds[0] ?? '';
  const [activeServiceId, setActiveServiceId] = useState<string>(firstId);
  const activeIdRef = useRef<string>(firstId);
  const focusLockRef = useRef<FocusLockState>({
    locked: false,
    scrollY: 0,
    timestamp: 0,
  });

  // Sync active ID if pillar list changes and current selection no longer exists
  useEffect(() => {
    if (pillarIds.length === 0) {
      activeIdRef.current = '';
      setActiveServiceId('');
      return;
    }

    if (!pillarIds.includes(activeIdRef.current)) {
      const fallback = pillarIds[0] ?? '';
      activeIdRef.current = fallback;
      setActiveServiceId(fallback);
    }
  }, [pillarIds]);

  const activateByFocus = useCallback((pillarId: string) => {
    if (typeof window !== 'undefined') {
      focusLockRef.current = {
        locked: true,
        scrollY: window.scrollY,
        timestamp: performance.now(),
      };
    }

    activeIdRef.current = pillarId;
    setActiveServiceId(pillarId);
  }, []);

  useEffect(() => {
    if (!isDesktop || typeof window === 'undefined' || pillarIds.length === 0) {
      return;
    }

    const containerEl = containerRef.current;
    if (!containerEl) {
      return;
    }

    let isIntersecting = true;
    let rafId = 0;

    const evaluateActivePillar = () => {
      rafId = 0;

      if (focusLockRef.current.locked) {
        const elapsed = performance.now() - focusLockRef.current.timestamp;
        const scrollDelta = Math.abs(
          window.scrollY - focusLockRef.current.scrollY,
        );

        if (
          elapsed < FOCUS_LOCK_GRACE_MS ||
          scrollDelta < FOCUS_LOCK_SCROLL_THRESHOLD_PX
        ) {
          return;
        }

        focusLockRef.current.locked = false;
      }

      const vpHeight = window.innerHeight;
      const vpCenter = vpHeight * 0.5;
      const bandTop = vpHeight * 0.4;
      const bandBottom = vpHeight * 0.6;

      const measured: Array<{ readonly id: string; readonly center: number }> =
        [];

      for (let index = 0; index < pillarIds.length; index += 1) {
        const id = pillarIds[index];
        const el = itemRefs.current[index];
        if (!id || !el) {
          continue;
        }
        const rect = el.getBoundingClientRect();
        measured.push({
          id,
          center: rect.top + rect.height / 2,
        });
      }

      const first = measured[0];
      const last = measured[measured.length - 1];
      if (!first || !last) {
        return;
      }

      let nextId: string;

      if (
        first.center > vpCenter &&
        measured.every((item) => item.center > vpCenter)
      ) {
        // Before reaching the first pillar: keep 01 active
        nextId = first.id;
      } else if (
        last.center < vpCenter &&
        measured.every((item) => item.center < bandTop)
      ) {
        // Past the last pillar or re-entering from below: keep last active
        nextId = last.id;
      } else {
        // Closest vertical center to viewport center; strict '<' ensures upper pillar wins ties
        let bestId = first.id;
        let bestDistance = Math.abs(first.center - vpCenter);

        for (let index = 1; index < measured.length; index += 1) {
          const candidate = measured[index];
          if (!candidate) {
            continue;
          }
          const distance = Math.abs(candidate.center - vpCenter);
          if (distance < bestDistance) {
            bestDistance = distance;
            bestId = candidate.id;
          }
        }

        const currentActive = measured.find(
          (item) => item.id === activeIdRef.current,
        );

        if (
          currentActive &&
          currentActive.id !== bestId &&
          currentActive.center >= bandTop &&
          currentActive.center <= bandBottom
        ) {
          const currentDistance = Math.abs(currentActive.center - vpCenter);
          if (currentDistance - bestDistance < HYSTERESIS_MARGIN_PX) {
            bestId = currentActive.id;
          }
        }

        nextId = bestId;
      }

      if (nextId !== activeIdRef.current) {
        activeIdRef.current = nextId;
        setActiveServiceId(nextId);
      }
    };

    const scheduleEvaluation = () => {
      if (!isIntersecting || rafId !== 0) {
        return;
      }
      rafId = window.requestAnimationFrame(evaluateActivePillar);
    };

    const attachListeners = () => {
      window.addEventListener('scroll', scheduleEvaluation, { passive: true });
      window.addEventListener('resize', scheduleEvaluation, { passive: true });
    };

    const detachListeners = () => {
      window.removeEventListener('scroll', scheduleEvaluation);
      window.removeEventListener('resize', scheduleEvaluation);
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              const entry = entries[0];
              if (!entry) {
                return;
              }
              isIntersecting = entry.isIntersecting;
              if (isIntersecting) {
                attachListeners();
                scheduleEvaluation();
              } else {
                detachListeners();
              }
            },
            { threshold: 0, rootMargin: '120px 0px' },
          )
        : null;

    if (observer) {
      observer.observe(containerEl);
    } else {
      attachListeners();
      scheduleEvaluation();
    }

    return () => {
      observer?.disconnect();
      detachListeners();
    };
  }, [containerRef, isDesktop, itemRefs, pillarIds]);

  return {
    activeServiceId,
    activateByFocus,
  };
}
