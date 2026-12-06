import type { Ref } from 'react';

export interface ProblemCentralBlockProps {
  readonly eyebrow: string;
  readonly headline: string;
  readonly subcopy: string;
  readonly ctaLabel: string;
  readonly prefersReducedMotion: boolean;
  readonly onCtaClick?: () => void;
  readonly containerRef?: Ref<HTMLDivElement>;
  readonly ctaButtonRef?: Ref<HTMLButtonElement>;
}

export function ProblemCentralBlock({
  eyebrow,
  headline,
  subcopy,
  ctaLabel,
  prefersReducedMotion,
  onCtaClick,
  containerRef,
  ctaButtonRef,
}: ProblemCentralBlockProps) {
  return (
    <div
      ref={containerRef}
      className="relative z-30 mx-auto flex w-full max-w-xl flex-col items-center rounded-card bg-surface-primary/95 px-4 py-6 text-center sm:px-6 sm:py-8"
    >
      <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink-muted break-words">
        {eyebrow}
      </p>

      <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight text-ink-primary break-words sm:text-3xl lg:text-4xl">
        {headline}
      </h2>

      <p className="mt-4 max-w-prose font-sans text-base leading-relaxed text-ink-secondary break-words sm:text-lg">
        {subcopy}
      </p>

      <div className="mt-7 flex w-full justify-center">
        <button
          ref={ctaButtonRef}
          type="button"
          onClick={onCtaClick}
          className={[
            'inline-flex min-h-[44px] max-w-full items-center justify-center rounded-pill border border-transparent bg-accent-primary px-6 py-3 text-center font-sans text-sm font-semibold leading-snug text-accent-on-primary whitespace-normal break-words shadow-editorial',
            'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-visible',
            'forced-colors:border-[ButtonText]',
            prefersReducedMotion
              ? 'transition-colors duration-reduced ease-editorial pointer-fine:hover:bg-ink-primary'
              : 'transition-[transform,background-color] duration-micro ease-editorial pointer-fine:hover:bg-ink-primary active:scale-[0.985]',
          ].join(' ')}
        >
          {ctaLabel}
        </button>
      </div>
    </div>
  );
}
