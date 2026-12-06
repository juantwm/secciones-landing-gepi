import type { CanonicalPainPoint } from '../../../data/b2bContent.types';

export interface PainPointsSemanticListProps {
  readonly headingSrOnly: string;
  readonly painPoints: readonly CanonicalPainPoint[];
}

function formatOrdinal(index: number, total: number): string {
  const current = String(index + 1).padStart(2, '0');
  const count = String(total).padStart(2, '0');
  return `${current}/${count}`;
}

export function PainPointsSemanticList({
  headingSrOnly,
  painPoints,
}: PainPointsSemanticListProps) {
  return (
    <div className="mt-10 w-full lg:sr-only">
      <p className="sr-only">{headingSrOnly}</p>
      <ul className="mx-auto grid w-full max-w-2xl grid-cols-1 gap-4 sm:gap-5">
        {painPoints.map((pain, index) => (
          <li key={pain.id} className="min-w-0">
            <article className="h-full rounded-card border border-line-subtle bg-surface-elevated p-5 shadow-editorial sm:p-6 forced-colors:border-[CanvasText]">
              <span
                aria-hidden="true"
                className="font-mono text-xs font-medium tracking-[0.14em] text-ink-muted"
              >
                {formatOrdinal(index, painPoints.length)}
              </span>
              <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-ink-primary break-words sm:text-xl">
                {pain.title}
              </h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-ink-secondary break-words sm:text-base">
                {pain.description}
              </p>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
