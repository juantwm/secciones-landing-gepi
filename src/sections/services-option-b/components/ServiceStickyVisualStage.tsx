import { useEffect, useState } from 'react';
import type {
  CanonicalServicePillar,
  MediaFallbackTone,
} from '../../../data/b2bContent.types';
import { useStickyImageLoader } from '../hooks/useStickyImageLoader';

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

export interface ServiceStickyVisualStageProps {
  readonly activePillar: CanonicalServicePillar;
  readonly activeIndex: number;
  readonly total: number;
  readonly prefersReducedMotion: boolean;
}

function formatProgress(index: number, total: number): string {
  const current = String(index + 1).padStart(2, '0');
  const count = String(total).padStart(2, '0');
  return `${current}/${count}`;
}

export function ServiceStickyVisualStage({
  activePillar,
  activeIndex,
  total,
  prefersReducedMotion,
}: ServiceStickyVisualStageProps) {
  const { status, loadedSrc } = useStickyImageLoader(activePillar.media.src);
  const [isRevealed, setIsRevealed] = useState<boolean>(false);

  const isCurrentImageReady =
    status === 'loaded' && loadedSrc === activePillar.media.src;

  useEffect(() => {
    if (!isCurrentImageReady) {
      setIsRevealed(false);
      return;
    }

    setIsRevealed(false);
    const frameId = window.requestAnimationFrame(() => {
      setIsRevealed(true);
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [activePillar.id, isCurrentImageReady]);

  const fallbackClass = FALLBACK_TONE_CLASS[activePillar.media.fallbackTone];
  const objectPositionClass =
    OBJECT_POSITION_CLASS[activePillar.media.objectPosition ?? 'center'];

  return (
    <div aria-hidden="true" className="hidden lg:block lg:col-span-5">
      <div className="lg:sticky lg:top-[12svh]">
        <div
          className={[
            'relative flex aspect-[4/5] max-h-[calc(100svh-7rem)] w-full flex-col overflow-hidden rounded-card border border-line-subtle shadow-editorial forced-colors:border-[CanvasText]',
            fallbackClass,
          ].join(' ')}
        >
          <div className="relative flex-1 overflow-hidden">
            {isCurrentImageReady && loadedSrc && (
              <img
                key={activePillar.id}
                src={loadedSrc}
                alt=""
                width={activePillar.media.width}
                height={activePillar.media.height}
                decoding="async"
                className={[
                  'h-full w-full object-cover will-change-transform',
                  objectPositionClass,
                  prefersReducedMotion
                    ? 'transition-opacity duration-reduced ease-editorial'
                    : 'transition-[opacity,transform] duration-stage ease-editorial',
                  isRevealed
                    ? 'opacity-100 translate-y-0'
                    : prefersReducedMotion
                      ? 'opacity-0'
                      : 'opacity-0 translate-y-1.5',
                ].join(' ')}
              />
            )}
          </div>

          <div className="flex items-center justify-between gap-3 border-t border-line-subtle bg-surface-elevated px-5 py-3.5 forced-colors:border-[CanvasText] forced-colors:bg-[Canvas]">
            <span className="font-mono text-xs font-semibold tracking-[0.14em] text-ink-muted">
              {formatProgress(activeIndex, total)}
            </span>
            <span className="truncate font-mono text-xs font-medium uppercase tracking-[0.12em] text-ink-primary">
              {activePillar.categoryLabel}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
