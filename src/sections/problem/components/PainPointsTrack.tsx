import { useCallback, useMemo, useRef } from 'react';
import { useActivePainPoint } from '../hooks/useActivePainPoint';
import type { PainPointItem } from '../types/problem.types';
import { PainPointCard } from './PainPointCard';
import { StickyVisualStage } from './StickyVisualStage';

export interface PainPointsTrackProps {
  readonly painPoints: readonly PainPointItem[];
  readonly isDesktop: boolean;
  readonly prefersReducedMotion: boolean;
  readonly isAboveTheFold: boolean;
}

export function PainPointsTrack({
  painPoints,
  isDesktop,
  prefersReducedMotion,
  isAboveTheFold,
}: PainPointsTrackProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const itemElementsRef = useRef<Record<string, HTMLElement | null>>({});

  const itemIds = useMemo(
    () => painPoints.map((item) => item.id),
    [painPoints],
  );

  const getItemElement = useCallback(
    (id: string): HTMLElement | null => itemElementsRef.current[id] ?? null,
    [],
  );

  const activeId = useActivePainPoint({
    trackRef,
    itemIds,
    getItemElement,
    enabled: isDesktop,
  });

  if (painPoints.length === 0) {
    return null;
  }

  return (
    <div
      ref={trackRef}
      className="mx-auto w-full max-w-editorial-wide px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8 lg:pb-32 lg:pt-28"
    >
      <div className="lg:grid lg:grid-cols-12 lg:items-start lg:gap-12 xl:gap-16">
        {isDesktop && (
          <div className="hidden lg:sticky lg:top-[14svh] lg:col-span-6 lg:block">
            <StickyVisualStage
              painPoints={painPoints}
              activeId={activeId}
              prefersReducedMotion={prefersReducedMotion}
              isAboveTheFold={isAboveTheFold}
            />
          </div>
        )}

        <div className="space-y-12 sm:space-y-16 lg:col-span-6 lg:space-y-24 lg:py-8">
          {painPoints.map((item, index) => (
            <PainPointCard
              key={item.id}
              item={item}
              index={index}
              total={painPoints.length}
              isActive={isDesktop ? item.id === activeId : true}
              prefersReducedMotion={prefersReducedMotion}
              itemRef={(element) => {
                itemElementsRef.current[item.id] = element;
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
