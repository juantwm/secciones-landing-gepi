import type {
  FloatingManifestoCardData,
  ParallaxAnchor,
} from '../types/problem.types';
import { ManifestoBlueprintGraphic } from './ProblemBlueprintGraphics';

const ANCHOR_CLASSES: Record<ParallaxAnchor, string> = {
  'top-left': 'top-6 left-4 xl:left-8',
  'top-right': 'top-8 right-4 xl:right-8',
  'mid-left': 'top-1/2 -translate-y-1/2 left-2 xl:left-6',
  'mid-right': 'top-1/2 -translate-y-1/2 right-2 xl:right-6',
  'bottom-left': 'bottom-6 left-4 xl:left-10',
  'bottom-right': 'bottom-8 right-4 xl:right-10',
};

export interface FloatingVisualCardProps {
  readonly card: FloatingManifestoCardData;
  readonly isAboveTheFold: boolean;
  readonly prefersReducedMotion: boolean;
  readonly cardRef?: (node: HTMLElement | null) => void;
}

export function FloatingVisualCard({
  card,
  cardRef,
}: FloatingVisualCardProps) {
  return (
    <figure
      ref={cardRef}
      className={`pointer-events-none select-none absolute z-0 w-44 xl:w-52 overflow-hidden rounded-tech-md border border-ink-primary/20 bg-surface-deep forced-colors:border-[CanvasText] ${ANCHOR_CLASSES[card.anchor]}`}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <ManifestoBlueprintGraphic cardId={card.id} />
      </div>
      {card.optionalLabel && (
        <figcaption className="border-t border-ink-primary/18 bg-surface-primary px-3 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink-primary">
          {card.optionalLabel}
        </figcaption>
      )}
    </figure>
  );
}
