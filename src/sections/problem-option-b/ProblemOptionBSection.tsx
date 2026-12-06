import { useEffect, useRef, useState } from 'react';
import { OrbitPauseButton } from './components/OrbitPauseButton';
import { OrbitStage } from './components/OrbitStage';
import { PainPointsSemanticList } from './components/PainPointsSemanticList';
import { ProblemCentralBlock } from './components/ProblemCentralBlock';
import { problemOptionBData } from './data/problemOptionB.data';
import { useSectionViewportMotion } from './hooks/useSectionViewportMotion';
import type { ProblemOptionBSectionProps } from './types/problemOptionB.types';

export function ProblemOptionBSection({
  id = 'problema',
  data = problemOptionBData,
  isAboveTheFold = false,
  onCentralCtaClick,
}: ProblemOptionBSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const centralBlockRef = useRef<HTMLDivElement | null>(null);
  const centralCtaRef = useRef<HTMLButtonElement | null>(null);
  const pauseButtonRef = useRef<HTMLButtonElement | null>(null);
  const isPauseButtonFocusedRef = useRef<boolean>(false);

  const { isDesktop, prefersReducedMotion } = useSectionViewportMotion();
  const [isManuallyPaused, setIsManuallyPaused] = useState<boolean>(false);

  const showPauseControl = isDesktop && !prefersReducedMotion;

  useEffect(() => {
    if (!showPauseControl && isPauseButtonFocusedRef.current) {
      isPauseButtonFocusedRef.current = false;
      centralCtaRef.current?.focus({ preventScroll: true });
    }
  }, [showPauseControl]);

  const centralBlock = (
    <ProblemCentralBlock
      eyebrow={data.eyebrow}
      headline={data.headline}
      subcopy={data.subcopy}
      ctaLabel={data.centralCtaLabel}
      prefersReducedMotion={prefersReducedMotion}
      onCtaClick={onCentralCtaClick}
      containerRef={centralBlockRef}
      ctaButtonRef={centralCtaRef}
    />
  );

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-label={data.sectionAriaLabel}
      className="relative w-full overflow-x-clip bg-surface-primary py-16 text-ink-primary sm:py-20 lg:py-24"
    >
      <div className="mx-auto flex w-full max-w-editorial flex-col items-center px-4 sm:px-6 lg:px-8">
        {isDesktop ? (
          <OrbitStage
            sectionRef={sectionRef}
            centralBlockRef={centralBlockRef}
            items={data.orbitItems}
            isDesktop={isDesktop}
            prefersReducedMotion={prefersReducedMotion}
            isManuallyPaused={isManuallyPaused}
            isAboveTheFold={isAboveTheFold}
          >
            {centralBlock}
          </OrbitStage>
        ) : (
          centralBlock
        )}

        {showPauseControl && (
          <OrbitPauseButton
            isPaused={isManuallyPaused}
            pauseLabel={data.pauseAnimationLabel}
            resumeLabel={data.resumeAnimationLabel}
            controlsAriaLabel={data.orbitControlsAriaLabel}
            onToggle={() => setIsManuallyPaused((prev) => !prev)}
            onFocusChange={(focused) => {
              isPauseButtonFocusedRef.current = focused;
            }}
            buttonRef={pauseButtonRef}
          />
        )}

        <PainPointsSemanticList
          headingSrOnly={data.painPointsListHeadingSrOnly}
          painPoints={data.painPoints}
        />
      </div>
    </section>
  );
}
