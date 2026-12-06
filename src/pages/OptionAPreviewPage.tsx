import { ProblemSection } from '../sections/problem';
import { ServicesSection } from '../sections/services';

export function OptionAPreviewPage() {
  return (
    <main className="min-h-svh bg-surface-primary text-ink-primary">
      <h1 className="sr-only">
        GEPI Software — Validación Opción A: Problema y Servicios
      </h1>
      <ProblemSection isAboveTheFold />
      <ServicesSection />
    </main>
  );
}
