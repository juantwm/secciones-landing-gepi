import { useEffect, useRef, useState } from 'react';
import type { PainPointItem } from '../types/problem.types';
import { PainPointBlueprintGraphic } from './ProblemBlueprintGraphics';

export interface StickyVisualStageProps {
  readonly painPoints: readonly PainPointItem[];
  readonly activeId: string;
  readonly prefersReducedMotion: boolean;
  readonly isAboveTheFold: boolean;
}

export function StickyVisualStage({
  painPoints,
  activeId,
  prefersReducedMotion,
}: StickyVisualStageProps) {
  const activeIndex = Math.max(
    0,
    painPoints.findIndex((item) => item.id === activeId),
  );
  const activeItem = painPoints[activeIndex] ?? painPoints[0];

  const prevIndexRef = useRef<number>(activeIndex);
  const [direction, setDirection] = useState<1 | -1>(1);

  useEffect(() => {
    if (activeIndex !== prevIndexRef.current) {
      setDirection(activeIndex > prevIndexRef.current ? 1 : -1);
      prevIndexRef.current = activeIndex;
    }
  }, [activeIndex]);

  if (!activeItem) {
    return null;
  }

  const progressRatio = (activeIndex + 1) / Math.max(1, painPoints.length);

  return (
    <div aria-hidden="true" className="w-full">
      <div className="relative aspect-[4/3] max-h-[calc(100svh-8rem)] w-full overflow-hidden rounded-tech-md border border-ink-primary/20 bg-surface-deep forced-colors:border-[CanvasText]">
        {/* Mechanical GPU progress rail (scaleX only) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] bg-accent-cyan/20">
          <div
            className={`h-full w-full origin-left bg-accent-cyan forced-colors:bg-[Highlight] ${
              prefersReducedMotion
                ? ''
                : 'transition-transform duration-stage ease-mechanical'
            }`}
            style={{ transform: `scaleX(${progressRatio.toFixed(4)})` }}
          />
        </div>

        {painPoints.map((item, index) => {
          const isCurrent = item.id === activeItem.id;
          const stepLabel = `${String(index + 1).padStart(2, '0')}/${String(
            painPoints.length,
          ).padStart(2, '0')}`;

          // Dry-braking mechanical snap aligned to scroll direction (exit faster than entrance)
          const inactiveTransform = prefersReducedMotion
            ? ''
            : index < activeIndex
              ? direction === 1
                ? '-translate-y-2.5 scale-[0.988]'
                : 'translate-y-3 scale-[0.988]'
              : direction === 1
                ? 'translate-y-3 scale-[0.988]'
                : '-translate-y-2.5 scale-[0.988]';

          const timingClass = prefersReducedMotion
            ? 'transition-opacity duration-reduced ease-mechanical'
            : isCurrent
              ? 'transition-[opacity,transform] duration-stage ease-mechanical'
              : 'transition-[opacity,transform] duration-exit ease-mechanical';

          return (
            <div
              key={item.id}
              className={`absolute inset-0 h-full w-full ${timingClass} ${
                isCurrent
                  ? 'z-10 translate-y-0 scale-100 opacity-100'
                  : `pointer-events-none z-0 opacity-0 ${inactiveTransform}`
              }`}
            >
              <PainPointBlueprintGraphic
                painId={item.id}
                stepLabel={stepLabel}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
