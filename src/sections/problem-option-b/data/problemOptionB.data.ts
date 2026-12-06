import { b2bContent } from '../../../data/b2bContent.data';
import type {
  CanonicalOperationalSymptom,
  CanonicalPainPoint,
  CanonicalProblemContent,
} from '../../../data/b2bContent.types';
import type {
  OrbitCardItem,
  ProblemOptionBSectionData,
} from '../types/problemOptionB.types';

export const MAX_ORBIT_ITEMS = 6;
const MAX_PRIMARY_ORBIT_ITEMS = 3;

function buildOrbitItems(
  painPoints: readonly CanonicalPainPoint[],
  operationalSymptoms: readonly CanonicalOperationalSymptom[],
): readonly OrbitCardItem[] {
  const primaryItems: OrbitCardItem[] = painPoints
    .slice(0, MAX_PRIMARY_ORBIT_ITEMS)
    .map((pain) => ({
      id: `orbit-${pain.id}`,
      shortLabel: pain.shortLabel,
      priority: 'primary',
      media: pain.media,
    }));

  const remainingCapacity = Math.max(0, MAX_ORBIT_ITEMS - primaryItems.length);

  const overflowPainItems: OrbitCardItem[] = painPoints
    .slice(MAX_PRIMARY_ORBIT_ITEMS)
    .map((pain) => ({
      id: `orbit-${pain.id}`,
      shortLabel: pain.shortLabel,
      priority: 'secondary',
      media: pain.media,
    }));

  const symptomItems: OrbitCardItem[] = operationalSymptoms.map((symptom) => ({
    id: `orbit-${symptom.id}`,
    shortLabel: symptom.shortLabel,
    priority: 'secondary',
    media: symptom.media,
  }));

  const secondaryItems = [...overflowPainItems, ...symptomItems].slice(
    0,
    remainingCapacity,
  );

  const interleaved: OrbitCardItem[] = [];
  const maxPairs = Math.max(primaryItems.length, secondaryItems.length);

  for (let index = 0; index < maxPairs; index += 1) {
    const primary = primaryItems[index];
    if (primary !== undefined) {
      interleaved.push(primary);
    }

    const secondary = secondaryItems[index];
    if (secondary !== undefined) {
      interleaved.push(secondary);
    }
  }

  return interleaved.slice(0, MAX_ORBIT_ITEMS);
}

export function createProblemOptionBData(
  source: CanonicalProblemContent,
): ProblemOptionBSectionData {
  return {
    sectionAriaLabel: source.sectionAriaLabel,
    eyebrow: source.eyebrow,
    headline: source.headline,
    subcopy: source.subcopy,
    centralCtaLabel: 'Explorar cómo lo resolvemos',
    pauseAnimationLabel: 'Pausar animación',
    resumeAnimationLabel: 'Reanudar animación',
    orbitControlsAriaLabel: 'Control de animación de la órbita visual',
    painPointsListHeadingSrOnly: 'Principales dolores operativos detectados',
    painPoints: source.painPoints,
    orbitItems: buildOrbitItems(
      source.painPoints,
      source.operationalSymptoms,
    ),
  };
}

export const problemOptionBData: ProblemOptionBSectionData =
  createProblemOptionBData(b2bContent.problem);
