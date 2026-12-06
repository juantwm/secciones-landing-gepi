import { b2bContent } from '../../../data/b2bContent.data';
import type { CanonicalServicesContent } from '../../../data/b2bContent.types';
import type { ServicesOptionBSectionData } from '../types/servicesOptionB.types';

export function createServicesOptionBData(
  source: CanonicalServicesContent,
): ServicesOptionBSectionData {
  return {
    eyebrow: source.eyebrow,
    title: source.title,
    subtitle: source.subtitle,
    keyPointsHeading: source.keyPointsHeading,
    activePillarBadgeLabel: 'Activo',
    pillars: source.pillars,
  };
}

export const servicesOptionBData: ServicesOptionBSectionData =
  createServicesOptionBData(b2bContent.services);
