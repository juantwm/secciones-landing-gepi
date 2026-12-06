import type { PainPointItem } from '../types/problem.types';
import { PainPointBlueprintGraphic } from './ProblemBlueprintGraphics';

function formatStepCounter(index: number, total: number): string {
  const current = String(index + 1).padStart(2, '0');
  const count = String(total).padStart(2, '0');
  return `${current}/${count}`;
}

export interface PainPointCardProps {
  readonly item: PainPointItem;
  readonly index: number;
  readonly total: number;
  readonly isActive: boolean;
  readonly prefersReducedMotion: boolean;
  readonly itemRef?: (element: HTMLElement | null) => void;
}

export function PainPointCard({
  item,
  index,
  total,
  isActive,
  prefersReducedMotion,
  itemRef,
}: PainPointCardProps) {
  const stepLabel = formatStepCounter(index, total);

  return (
    <article
      ref={itemRef}
      data-active={isActive ? 'true' : 'false'}
      className="relative border-l border-ink-primary/18 pl-5 sm:pl-6 lg:py-16 forced-colors:border-[CanvasText]"
    >
      {/* Mechanical active accent rail (GPU scaleY only, survives Forced Colors) */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -left-[1px] inset-y-0 w-[2px] origin-top bg-surface-blueprint forced-colors:bg-[Highlight] ${
          prefersReducedMotion
            ? isActive
              ? 'opacity-100'
              : 'opacity-0'
            : `transition-[transform,opacity] duration-stage ease-mechanical ${
                isActive ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'
              }`
        }`}
      />

      <p
        className={`font-mono text-xs font-semibold uppercase tracking-[0.1em] tabular-nums transition-colors ease-mechanical ${
          prefersReducedMotion ? 'duration-reduced' : 'duration-micro'
        } ${isActive ? 'text-surface-blueprint' : 'text-ink-secondary'}`}
      >
        {stepLabel}
      </p>

      <h3
        className={`mt-3 font-display text-2xl font-semibold leading-[1.12] tracking-[-0.03em] break-words [overflow-wrap:anywhere] [text-wrap:balance] transition-colors ease-mechanical sm:text-[1.75rem] lg:text-[2rem] ${
          prefersReducedMotion ? 'duration-reduced' : 'duration-micro'
        } ${isActive ? 'text-ink-primary' : 'text-ink-primary lg:text-ink-secondary'}`}
      >
        {item.title}
      </h3>

      <p className="mt-4 max-w-[60ch] font-sans text-base leading-[1.62] text-ink-secondary break-words [text-wrap:pretty] sm:text-[1.0625rem]">
        {item.description}
      </p>

      <div className="mt-6 aspect-[4/3] w-full overflow-hidden rounded-tech-md border border-ink-primary/20 bg-surface-deep lg:hidden">
        <PainPointBlueprintGraphic painId={item.id} stepLabel={stepLabel} />
      </div>
    </article>
  );
}
