import { useEffect, useRef, useState } from 'react';
import type { MediaFallbackTone } from '../../../data/b2bContent.types';
import type { OrbitCardItem } from '../types/problemOptionB.types';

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

export interface OrbitVisualCardProps {
  readonly item: OrbitCardItem;
  readonly cardWidth: number;
  readonly cardHeight: number;
  readonly isAboveTheFold: boolean;
  readonly setCardRef: (node: HTMLDivElement | null) => void;
  readonly setLabelRef: (node: HTMLDivElement | null) => void;
}

export function OrbitVisualCard({
  item,
  cardWidth,
  cardHeight,
  isAboveTheFold,
  setCardRef,
  setLabelRef,
}: OrbitVisualCardProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>(
    'loading',
  );

  useEffect(() => {
    const imgEl = imgRef.current;
    if (imgEl && imgEl.complete && imgEl.naturalWidth > 0) {
      setStatus('loaded');
      return;
    }
    setStatus('loading');
  }, [item.media.src]);

  const fallbackClass = FALLBACK_TONE_CLASS[item.media.fallbackTone];
  const objectPositionClass =
    OBJECT_POSITION_CLASS[item.media.objectPosition ?? 'center'];

  return (
    <div
      ref={setCardRef}
      style={{
        width: `${cardWidth}px`,
        height: `${cardHeight}px`,
        marginLeft: `${-cardWidth / 2}px`,
        marginTop: `${-cardHeight / 2}px`,
      }}
      className={[
        'pointer-events-none absolute left-1/2 top-1/2 select-none overflow-hidden rounded-card border border-line-subtle shadow-editorial will-change-transform forced-colors:border-[CanvasText]',
        fallbackClass,
      ].join(' ')}
    >
      {status !== 'error' && (
        <img
          ref={imgRef}
          src={item.media.src}
          alt=""
          width={item.media.width}
          height={item.media.height}
          loading={isAboveTheFold ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
          className={[
            'h-full w-full object-cover transition-opacity duration-reduced ease-editorial',
            objectPositionClass,
            status === 'loaded' ? 'opacity-100' : 'opacity-0',
          ].join(' ')}
        />
      )}

      <div
        ref={setLabelRef}
        className="absolute inset-x-2 bottom-2 rounded-lg border border-line-strong bg-surface-elevated px-2.5 py-1.5 text-center shadow-sm forced-colors:border-[CanvasText] forced-colors:bg-[Canvas]"
      >
        <span className="block font-sans text-xs font-semibold leading-snug text-ink-primary break-words forced-colors:text-[CanvasText]">
          {item.shortLabel}
        </span>
      </div>
    </div>
  );
}
