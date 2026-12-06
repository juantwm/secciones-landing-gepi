import { useCallback, useId, useState } from 'react';
import { ServiceCard } from './components/ServiceCard';
import { ServiceDetailDrawer } from './components/ServiceDetailDrawer';
import { servicesData } from './data/services.data';
import { useReducedMotion } from './hooks/useReducedMotion';
import type { ServicesSectionProps } from './types/services.types';

export function ServicesSection({
  id = 'servicios',
  data = servicesData,
  isAboveTheFold = false,
  onServiceOpen,
  onSimulatedCtaClick,
}: ServicesSectionProps) {
  const headingId = useId();
  const prefersReducedMotion = useReducedMotion();
  const [activeServiceId, setActiveServiceId] = useState<string | null>(null);

  const activeService =
    data.services.find((service) => service.id === activeServiceId) ?? null;

  const handleSelectService = useCallback(
    (serviceId: string) => {
      setActiveServiceId(serviceId);
      onServiceOpen?.(serviceId);
    },
    [onServiceOpen],
  );

  const handleCloseDrawer = useCallback(() => {
    setActiveServiceId(null);
  }, []);

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="border-t border-accent-cyan/20 bg-surface-blueprint bg-[linear-gradient(to_right,rgb(var(--color-accent-cyan)/0.07)_1px,transparent_1px),linear-gradient(to_bottom,rgb(var(--color-accent-cyan)/0.07)_1px,transparent_1px)] bg-[size:40px_40px] py-20 text-ink-on-blueprint sm:py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-editorial-wide px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          {data.sectionEyebrow && (
            <p className="inline-block max-w-full border border-accent-cyan/30 bg-surface-deep/65 px-3 py-1 font-mono text-xs font-medium uppercase tracking-[0.11em] text-accent-cyan break-words [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)] forced-colors:border-[CanvasText] forced-colors:bg-[Canvas] forced-colors:text-[CanvasText]">
              {data.sectionEyebrow}
            </p>
          )}
          <h2
            id={headingId}
            className="mt-5 font-display text-[1.875rem] font-semibold leading-[1.1] tracking-[-0.03em] text-ink-on-blueprint break-words [overflow-wrap:anywhere] [text-wrap:balance] sm:text-5xl sm:leading-[1.06] lg:text-[3.5rem] lg:leading-[1.06] xl:text-[4rem]"
          >
            {data.sectionTitle}
          </h2>
          {data.sectionSubtitle && (
            <p className="mt-6 max-w-[58ch] font-sans text-base leading-[1.65] tracking-[0.005em] text-ink-on-blueprint-muted break-words [text-wrap:pretty] sm:text-lg">
              {data.sectionSubtitle}
            </p>
          )}
        </header>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-6">
          {data.services.map((service, index) => (
            <div
              key={service.id}
              className={
                index === 2 ? 'h-full md:col-span-2 lg:col-span-1' : 'h-full'
              }
            >
              <ServiceCard
                service={service}
                isOpen={activeServiceId === service.id}
                prefersReducedMotion={prefersReducedMotion}
                isAboveTheFold={isAboveTheFold}
                onSelect={handleSelectService}
              />
            </div>
          ))}
        </div>
      </div>

      <ServiceDetailDrawer
        service={activeService}
        closeDrawerAriaLabel={data.closeDrawerAriaLabel}
        keyPointsHeading={data.keyPointsHeading}
        prefersReducedMotion={prefersReducedMotion}
        onClose={handleCloseDrawer}
        onSimulatedCtaClick={onSimulatedCtaClick}
      />
    </section>
  );
}
