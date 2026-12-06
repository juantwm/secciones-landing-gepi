export type ServiceFallbackTone =
  | 'surface-muted'
  | 'surface-accent'
  | 'surface-contrast';

export interface ServiceMediaAsset {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly objectPosition?: 'center' | 'top' | 'bottom';
  readonly fallbackTone: ServiceFallbackTone;
}

export interface ServiceDetailData {
  readonly expandedDescription: string;
  readonly keyPoints: readonly string[];
  readonly simulatedCtaLabel: string;
  readonly simulatedCtaFeedback: string;
}

export interface ServicePillarItem {
  readonly id: string;
  readonly categoryLabel: string;
  readonly title: string;
  readonly openActionAriaLabel: string;
  readonly media: ServiceMediaAsset;
  readonly detail: ServiceDetailData;
}

export interface ServicesSectionData {
  readonly sectionEyebrow?: string;
  readonly sectionTitle: string;
  readonly sectionSubtitle?: string;
  readonly closeDrawerAriaLabel: string;
  readonly keyPointsHeading: string;
  readonly services: readonly [
    ServicePillarItem,
    ServicePillarItem,
    ServicePillarItem,
  ];
}

export interface ServicesSectionProps {
  readonly id?: string;
  readonly data?: ServicesSectionData;
  readonly isAboveTheFold?: boolean;
  readonly onServiceOpen?: (serviceId: string) => void;
  readonly onSimulatedCtaClick?: (serviceId: string) => void;
}
