import { useEffect, useRef, useState, type RefObject } from 'react';

const HYSTERESIS_MARGIN_PX = 12;

export interface UseActivePainPointOptions {
  readonly trackRef: RefObject<HTMLElement | null>;
  readonly itemIds: readonly string[];
  readonly getItemElement: (id: string) => HTMLElement | null;
  readonly enabled: boolean;
}

export function useActivePainPoint({
  trackRef,
  itemIds,
  getItemElement,
  enabled,
}: UseActivePainPointOptions): string {
  const firstId = itemIds[0] ?? '';
  const [activeId, setActiveId] = useState<string>(firstId);
  const activeIdRef = useRef<string>(firstId);
  const rafIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (!itemIds.includes(activeIdRef.current)) {
      activeIdRef.current = firstId;
      setActiveId(firstId);
    }
  }, [firstId, itemIds]);

  useEffect(() => {
    const track = trackRef.current;

    if (!enabled || !track || itemIds.length === 0 || typeof window === 'undefined') {
      activeIdRef.current = firstId;
      setActiveId(firstId);
      return;
    }

    let isListening = false;

    const evaluateActiveItem = (): void => {
      rafIdRef.current = null;
      const viewportHeight = window.innerHeight;
      if (viewportHeight <= 0) {
        return;
      }

      const viewportCenter = viewportHeight * 0.5;
      const bandTop = viewportHeight * 0.4;
      const bandBottom = viewportHeight * 0.6;

      let closestId = activeIdRef.current;
      let closestDistance = Number.POSITIVE_INFINITY;
      let currentDistance = Number.POSITIVE_INFINITY;
      let currentInsideBand = false;

      for (const id of itemIds) {
        const element = getItemElement(id);
        if (!element) {
          continue;
        }
        const rect = element.getBoundingClientRect();
        const itemCenter = rect.top + rect.height / 2;
        const distance = Math.abs(itemCenter - viewportCenter);

        if (id === activeIdRef.current) {
          currentDistance = distance;
          currentInsideBand = itemCenter >= bandTop && itemCenter <= bandBottom;
        }

        if (distance < closestDistance) {
          closestDistance = distance;
          closestId = id;
        }
      }

      if (
        closestId !== activeIdRef.current &&
        !(currentInsideBand && currentDistance - closestDistance < HYSTERESIS_MARGIN_PX)
      ) {
        activeIdRef.current = closestId;
        setActiveId(closestId);
      }
    };

    const scheduleEvaluation = (): void => {
      if (rafIdRef.current !== null) {
        return;
      }
      rafIdRef.current = window.requestAnimationFrame(evaluateActiveItem);
    };

    const startListening = (): void => {
      if (isListening) {
        return;
      }
      isListening = true;
      window.addEventListener('scroll', scheduleEvaluation, { passive: true });
      window.addEventListener('resize', scheduleEvaluation, { passive: true });
      scheduleEvaluation();
    };

    const stopListening = (): void => {
      if (!isListening) {
        return;
      }
      isListening = false;
      window.removeEventListener('scroll', scheduleEvaluation);
      window.removeEventListener('resize', scheduleEvaluation);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };

    if (typeof IntersectionObserver === 'undefined') {
      startListening();
      return stopListening;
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
      { rootMargin: '200px 0px 200px 0px' },
    );

    observer.observe(track);

    return () => {
      observer.disconnect();
      stopListening();
    };
  }, [enabled, firstId, getItemElement, itemIds, trackRef]);

  return activeId;
}
