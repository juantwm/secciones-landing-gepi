import { useEffect, useRef, useState, type Ref } from 'react';
import type {
  CanonicalServicePillar,
  MediaFallbackTone,
} from '../../../data/b2bContent.types';

const FALLBACK_TONE_CLASS: Record<MediaFallbackTone, string> = {
  'surface-muted': 'bg-fallback-muted',
  'surface-accent': 'bg-fallback-accent',
  'surface-contrast': 'bg-fallback-contrast',
};

const OBJECT_POSITION_CLASS: Record<'center' | 'top' | 'bottom', string> = {
  center: 'object-center',
  top: 'object-top',
  bottom: 'object-bottom',
};

export interface ServicePillarBlockProps {
  readonly pillar: CanonicalServicePillar;
  readonly index: number;
  readonly total: number;
  readonly keyPointsHeading: string;
  readonly activeBadgeLabel: string;
  readonly isActive: boolean;
  readonly isDesktop: boolean;
  readonly isAboveTheFold: boolean;
  readonly prefersReducedMotion: boolean;
  readonly onCtaFocus?: (serviceId: string) => void;
  readonly onCtaClick?: (serviceId: string) => void;
  readonly containerRef?: Ref<HTMLElement>;
}

function formatProgress(index: number, total: number): string {
  const current = String(index + 1).padStart(2, '0');
  const count = String(total).padStart(2, '0');
  return `${current}/${count}`;
}

export function ServicePillarBlock({
  pillar,
  index,
  total,
  keyPointsHeading,
  activeBadgeLabel,
  isActive,
  isDesktop,
  isAboveTheFold,
  prefersReducedMotion,
  onCtaFocus,
  onCtaClick,
  containerRef,
}: ServicePillarBlockProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [imageStatus, setImageStatus] = useState<'loading' | 'loaded' | 'error'>(
    'loading',
  );

  useEffect(() => {
    const imgEl = imgRef.current;
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      setImageStatus('loaded');
      return;
    }
    setImageStatus('loading');
  }, [pillar.media.src]);

  const fallbackClass = FALLBACK_TONE_CLASS[pillar.media.fallbackTone];
  const objectPositionClass =
    OBJECT_POSITION_CLASS[pillar.media.objectPosition ?? 'center'];

  const showDesktopActive = isDesktop && isActive;

  return (
    <article
      ref={containerRef}
      aria-current={showDesktopActive ? 'step' : undefined}
      className={[
        'min-w-0 rounded-card border bg-surface-elevated p-5 shadow-editorial sm:p-7 lg:rounded-l-none lg:border-y-0 lg:border-r-0 lg:bg-transparent lg:py-8 lg:pl-8 lg:pr-2 lg:shadow-none',
        showDesktopActive
          ? 'border-line-subtle lg:border-l-4 lg:border-l-accent-primary forced-colors:lg:border-l-[Highlight]'
          : 'border-line-subtle lg:border-l-2 lg:border-l-line-subtle',
        'forced-colors:border-[CanvasText]',
      ].join(' ')}
    >
      {/* Mobile & tablet visual: ALWAYS above text with capped max-height for 320px viewports */}
      <div
        className={[
          'mb-5 aspect-[16/10] max-h-[220px] w-full overflow-hidden rounded-card border border-line-subtle sm:max-h-[280px] md:max-h-[320px] lg:hidden forced-colors:border-[CanvasText]',
          fallbackClass,
        ].join(' ')}
      >
        {imageStatus !== 'error' && (
          <img
            ref={imgRef}
            src={pillar.media.src}
            alt={pillar.media.alt}
            width={pillar.media.width}
            height={pillar.media.height}
            loading={isAboveTheFold && index === 0 ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={() => setImageStatus('loaded')}
            onError={() => setImageStatus('error')}
            className={[
              'h-full w-full object-cover transition-opacity duration-reduced ease-editorial',
              objectPositionClass,
              imageStatus === 'loaded' ? 'opacity-100' : 'opacity-0',
            ].join(' ')}
          />
        )}
      </div>

      {/* Progress number, category label, and structural active badge */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="font-mono text-xs font-semibold tracking-[0.14em] text-ink-muted">
          {formatProgress(index, total)}
        </span>

        <span className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink-secondary break-words">
          {pillar.categoryLabel}
        </span>

        {showDesktopActive && (
          <span className="inline-flex items-center rounded-pill border border-accent-primary bg-accent-primary/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-accent-primary forced-colors:border-[Highlight] forced-colors:text-[Highlight]">
            {activeBadgeLabel}
          </span>
        )}
      </div>

      <h3
        className={[
          'mt-3 font-display text-xl font-semibold leading-snug tracking-tight break-words sm:text-2xl lg:text-3xl',
          showDesktopActive ? 'text-ink-primary' : 'text-ink-primary lg:text-ink-secondary',
        ].join(' ')}
      >
        {pillar.title}
      </h3>

      <p className="mt-3 max-w-prose font-sans text-sm leading-relaxed text-ink-secondary break-words sm:text-base">
        {pillar.expandedDescription}
      </p>

      <div className="mt-5">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-ink-muted break-words">
          {keyPointsHeading}
        </p>

        <ul className="mt-3 space-y-2.5">
          {pillar.keyPoints.map((point) => (
            <li
              key={point}
              className="flex items-start gap-2.5 font-sans text-sm leading-relaxed text-ink-secondary break-words sm:text-base"
            >
              <span
                aria-hidden="true"
                className={[
                  'mt-2 h-1.5 w-1.5 shrink-0 rounded-pill forced-colors:bg-[CanvasText]',
                  showDesktopActive ? 'bg-accent-primary' : 'bg-line-strong',
                ].join(' ')}
              />
              <span className="min-w-0 break-words">{point}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6">
        <button
          type="button"
          onFocus={() => onCtaFocus?.(pillar.id)}
          onClick={() => onCtaClick?.(pillar.id)}
          className={[
            'inline-flex min-h-[44px] max-w-full items-center justify-center rounded-pill border border-line-strong bg-surface-elevated px-5 py-2.5 text-center font-sans text-sm font-semibold leading-snug text-ink-primary whitespace-normal break-words shadow-sm',
            'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-visible',
            'forced-colors:border-[ButtonText]',
            prefersReducedMotion
              ? 'transition-colors duration-reduced ease-editorial pointer-fine:hover:bg-accent-primary pointer-fine:hover:border-accent-primary pointer-fine:hover:text-accent-on-primary'
              : 'transition-[transform,background-color,color,border-color] duration-micro ease-editorial pointer-fine:hover:bg-accent-primary pointer-fine:hover:border-accent-primary pointer-fine:hover:text-accent-on-primary active:scale-[0.985]',
          ].join(' ')}
        >
          {pillar.simulatedCtaLabel}
        </button>
      </div>
    </article>
  );
}
