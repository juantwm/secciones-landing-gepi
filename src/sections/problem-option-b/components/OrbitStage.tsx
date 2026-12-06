import { useRef, type ReactNode, type RefObject } from 'react';
import { useOrbitGeometry } from '../hooks/useOrbitGeometry';
import { useOrbitMotion } from '../hooks/useOrbitMotion';
import type { OrbitCardItem } from '../types/problemOptionB.types';
import { OrbitVisualCard } from './OrbitVisualCard';

export interface OrbitStageProps {
  readonly sectionRef: RefObject<HTMLElement | null>;
  readonly centralBlockRef: RefObject<HTMLDivElement | null>;
  readonly items: readonly OrbitCardItem[];
  readonly isDesktop: boolean;
  readonly prefersReducedMotion: boolean;
  readonly isManuallyPaused: boolean;
  readonly isAboveTheFold: boolean;
  readonly children: ReactNode;
}

export function OrbitStage({
  sectionRef,
  centralBlockRef,
  items,
  isDesktop,
  prefersReducedMotion,
  isManuallyPaused,
  isAboveTheFold,
  children,
}: OrbitStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);

  const geometry = useOrbitGeometry(stageRef, centralBlockRef, isDesktop);

  useOrbitMotion({
    sectionRef,
    cardRefs,
    labelRefs,
    items,
    geometry,
    isDesktop,
    prefersReducedMotion,
    isManuallyPaused,
  });

  return (
    <div
      ref={stageRef}
      style={
        geometry.isReady
          ? { minHeight: `${geometry.stageMinHeight}px` }
          : undefined
      }
      className="relative flex w-full items-center justify-center"
    >
      <div
        aria-hidden="true"
        className={[
          'pointer-events-none absolute inset-0 select-none',
          geometry.isReady ? 'opacity-100' : 'opacity-0',
        ].join(' ')}
      >
        {items.map((item, index) => (
          <OrbitVisualCard
            key={item.id}
            item={item}
            cardWidth={geometry.cardWidth}
            cardHeight={geometry.cardHeight}
            isAboveTheFold={isAboveTheFold}
            setCardRef={(node) => {
              cardRefs.current[index] = node;
            }}
            setLabelRef={(node) => {
              labelRefs.current[index] = node;
            }}
          />
        ))}
      </div>

      {children}
    </div>
  );
}
