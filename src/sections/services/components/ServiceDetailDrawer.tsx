import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useDrawerAccessibility } from '../hooks/useDrawerAccessibility';
import type { ServicePillarItem } from '../types/services.types';
import { CloseIcon } from './ServiceIcons';

export interface ServiceDetailDrawerProps {
  readonly service: ServicePillarItem | null;
  readonly closeDrawerAriaLabel: string;
  readonly keyPointsHeading: string;
  readonly prefersReducedMotion: boolean;
  readonly onClose: () => void;
  readonly onSimulatedCtaClick?: (serviceId: string) => void;
}

export function ServiceDetailDrawer({
  service,
  closeDrawerAriaLabel,
  keyPointsHeading,
  prefersReducedMotion,
  onClose,
  onSimulatedCtaClick,
}: ServiceDetailDrawerProps) {
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const titleId = useId();
  const [isEntered, setIsEntered] = useState(false);
  const [ctaTriggered, setCtaTriggered] = useState(false);

  const isOpen = service !== null;

  useDrawerAccessibility({
    isOpen,
    drawerRef,
    initialFocusRef: closeButtonRef,
    onClose,
  });

  useEffect(() => {
    setCtaTriggered(false);
    if (!isOpen) {
      setIsEntered(false);
      return;
    }

    const frameId = window.requestAnimationFrame(() => {
      setIsEntered(true);
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [isOpen, service?.id]);

  if (!service || typeof document === 'undefined') {
    return null;
  }

  const durationClass = prefersReducedMotion
    ? 'duration-reduced'
    : 'duration-micro';

  const panelMotionClass = prefersReducedMotion
    ? isEntered
      ? 'opacity-100'
      : 'opacity-0'
    : isEntered
      ? 'translate-y-0 opacity-100 md:translate-x-0'
      : 'translate-y-6 opacity-0 md:translate-y-0 md:translate-x-8';

  const getStaggerClass = (delayClass: string): string => {
    if (prefersReducedMotion) {
      return '';
    }
    return `transition-[opacity,transform] duration-micro ease-mechanical ${delayClass} ${
      isEntered ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
    }`;
  };

  const handleSimulatedCta = (): void => {
    setCtaTriggered(true);
    onSimulatedCtaClick?.(service.id);
  };

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-end justify-end md:items-stretch">
      {/* Fondo atenuado (clic fuera cierra el panel) */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 bg-surface-scrim/65 transition-opacity ease-mechanical ${
          prefersReducedMotion ? 'duration-reduced' : 'duration-exit'
        } ${isEntered ? 'opacity-100' : 'opacity-0'}`}
      />

      {/* Panel lateral superpuesto (drawer) con frenado mecánico seco */}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={`relative z-10 flex max-h-[92svh] w-full flex-col overflow-hidden rounded-t-tech-md border border-ink-primary/20 bg-surface-primary text-ink-primary transition-[opacity,transform] ease-mechanical focus:outline-none md:h-full md:max-h-none md:max-w-lg md:rounded-l-tech-md md:rounded-tr-none forced-colors:border-[CanvasText] ${durationClass} ${panelMotionClass}`}
      >
        {/* Cabecera fija */}
        <header className="flex shrink-0 items-start justify-between gap-4 border-b border-ink-primary/15 px-5 py-5 sm:px-8">
          <div className="min-w-0">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-surface-blueprint break-words">
              {service.categoryLabel}
            </p>
            <h2
              id={titleId}
              className="mt-1.5 font-display text-2xl font-semibold leading-[1.12] tracking-[-0.03em] text-ink-primary break-words [overflow-wrap:anywhere] [text-wrap:balance] sm:text-[1.625rem]"
            >
              {service.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={closeDrawerAriaLabel}
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-tech-sm border border-ink-primary/20 bg-surface-elevated text-ink-primary transition-[background-color,border-color,transform] ease-mechanical pointer-fine:hover:border-ink-primary pointer-fine:hover:bg-surface-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-visible forced-colors:border-[ButtonText] forced-colors:focus-visible:outline-[Highlight] ${durationClass} ${
              prefersReducedMotion ? '' : 'active:scale-95'
            }`}
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </header>

        {/* Cuerpo con scroll interno y escalonado mecánico acotado */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-8">
          <p
            className={`max-w-[58ch] font-sans text-base leading-[1.62] text-ink-secondary break-words [text-wrap:pretty] ${getStaggerClass('delay-[40ms]')}`}
          >
            {service.detail.expandedDescription}
          </p>

          <div className={`mt-8 ${getStaggerClass('delay-[80ms]')}`}>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-ink-secondary">
              {keyPointsHeading}
            </h3>
            <ul className="mt-4 space-y-3.5">
              {service.detail.keyPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 font-sans text-sm leading-[1.6] text-ink-primary break-words sm:text-base"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 bg-surface-blueprint forced-colors:bg-[CanvasText]"
                  />
                  <span className="min-w-0 flex-1">{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Pie fijo con CTA simulado y feedback local */}
        <footer
          className={`shrink-0 border-t border-ink-primary/15 bg-surface-secondary/70 px-5 py-5 sm:px-8 ${getStaggerClass('delay-[110ms]')}`}
        >
          <button
            type="button"
            onClick={handleSimulatedCta}
            className={`min-h-[44px] w-full rounded-tech-sm border border-surface-blueprint bg-surface-blueprint px-5 py-3 font-sans text-sm font-semibold leading-snug text-ink-on-blueprint whitespace-normal break-words transition-[background-color,transform] ease-mechanical pointer-fine:hover:bg-surface-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-visible forced-colors:border-[ButtonText] forced-colors:focus-visible:outline-[Highlight] ${durationClass} ${
              prefersReducedMotion ? '' : 'active:scale-[0.988]'
            }`}
          >
            {service.detail.simulatedCtaLabel}
          </button>

          <div aria-live="polite" className="min-h-[1.25rem]">
            {ctaTriggered && (
              <p
                role="status"
                className="mt-3 font-sans text-xs leading-relaxed text-ink-secondary break-words"
              >
                {service.detail.simulatedCtaFeedback}
              </p>
            )}
          </div>
        </footer>
      </div>
    </div>,
    document.body,
  );
}
