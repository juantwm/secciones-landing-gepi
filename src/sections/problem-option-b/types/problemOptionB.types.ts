import type {
  CanonicalMediaAsset,
  CanonicalPainPoint,
} from '../../../data/b2bContent.types';

export type OrbitItemPriority = 'primary' | 'secondary';

export interface OrbitCardItem {
  readonly id: string;
  readonly shortLabel: string;
  readonly priority: OrbitItemPriority;
  readonly media: CanonicalMediaAsset;
}

export interface ProblemOptionBSectionData {
  readonly sectionAriaLabel: string;
  readonly eyebrow: string;
  readonly headline: string;
  readonly subcopy: string;
  readonly centralCtaLabel: string;
  readonly pauseAnimationLabel: string;
  readonly resumeAnimationLabel: string;
  readonly orbitControlsAriaLabel: string;
  readonly painPointsListHeadingSrOnly: string;
  readonly painPoints: readonly CanonicalPainPoint[];
  readonly orbitItems: readonly OrbitCardItem[];
}

export interface ProblemOptionBSectionProps {
  readonly id?: string;
  readonly data?: ProblemOptionBSectionData;
  readonly isAboveTheFold?: boolean;
  readonly onCentralCtaClick?: () => void;
}
