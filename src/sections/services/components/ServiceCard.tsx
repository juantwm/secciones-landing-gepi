import type { ServicePillarItem } from '../types/services.types';
import { ServiceBlueprintGraphic } from './ServiceBlueprintGraphics';
import { ArrowUpRightIcon } from './ServiceIcons';

export interface ServiceCardProps {
  readonly service: ServicePillarItem;
  readonly isOpen: boolean;
  readonly prefersReducedMotion: boolean;
  readonly isAboveTheFold: boolean;
  readonly onSelect: (serviceId: string) => void;
}

export function ServiceCard({
  service,
  isOpen,
  prefersReducedMotion,
  onSelect,
}: ServiceCardProps) {
  const durationClass = prefersReducedMotion
    ? 'duration-reduced'
    : 'duration-micro';

  return (
    <article className="h-full">
      <button
        type="button"
        onClick={() => onSelect(service.id)}
        aria-label={service.openActionAriaLabel}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        data-open={isOpen ? 'true' : 'false'}
        className={`group relative flex h-full min-h-[26rem] w-full flex-col justify-between gap-8 overflow-hidden rounded-tech-md border bg-surface-deep p-5 text-left transition-[transform,border-color] ease-mechanical sm:min-h-[30rem] sm:p-8 lg:min-h-[38rem] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-on-blueprint forced-colors:border-[ButtonText] forced-colors:focus-visible:outline-[Highlight] ${durationClass} ${
          prefersReducedMotion ? '' : 'active:scale-[0.988]'
        } ${
          isOpen
            ? 'border-accent-cyan ring-1 ring-accent-cyan'
            : 'border-accent-cyan/30 pointer-fine:hover:border-accent-cyan'
        }`}
      >
        {/* Top-edge mechanical lock rail (GPU scaleX only) */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] origin-left bg-accent-cyan forced-colors:bg-[Highlight] ${
            prefersReducedMotion
              ? isOpen
                ? 'opacity-100'
                : 'opacity-0'
              : `transition-transform duration-micro ease-mechanical ${
                  isOpen
                    ? 'scale-x-100'
                    : 'scale-x-0 pointer-fine:group-hover:scale-x-100'
                }`
          }`}
        />

        {/* Plano técnico SVG dedicado al pilar de servicio (movimiento en hijo, tarjeta anclada) */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 h-full w-full transition-transform ease-mechanical ${durationClass} ${
            prefersReducedMotion
              ? ''
              : 'pointer-fine:group-hover:-translate-y-1 pointer-fine:group-hover:scale-[1.035]'
          }`}
        >
          <ServiceBlueprintGraphic serviceId={service.id} />
        </div>

        {/* Contraste inferior acotado para lectura WCAG AAA del titular sin tapar el diagrama */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-surface-deep via-surface-deep/90 to-transparent"
        />

        {/* Etiqueta superior con corte diagonal a 45° */}
        <div className="relative z-10 min-w-0">
          <span className="inline-block max-w-full break-words border border-accent-cyan/40 bg-surface-deep/90 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent-cyan [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)] forced-colors:border-[CanvasText] forced-colors:bg-[Canvas] forced-colors:text-[CanvasText]">
            {service.categoryLabel}
          </span>
        </div>

        {/* Título destacado + indicador mecánico con relevo diagonal de flecha */}
        <div className="relative z-10 flex items-end justify-between gap-4 border-t border-accent-cyan/25 pt-5 forced-colors:border-[CanvasText] forced-colors:bg-[Canvas] forced-colors:px-3 forced-colors:py-2.5">
          <h3
            className={`min-w-0 flex-1 break-words [overflow-wrap:anywhere] font-display text-2xl font-semibold leading-[1.12] tracking-[-0.03em] text-ink-on-blueprint [text-wrap:balance] sm:text-[1.75rem] lg:text-[2rem] forced-colors:text-[CanvasText] ${
              prefersReducedMotion
                ? ''
                : 'transition-transform duration-micro ease-mechanical pointer-fine:group-hover:-translate-y-0.5'
            }`}
          >
            {service.title}
          </h3>

          <span
            aria-hidden="true"
            className={`relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-tech-sm border transition-[background-color,border-color,color,transform] ease-mechanical forced-colors:border-[ButtonText] ${durationClass} ${
              prefersReducedMotion ? '' : 'active:scale-95'
            } ${
              isOpen
                ? 'border-accent-cyan bg-accent-cyan text-surface-deep'
                : 'border-accent-cyan/55 bg-surface-deep/85 text-ink-on-blueprint pointer-fine:group-hover:border-accent-cyan pointer-fine:group-hover:bg-accent-cyan pointer-fine:group-hover:text-surface-deep'
            }`}
          >
            {prefersReducedMotion ? (
              <ArrowUpRightIcon className="h-5 w-5" />
            ) : (
              <>
                <ArrowUpRightIcon
                  className={`h-5 w-5 transition-[transform,opacity] duration-micro ease-mechanical ${
                    isOpen
                      ? 'translate-x-5 -translate-y-5 opacity-0'
                      : 'translate-x-0 translate-y-0 opacity-100 pointer-fine:group-hover:translate-x-5 pointer-fine:group-hover:-translate-y-5 pointer-fine:group-hover:opacity-0'
                  }`}
                />
                <ArrowUpRightIcon
                  className={`absolute h-5 w-5 transition-[transform,opacity] duration-micro ease-mechanical ${
                    isOpen
                      ? 'translate-x-0 translate-y-0 opacity-100'
                      : '-translate-x-5 translate-y-5 opacity-0 pointer-fine:group-hover:translate-x-0 pointer-fine:group-hover:translate-y-0 pointer-fine:group-hover:opacity-100'
                  }`}
                />
              </>
            )}
          </span>
        </div>
      </button>
    </article>
  );
}
