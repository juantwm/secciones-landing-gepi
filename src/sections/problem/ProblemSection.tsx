import { ManifestoHero } from './components/ManifestoHero';
import { PainPointsTrack } from './components/PainPointsTrack';
import { problemData } from './data/problem.data';
import { useViewportMotionState } from './hooks/useViewportMotionState';
import type { ProblemSectionProps } from './types/problem.types';

export function ProblemSection({
  id = 'problema',
  data = problemData,
  isAboveTheFold = false,
}: ProblemSectionProps) {
  const { isDesktop, prefersReducedMotion } = useViewportMotionState();

  return (
    <section
      id={id}
      aria-label={data.sectionAriaLabel}
      className="overflow-x-clip bg-surface-primary text-ink-primary"
    >
      <ManifestoHero
        eyebrow={data.manifestoEyebrow}
        headline={data.manifestoHeadline}
        subcopy={data.manifestoSubcopy}
        floatingCards={data.floatingCards}
        isDesktop={isDesktop}
        prefersReducedMotion={prefersReducedMotion}
        isAboveTheFold={isAboveTheFold}
      />

      <PainPointsTrack
        painPoints={data.painPoints}
        isDesktop={isDesktop}
        prefersReducedMotion={prefersReducedMotion}
        isAboveTheFold={isAboveTheFold}
      />
    </section>
  );
}
