export type MediaFallbackTone =
  | 'surface-muted'
  | 'surface-accent'
  | 'surface-contrast';

export interface CanonicalMediaAsset {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly objectPosition?: 'center' | 'top' | 'bottom';
  readonly fallbackTone: MediaFallbackTone;
}

export interface CanonicalPainPoint {
  readonly id: string;
  readonly shortLabel: string;
  readonly title: string;
  readonly description: string;
  readonly media: CanonicalMediaAsset;
}

export interface CanonicalOperationalSymptom {
  readonly id: string;
  readonly shortLabel: string;
  readonly media: CanonicalMediaAsset;
}

export interface CanonicalServicePillar {
  readonly id: string;
  readonly categoryLabel: string;
  readonly title: string;
  readonly expandedDescription: string;
  readonly keyPoints: readonly string[];
  readonly simulatedCtaLabel: string;
  readonly media: CanonicalMediaAsset;
}

export interface CanonicalProblemContent {
  readonly sectionAriaLabel: string;
  readonly eyebrow: string;
  readonly headline: string;
  readonly subcopy: string;
  readonly painPoints: readonly CanonicalPainPoint[];
  readonly operationalSymptoms: readonly CanonicalOperationalSymptom[];
}

export interface CanonicalServicesContent {
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly keyPointsHeading: string;
  readonly pillars: readonly CanonicalServicePillar[];
}

export interface CanonicalB2BContent {
  readonly problem: CanonicalProblemContent;
  readonly services: CanonicalServicesContent;
}
