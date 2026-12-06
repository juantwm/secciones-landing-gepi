import { useEffect, useRef, useState } from 'react';

export type StickyImageStatus = 'loading' | 'loaded' | 'error';

export interface StickyImageLoaderState {
  readonly status: StickyImageStatus;
  readonly loadedSrc: string | null;
}

export function useStickyImageLoader(src: string): StickyImageLoaderState {
  const cacheRef = useRef<Map<string, 'loaded' | 'error'>>(new Map());
  const requestTokenRef = useRef<number>(0);

  const [state, setState] = useState<StickyImageLoaderState>(() => {
    const cached = cacheRef.current.get(src);
    if (cached === 'loaded') {
      return { status: 'loaded', loadedSrc: src };
    }
    if (cached === 'error') {
      return { status: 'error', loadedSrc: null };
    }
    return { status: 'loading', loadedSrc: null };
  });

  useEffect(() => {
    if (!src || typeof window === 'undefined') {
      setState({ status: 'error', loadedSrc: null });
      return;
    }

    const token = ++requestTokenRef.current;
    const cached = cacheRef.current.get(src);

    if (cached === 'loaded') {
      setState({ status: 'loaded', loadedSrc: src });
      return;
    }

    if (cached === 'error') {
      setState({ status: 'error', loadedSrc: null });
      return;
    }

    // Immediately switch to placeholder for the newly active pillar (never freeze previous image)
    setState({ status: 'loading', loadedSrc: null });

    const img = new window.Image();
    img.decoding = 'async';

    const handleLoad = () => {
      cacheRef.current.set(src, 'loaded');
      // Discard stale completion if active pillar has already changed
      if (token !== requestTokenRef.current) {
        return;
      }
      setState({ status: 'loaded', loadedSrc: src });
    };

    const handleError = () => {
      cacheRef.current.set(src, 'error');
      if (token !== requestTokenRef.current) {
        return;
      }
      setState({ status: 'error', loadedSrc: null });
    };

    img.onload = handleLoad;
    img.onerror = handleError;
    img.src = src;

    if (img.complete && img.naturalWidth > 0) {
      handleLoad();
    }

    return () => {
      requestTokenRef.current += 1;
      img.onload = null;
      img.onerror = null;
    };
  }, [src]);

  return state;
}
