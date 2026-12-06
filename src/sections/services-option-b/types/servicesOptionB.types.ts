import type { CanonicalServicePillar } from '../../../data/b2bContent.types';

export interface ServicesOptionBSectionData {
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
  readonly keyPointsHeading: string;
  readonly activePillarBadgeLabel: string;
  readonly pillars: readonly CanonicalServicePillar[];
}

export interface ServicesOptionBSectionProps {
  readonly id?: string;
  readonly data?: ServicesOptionBSectionData;
  readonly isAboveTheFold?: boolean;
  readonly onSimulatedCtaClick?: (serviceId: string) => void;
}
