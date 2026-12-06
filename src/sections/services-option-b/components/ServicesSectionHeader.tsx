export interface ServicesSectionHeaderProps {
  readonly headingId: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly subtitle: string;
}

export function ServicesSectionHeader({
  headingId,
  eyebrow,
  title,
  subtitle,
}: ServicesSectionHeaderProps) {
  return (
    <header className="w-full max-w-3xl">
      <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-ink-muted break-words">
        {eyebrow}
      </p>

      <h2
        id={headingId}
        className="mt-3 font-display text-2xl font-semibold leading-tight tracking-tight text-ink-primary break-words sm:text-3xl lg:text-4xl"
      >
        {title}
      </h2>

      <p className="mt-4 max-w-prose font-sans text-base leading-relaxed text-ink-secondary break-words sm:text-lg">
        {subtitle}
      </p>
    </header>
  );
}
