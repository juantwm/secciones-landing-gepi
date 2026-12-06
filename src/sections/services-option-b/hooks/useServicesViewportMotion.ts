import { useEffect, useState } from 'react';

const DESKTOP_MEDIA_QUERY = '(min-width: 1024px)';
const REDUCED_MOTION_MEDIA_QUERY = '(prefers-reduced-motion: reduce)';

export interface ServicesViewportMotionState {
  readonly isDesktop: boolean;
  readonly prefersReducedMotion: boolean;
}

function readMediaMatch(query: string): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }

  return window.matchMedia(query).matches;
}

export function useServicesViewportMotion(): ServicesViewportMotionState {
  const [state, setState] = useState<ServicesViewportMotionState>(() => ({
    isDesktop: readMediaMatch(DESKTOP_MEDIA_QUERY),
    prefersReducedMotion: readMediaMatch(REDUCED_MOTION_MEDIA_QUERY),
  }));

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const desktopMedia = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const reducedMotionMedia = window.matchMedia(REDUCED_MOTION_MEDIA_QUERY);

    const syncState = () => {
      setState({
        isDesktop: desktopMedia.matches,
        prefersReducedMotion: reducedMotionMedia.matches,
      });
    };

    syncState();

    desktopMedia.addEventListener('change', syncState);
    reducedMotionMedia.addEventListener('change', syncState);

    return () => {
      desktopMedia.removeEventListener('change', syncState);
      reducedMotionMedia.removeEventListener('change', syncState);
    };
  }, []);

  return state;
}
