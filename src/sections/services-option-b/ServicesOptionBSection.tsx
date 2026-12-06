import { useMemo, useRef } from 'react';
import { ServicePillarBlock } from './components/ServicePillarBlock';
import { ServicesSectionHeader } from './components/ServicesSectionHeader';
import { ServiceStickyVisualStage } from './components/ServiceStickyVisualStage';
import { servicesOptionBData } from './data/servicesOptionB.data';
import { useActiveServicePillar } from './hooks/useActiveServicePillar';
import { useServicesViewportMotion } from './hooks/useServicesViewportMotion';
import type { ServicesOptionBSectionProps } from './types/servicesOptionB.types';

export function ServicesOptionBSection({
  id = 'servicios',
  data = servicesOptionBData,
  isAboveTheFold = false,
  onSimulatedCtaClick,
}: ServicesOptionBSectionProps) {
  const splitContainerRef = useRef<HTMLDivElement | null>(null);
  const pillarRefs = useRef<(HTMLElement | null)[]>([]);

  const { isDesktop, prefersReducedMotion } = useServicesViewportMotion();

  const pillarIds = useMemo(
    () => data.pillars.map((pillar) => pillar.id),
    [data.pillars],
  );

  const { activeServiceId, activateByFocus } = useActiveServicePillar({
    containerRef: splitContainerRef,
    itemRefs: pillarRefs,
    pillarIds,
    isDesktop,
  });

  const activeIndex = Math.max(
    0,
    data.pillars.findIndex((pillar) => pillar.id === activeServiceId),
  );
  const activePillar = data.pillars[activeIndex] ?? data.pillars[0];

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="relative w-full overflow-x-clip bg-surface-secondary py-16 text-ink-primary sm:py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-editorial px-4 sm:px-6 lg:px-8">
        <ServicesSectionHeader
          headingId={`${id}-heading`}
          eyebrow={data.eyebrow}
          title={data.title}
          subtitle={data.subtitle}
        />

        <div
          ref={splitContainerRef}
          className="mt-10 sm:mt-12 lg:mt-16 lg:grid lg:grid-cols-12 lg:items-start lg:gap-12"
        >
          {isDesktop && activePillar && (
            <ServiceStickyVisualStage
              activePillar={activePillar}
              activeIndex={activeIndex}
              total={data.pillars.length}
              prefersReducedMotion={prefersReducedMotion}
            />
          )}

          <div className="flex flex-col gap-8 sm:gap-10 lg:col-span-7 lg:gap-16">
            {data.pillars.map((pillar, index) => (
              <ServicePillarBlock
                key={pillar.id}
                pillar={pillar}
                index={index}
                total={data.pillars.length}
                keyPointsHeading={data.keyPointsHeading}
                activeBadgeLabel={data.activePillarBadgeLabel}
                isActive={pillar.id === activeServiceId}
                isDesktop={isDesktop}
                isAboveTheFold={isAboveTheFold}
                prefersReducedMotion={prefersReducedMotion}
                onCtaFocus={isDesktop ? activateByFocus : undefined}
                onCtaClick={onSimulatedCtaClick}
                containerRef={(node) => {
                  pillarRefs.current[index] = node;
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
