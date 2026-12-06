import { ProblemOptionBSection } from '../sections/problem-option-b';
import { ServicesOptionBSection } from '../sections/services-option-b';

export function OptionBPreviewPage() {
  return (
    <main className="min-h-svh bg-surface-primary text-ink-primary">
      <h1 className="sr-only">
        GEPI Software — Validación Opción B: Problema y Servicios
      </h1>
      <ProblemOptionBSection id="problema" isAboveTheFold />
      <ServicesOptionBSection id="servicios" />
    </main>
  );
}
