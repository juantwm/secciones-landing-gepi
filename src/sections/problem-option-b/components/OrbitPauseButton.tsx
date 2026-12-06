import type { Ref } from 'react';
import { PauseIcon, PlayIcon } from './OrbitIcons';

export interface OrbitPauseButtonProps {
  readonly isPaused: boolean;
  readonly pauseLabel: string;
  readonly resumeLabel: string;
  readonly controlsAriaLabel: string;
  readonly onToggle: () => void;
  readonly onFocusChange?: (isFocused: boolean) => void;
  readonly buttonRef?: Ref<HTMLButtonElement>;
}

export function OrbitPauseButton({
  isPaused,
  pauseLabel,
  resumeLabel,
  controlsAriaLabel,
  onToggle,
  onFocusChange,
  buttonRef,
}: OrbitPauseButtonProps) {
  return (
    <div
      role="group"
      aria-label={controlsAriaLabel}
      className="mt-4 flex justify-center"
    >
      <button
        ref={buttonRef}
        type="button"
        aria-pressed={isPaused}
        onClick={onToggle}
        onFocus={() => onFocusChange?.(true)}
        onBlur={() => onFocusChange?.(false)}
        className={[
          'inline-flex min-h-[44px] max-w-full items-center justify-center gap-2 rounded-pill border border-line-strong bg-surface-elevated px-4 py-2 text-center font-sans text-xs font-semibold text-ink-primary whitespace-normal break-words shadow-sm',
          'transition-colors duration-micro ease-editorial pointer-fine:hover:bg-surface-secondary',
          'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-focus-visible',
          'forced-colors:border-[ButtonText]',
        ].join(' ')}
      >
        {isPaused ? <PlayIcon /> : <PauseIcon />}
        <span>{isPaused ? resumeLabel : pauseLabel}</span>
      </button>
    </div>
  );
}
