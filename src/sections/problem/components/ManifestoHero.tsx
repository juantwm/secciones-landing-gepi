import { useMemo, useRef } from 'react';
import { useParallaxCards } from '../hooks/useParallaxProgress';
import type { FloatingManifestoCardData } from '../types/problem.types';
import { FloatingVisualCard } from './FloatingVisualCard';

export interface ManifestoHeroProps {
  readonly eyebrow?: string;
  readonly headline: string;
  readonly subcopy?: string;
  readonly floatingCards: readonly FloatingManifestoCardData[];
  readonly isDesktop: boolean;
  readonly prefersReducedMotion: boolean;
  readonly isAboveTheFold: boolean;
}

export function ManifestoHero({
  eyebrow,
  headline,
  subcopy,
  floatingCards,
  isDesktop,
  prefersReducedMotion,
  isAboveTheFold,
}: ManifestoHeroProps) {
  const heroRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const factors = useMemo(
    () => floatingCards.map((card) => card.parallaxFactor),
    [floatingCards],
  );

  useParallaxCards({
    containerRef: heroRef,
    cardRefs,
    factors,
    enabled: isDesktop && !prefersReducedMotion,
  });

  return (
    <div className="border-b border-ink-primary/15">
      <div
        ref={heroRef}
        className="relative mx-auto w-full max-w-editorial-wide px-4 py-16 sm:px-6 sm:py-24 lg:flex lg:min-h-[86svh] lg:items-center lg:justify-center lg:px-8 lg:py-40"
      >
        {isDesktop && (
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
          >
            {floatingCards.map((card, index) => (
              <FloatingVisualCard
                key={card.id}
                card={card}
                isAboveTheFold={isAboveTheFold}
                prefersReducedMotion={prefersReducedMotion}
                cardRef={(node) => {
                  cardRefs.current[index] = node;
                }}
              />
            ))}
          </div>
        )}

        <div className="relative z-10 mx-auto w-full max-w-2xl text-left lg:max-w-[33rem] lg:px-4 lg:text-center xl:max-w-[42rem] 2xl:max-w-[46rem]">
          {eyebrow && (
            <p className="inline-block max-w-full border border-ink-primary/18 bg-surface-primary px-3 py-1 font-mono text-xs font-medium uppercase tracking-[0.11em] text-ink-secondary break-words [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)] forced-colors:border-[CanvasText]">
              {eyebrow}
            </p>
          )}
          <h2 className="mt-5 font-display text-[1.875rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink-primary break-words [overflow-wrap:anywhere] [text-wrap:balance] sm:text-5xl sm:leading-[1.06] lg:text-[3.5rem] lg:leading-[1.05] xl:text-[4.25rem]">
            {headline}
          </h2>
          {subcopy && (
            <p className="mt-6 max-w-[58ch] font-sans text-base leading-[1.62] text-ink-secondary break-words [text-wrap:pretty] sm:text-lg lg:mx-auto">
              {subcopy}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
