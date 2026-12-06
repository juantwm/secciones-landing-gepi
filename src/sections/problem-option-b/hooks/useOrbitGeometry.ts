import { useEffect, useState, type RefObject } from 'react';

const EDGE_PADDING_PX = 16;
const SAFE_GAP_PX = 24;

const COMPACT_CARD_WIDTH = 168;
const COMPACT_CARD_HEIGHT = 124;
const REGULAR_CARD_WIDTH = 196;
const REGULAR_CARD_HEIGHT = 144;

export interface OrbitGeometry {
  readonly radiusX: number;
  readonly radiusY: number;
  readonly cardWidth: number;
  readonly cardHeight: number;
  readonly stageMinHeight: number;
  readonly isReady: boolean;
}

const DEFAULT_GEOMETRY: OrbitGeometry = {
  radiusX: 380,
  radiusY: 220,
  cardWidth: REGULAR_CARD_WIDTH,
  cardHeight: REGULAR_CARD_HEIGHT,
  stageMinHeight: 620,
  isReady: false,
};

function computeOrbitGeometry(
  stageWidth: number,
  safeWidth: number,
  safeHeight: number,
  viewportHeight: number,
): OrbitGeometry {
  const isCompact = viewportHeight < 740 || stageWidth < 1100;
  const cardWidth = isCompact ? COMPACT_CARD_WIDTH : REGULAR_CARD_WIDTH;
  const cardHeight = isCompact ? COMPACT_CARD_HEIGHT : REGULAR_CARD_HEIGHT;

  const maxRadiusX = Math.max(
    0,
    (stageWidth - cardWidth) / 2 - EDGE_PADDING_PX,
  );
  const desiredRadiusX = Math.max(
    safeWidth * 0.52 + cardWidth * 0.5 + SAFE_GAP_PX,
    stageWidth * 0.4,
  );
  const radiusX = Math.min(maxRadiusX, desiredRadiusX);

  const minVerticalClearance =
    safeHeight * 0.56 + cardHeight * 0.55 + SAFE_GAP_PX;
  const baseRadiusY = isCompact
    ? Math.max(minVerticalClearance, 210)
    : Math.max(minVerticalClearance, 245);

  // Check diagonal clearance against inner text bounds so cards never cover central copy
  const innerHalfW = safeWidth * 0.44 + cardWidth * 0.48;
  const innerHalfH = safeHeight * 0.46 + cardHeight * 0.48;
  let radiusY = baseRadiusY;

  if (radiusX > innerHalfW + 16) {
    const ratioX = innerHalfW / radiusX;
    const sinAtCorner = Math.sqrt(Math.max(0.16, 1 - ratioX * ratioX));
    const diagonalRequiredRy = innerHalfH / sinAtCorner;
    radiusY = Math.max(baseRadiusY, Math.min(diagonalRequiredRy, baseRadiusY * 1.28));
  }

  const stageMinHeight = Math.ceil(
    radiusY * 2 + cardHeight + EDGE_PADDING_PX * 2,
  );

  return {
    radiusX,
    radiusY,
    cardWidth,
    cardHeight,
    stageMinHeight,
    isReady: stageWidth > 0 && radiusX > 0 && radiusY > 0,
  };
}

export function useOrbitGeometry(
  stageRef: RefObject<HTMLDivElement | null>,
  centralBlockRef: RefObject<HTMLDivElement | null>,
  isDesktop: boolean,
): OrbitGeometry {
  const [geometry, setGeometry] = useState<OrbitGeometry>(DEFAULT_GEOMETRY);

  useEffect(() => {
    if (!isDesktop || typeof window === 'undefined') {
      return;
    }

    const stageEl = stageRef.current;
    const centralEl = centralBlockRef.current;

    if (!stageEl || !centralEl) {
      return;
    }

    const measure = () => {
      const stageRect = stageEl.getBoundingClientRect();
      const centralRect = centralEl.getBoundingClientRect();

      const next = computeOrbitGeometry(
        stageRect.width,
        centralRect.width,
        centralRect.height,
        window.innerHeight,
      );

      setGeometry((prev) => {
        if (
          prev.isReady === next.isReady &&
          Math.abs(prev.radiusX - next.radiusX) < 1 &&
          Math.abs(prev.radiusY - next.radiusY) < 1 &&
          prev.cardWidth === next.cardWidth &&
          prev.cardHeight === next.cardHeight &&
          prev.stageMinHeight === next.stageMinHeight
        ) {
          return prev;
        }
        return next;
      });
    };

    measure();

    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            measure();
          })
        : null;

    resizeObserver?.observe(stageEl);
    resizeObserver?.observe(centralEl);
    window.addEventListener('resize', measure, { passive: true });

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [centralBlockRef, isDesktop, stageRef]);

  return geometry;
}
