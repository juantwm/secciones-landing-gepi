export type FallbackTone =
  | 'surface-muted'
  | 'surface-accent'
  | 'surface-contrast';

export interface MediaAsset {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly objectPosition?: 'center' | 'top' | 'bottom';
  readonly fallbackTone: FallbackTone;
}

export type ParallaxAnchor =
  | 'top-left'
  | 'top-right'
  | 'mid-left'
  | 'mid-right'
  | 'bottom-left'
  | 'bottom-right';

export interface FloatingManifestoCardData {
  readonly id: string;
  readonly anchor: ParallaxAnchor;
  readonly parallaxFactor: number;
  readonly optionalLabel?: string;
  readonly media: MediaAsset;
}

export interface PainPointItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly media: MediaAsset;
}

export interface ProblemSectionData {
  readonly sectionAriaLabel: string;
  readonly manifestoEyebrow?: string;
  readonly manifestoHeadline: string;
  readonly manifestoSubcopy?: string;
  readonly floatingCards: readonly FloatingManifestoCardData[];
  readonly painPoints: readonly PainPointItem[];
}

export interface ProblemSectionProps {
  readonly id?: string;
  readonly data?: ProblemSectionData;
  readonly isAboveTheFold?: boolean;
}
