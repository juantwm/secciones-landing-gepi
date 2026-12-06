# Lista de Tareas Atómicas — Opción A: Secciones 3 (Problema/Dolor) y 4 (Servicios)

**Proyecto:** Landing Page — GEPI Software  
**Identificador:** `001-opcion-a-problema-servicios`  
**Especificación fuente:** `specs/001-opcion-a-problema-servicios/spec.md`  
**Plan técnico:** `specs/001-opcion-a-problema-servicios/plan.md`  
**Documentos rectores:** `docs/constitucion.md` y `docs/AGENTS.md`

> **Protocolo de ejecución (`docs/AGENTS.md` #6):** Ejecutar **una sola tarea a la vez** en orden de dependencia. Al finalizar cada tarea, correr sus validaciones obligatorias, marcar el checkbox como `[x]` y detenerse antes de iniciar la siguiente. Las **Fase 2 (Sección 3)** y **Fase 3 (Sección 4)** son estrictamente independientes entre sí (cero imports ni estilos acoplados) y pueden ejecutarse en paralelo una vez cerrada la Fase 1.

---

## Fase 1 — Base del Proyecto, Tokens Globales y Medios de Prueba

- [x] **T-01: Inicializar proyecto base Vite + React + TypeScript (strict) + Tailwind CSS** *(~20 min)*
  - **Cubre:** `RF-1` | `RNF: Aislamiento y tokens de diseño`, `RNF: Rendimiento`
  - **Archivos a crear/modificar:** `package.json`, `tsconfig.json`, `vite.config.ts`, `tailwind.config.ts`, `index.html`, `src/main.tsx`, `src/index.css`, `src/App.tsx`
  - **Alcance:** Configurar el stack acotado de `docs/constitucion.md` #1 con `strict: true` en TypeScript (sin `any`), Tailwind CSS y Vite, sin instalar librerías externas de animación, UI ni íconos. Configurar `lang="es"` en `index.html`.
  - **Hecho cuando:** `npx tsc --noEmit` y `npm run build` finalizan con código de salida `0`, `package.json` no incluye librerías fuera del stack base y la app inicial renderiza sin errores en consola.

- [x] **T-02: Definir tokens globales de diseño y variantes utilitarias en Tailwind** *(~25 min)*
  - **Cubre:** `RF-1`, `RF-5`, `RF-8`, `RF-9` | `RNF: Aislamiento y tokens de diseño`, `RNF: Accesibilidad`, `RNF: Movimiento reducido`
  - **Archivos a crear/modificar:** `src/styles/tokens.css`, `tailwind.config.ts`, `src/index.css`
  - **Alcance:** Declarar todos los tokens semánticos del Plan Sección 4.1 (`surface-primary/secondary/elevated/scrim`, `fallback-muted/accent/contrast`, `ink-primary/secondary/muted/inverse`, `line-subtle/strong`, `accent-primary/on-primary`, `focus-visible`, tipografías `font-display/sans/mono`, `max-w-editorial`, `rounded-card/pill`, `shadow-editorial/drawer`, duraciones `duration-micro` 280ms / `duration-stage` 400ms / `duration-reduced` 120ms y `ease-editorial`). Registrar soporte para puntero fino (`@media (hover: hover) and (pointer: fine)`). No incluir estilos globales específicos de ninguna sección.
  - **Hecho cuando:** `npx tsc --noEmit` y `npm run build` pasan sin errores, todos los tokens semánticos están disponibles como clases de Tailwind y el contraste de pares `ink`/`surface` cumple WCAG AA (≥ 4.5:1 texto normal, ≥ 3:1 texto grande).

- [x] **T-03: Preparar recursos visuales editoriales de prueba con proporciones controladas** *(~20 min)*
  - **Cubre:** `RF-2`, `RF-3`, `RF-4`, `RF-8` | `RNF: Rendimiento y Core Web Vitals`
  - **Archivos a crear/modificar:** `public/assets/option-a/manifesto-1.webp` a `manifesto-4.webp`, `public/assets/option-a/pain-1.webp` a `pain-3.webp`, `public/assets/option-a/service-1.webp` a `service-3.webp`
  - **Alcance:** Incorporar visuales editoriales ligeros de prueba en formato WebP con dimensiones explícitas conocidas y relaciones de aspecto consistentes para manifiesto, 3 dolores operativos y 3 tarjetas verticales de servicio, listos para validar carga normal, `loading="lazy"`, encuadre `object-cover` y respaldo ante error/carga lenta.
  - **Hecho cuando:** Los 10 archivos existen en `public/assets/option-a/` con peso optimizado, relaciones de aspecto consistentes y `npm run build` los copia correctamente al directorio de distribución sin advertencias.

---

## Fase 2 — Módulo Aislado: Sección 3 (`src/sections/problem/`)
*(Prohibido importar archivos o estilos desde `src/sections/services/`)*

- [x] **T-04: Crear tipos estrictos y datos B2B genéricos en español de la Sección 3** *(~20 min)*
  - **Cubre:** `RF-1`, `RF-2`, `RF-3`, `RF-7`, `RF-8` | `RNF: Aislamiento y tokens de diseño`
  - **Archivos a crear/modificar:** `src/sections/problem/types/problem.types.ts`, `src/sections/problem/data/problem.data.ts`
  - **Alcance:** Implementar las interfaces `MediaAsset`, `ParallaxAnchor`, `FloatingManifestoCardData`, `PainPointItem`, `ProblemSectionData` y `ProblemSectionProps` sin `any`. Poblar `problem.data.ts` con copy B2B genérico realista en español (manifiesto, 4 tarjetas flotantes y 3 dolores operativos con sus referencias a `public/assets/option-a/`, dimensiones explícitas y `fallbackTone`).
  - **Hecho cuando:** `npx tsc --noEmit` pasa con cero errores, todos los textos visibles y `alt` están en español dentro de `problem.data.ts`, todos los identificadores están en inglés técnico y no existe ningún import fuera de `src/sections/problem/`.

- [x] **T-05: Implementar hooks de entorno, parallax acotado y detección de dolor activo (40%–60%)** *(~30 min)*
  - **Cubre:** `RF-2`, `RF-3`, `RF-9` | `RNF: Rendimiento y Core Web Vitals`, `RNF: Movimiento reducido`
  - **Archivos a crear/modificar:** `src/sections/problem/hooks/useViewportMotionState.ts`, `src/sections/problem/hooks/useParallaxProgress.ts`, `src/sections/problem/hooks/useActivePainPoint.ts`
  - **Alcance:**
    - `useViewportMotionState`: suscribe listeners reactivos de `matchMedia` para `(min-width: 1024px)` y `(prefers-reduced-motion: reduce)` reaccionando en caliente durante la sesión.
    - `useParallaxProgress`: calcula progreso `[0..1]` en `requestAnimationFrame` con listener `{ passive: true }` y compuerta `IntersectionObserver`, acotado a `±42px`, reversible, y desactivado automáticamente en `<1024px` o con movimiento reducido.
    - `useActivePainPoint`: mide en `rAF` (con compuerta `IntersectionObserver`) el bloque cuyo centro vertical está más cercano al centro del viewport (banda central `40%–60%`), evitando parpadeos en bordes y resolviendo saltos rápidos sin colas.
  - **Hecho cuando:** `npx tsc --noEmit` y `npm run build` pasan sin errores, todos los listeners y `rAF` se limpian correctamente en el desmontaje y `useViewportMotionState` refleja cambios en vivo de `prefers-reduced-motion` y de ancho `<1024px`/`>=1024px`.

- [x] **T-06: Construir estructura mobile-first del Manifiesto y tarjetas de dolor de la Sección 3** *(~30 min)*
  - **Cubre:** `RF-1`, `RF-2`, `RF-3`, `RF-7`, `RF-8`, `RF-9` | `RNF: Responsive`, `RNF: Accesibilidad`
  - **Archivos a crear/modificar:** `src/sections/problem/components/FloatingVisualCard.tsx`, `src/sections/problem/components/ManifestoHero.tsx`, `src/sections/problem/components/PainPointCard.tsx`, `src/sections/problem/ProblemSection.tsx`
  - **Alcance:**
    - `ManifestoHero`: H2 en flujo vertical limpio en `<1024px` (sin tarjetas flotantes ni parallax; precedencia móvil sobre movimiento reducido); en `>=1024px`, 4 tarjetas flotantes en carriles perimetrales con zona segura central sobre el H2, aplicando `translate3d` desde `useParallaxProgress` (o posición fija estática si `prefers-reduced-motion`).
    - `FloatingVisualCard`: dimensiones explícitas, encuadre `object-cover`, prioridad controlada por `isAboveTheFold` y respaldo tonal por tokens ante carga/error.
    - `PainPointCard`: numeración dinámica `01/03` derivada de `painPoints.length`, encabezado H3, descripción breve con corte seguro de palabras largas, estado visual de énfasis cuando está activo y visual asociado apilado en `<1024px`.
  - **Hecho cuando:** `npx tsc --noEmit` y `npm run build` pasan; en móvil (`320px–767px`) y tablet (`768px–1023px`) no hay tarjetas flotantes, sticky ni desbordamiento horizontal; en escritorio (`>=1024px`) el parallax es suave, reversible y nunca tapa el H2; con `prefers-reduced-motion` las tarjetas quedan estáticas en escritorio y ocultas en `<1024px`.

- [x] **T-07: Implementar bloque split sticky con placeholder inmediato y barrel público de Sección 3** *(~30 min)*
  - **Cubre:** `RF-1`, `RF-3`, `RF-8`, `RF-9` | `RNF: Rendimiento y Core Web Vitals`, `RNF: Responsive`, `RNF: Accesibilidad`, `RNF: Movimiento reducido`
  - **Archivos a crear/modificar:** `src/sections/problem/components/StickyVisualStage.tsx`, `src/sections/problem/components/PainPointsTrack.tsx`, `src/sections/problem/ProblemSection.tsx`, `src/sections/problem/index.ts`
  - **Alcance:**
    - `StickyVisualStage` (`>=1024px`): contenedor `lg:sticky lg:top-[15svh]` con `max-h-[calc(100svh-8rem)]`, `aria-hidden="true"` (silencioso para lectores de pantalla), transición `opacity`/`transform` en 400ms (o ≤ 120ms solo `opacity` con `prefers-reduced-motion`), mapa de imágenes cargadas y respaldo visual inmediato si el nuevo dolor aún está descargando (sin congelar nunca la imagen anterior).
    - `PainPointsTrack`: flujo apilado en `<1024px` y split sticky de 2 columnas en `>=1024px` con desanclaje natural al final del último dolor.
    - `index.ts`: exportar únicamente `ProblemSection` y sus tipos públicos (`id = "problema"` por defecto).
  - **Hecho cuando:** `npx tsc --noEmit` y `npm run build` pasan; en escritorio (`1024px`, `1280×650`, `1440px`, `2560px`) el visual se sincroniza en la banda `40%–60%`, se desancla limpiamente al final, muestra placeholder inmediato bajo throttling Slow 3G, respeta `prefers-reduced-motion` y no tiene imports desde `src/sections/services/`.

---

## Fase 3 — Módulo Aislado: Sección 4 (`src/sections/services/`)
*(Independiente de la Fase 2; prohibido importar archivos o estilos desde `src/sections/problem/`)*

- [x] **T-08: Crear tipos estrictos, íconos SVG locales y datos B2B genéricos de la Sección 4** *(~20 min)*
  - **Cubre:** `RF-1`, `RF-4`, `RF-5`, `RF-6`, `RF-7`, `RF-8` | `RNF: Aislamiento y tokens de diseño`, `RNF: Accesibilidad`
  - **Archivos a crear/modificar:** `src/sections/services/types/services.types.ts`, `src/sections/services/data/services.data.ts`, `src/sections/services/components/ServiceIcons.tsx`
  - **Alcance:** Implementar las interfaces `ServiceMediaAsset`, `ServiceDetailData`, `ServicePillarItem`, `ServicesSectionData` y `ServicesSectionProps` sin `any`. Poblar `services.data.ts` con los 3 pilares de servicio en español (etiqueta, título, `openActionAriaLabel`, descripción ampliada, 3–4 puntos clave y CTA simulado con texto de feedback). Crear `ServiceIcons.tsx` con los 2 SVGs inline mínimos (flecha circular y cierre `×`) usando `currentColor` y `aria-hidden="true"`.
  - **Hecho cuando:** `npx tsc --noEmit` pasa con cero errores, no hay textos hardcodeados fuera de `services.data.ts`, los íconos heredan `currentColor` para Forced Colors y no existe ningún import desde `src/sections/problem/`.

- [x] **T-09: Construir `ServiceCard` mobile-first con control único y estados visuales explícitos** *(~30 min)*
  - **Cubre:** `RF-1`, `RF-4`, `RF-5`, `RF-8`, `RF-9` | `RNF: Responsive`, `RNF: Accesibilidad`, `RNF: Movimiento reducido`
  - **Archivos a crear/modificar:** `src/sections/services/hooks/useReducedMotion.ts`, `src/sections/services/components/ServiceCard.tsx`
  - **Alcance:**
    - `useReducedMotion`: listener reactivo local de `matchMedia('(prefers-reduced-motion: reduce)')`.
    - `ServiceCard`: `<article>` con un único `<button type="button">` a superficie completa (`aria-label`, `aria-haspopup="dialog"`, `aria-expanded`), visual de fondo con dimensiones explícitas + `object-cover` + respaldo por tokens + scrim AA, etiqueta superior, `<h3>` con corte seguro de palabras largas e indicador circular `aria-hidden="true"`.
    - Estados explícitos: reposo, hover solo en puntero fino (`280ms`, escala sutil y acento en el círculo), `focus-visible` de alto contraste, `active` (compresión breve desactivada con movimiento reducido) y estado abierto.
  - **Hecho cuando:** `npx tsc --noEmit` y `npm run build` pasan; navegar por teclado produce una sola parada de tabulación por tarjeta con anillo `focus-visible` claro; en táctil no queda hover pegajoso; en `320px` y con zoom `200%` no hay solapamiento entre texto e indicador circular.

- [x] **T-10: Implementar `ServiceDetailDrawer` accesible, `ServicesSection` y barrel público** *(~30 min)*
  - **Cubre:** `RF-1`, `RF-4`, `RF-6`, `RF-8`, `RF-9` | `RNF: Rendimiento y Core Web Vitals`, `RNF: Responsive`, `RNF: Accesibilidad`, `RNF: Movimiento reducido`
  - **Archivos a crear/modificar:** `src/sections/services/hooks/useDrawerAccessibility.ts`, `src/sections/services/components/ServiceDetailDrawer.tsx`, `src/sections/services/ServicesSection.tsx`, `src/sections/services/index.ts`
  - **Alcance:**
    - `useDrawerAccessibility`: bloqueo de scroll del `body` con compensación de scrollbar, focus trap cíclico (`Tab`/`Shift+Tab`), cierre por `Escape` y retorno exacto de foco a la tarjeta origen (`preventScroll: true`).
    - `ServiceDetailDrawer`: portal en `document.body`, `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, cabecera fija con botón de cierre accesible, cuerpo con scroll interno (`overflow-y-auto overscroll-contain`), 3–4 puntos clave, CTA simulado con feedback local (sin envío real) y cierre por clic en backdrop. Transición GPU-only (o fundido `≤ 120ms` con `prefers-reduced-motion`).
    - `ServicesSection` + `index.ts`: encabezado `<h2>`, grilla responsive (`1 col` móvil `<768px`, `2 cols` tablet `768px–1023px`, `3 cols` escritorio `>=1024px` con alturas uniformes), estado determinista `activeServiceId: string | null`, `id = "servicios"` y callbacks opcionales (`onServiceOpen`, `onSimulatedCtaClick`).
  - **Hecho cuando:** `npx tsc --noEmit` y `npm run build` pasan; abrir/cerrar el drawer mediante clic, `Enter`, `Space`, `Escape`, botón de cierre y clic fuera funciona con foco atrapado y retorno exacto; la altura de las 3 tarjetas no cambia al abrir/cerrar (`CLS = 0`) y no hay imports desde `src/sections/problem/`.

---

## Fase 4 — Integración de Vista de Validación y QA Final

- [x] **T-11: Componer la vista de validación aislada (`OptionAPreviewPage`) y verificar aislamiento** *(~20 min)*
  - **Cubre:** `RF-1`, `RF-7`, `RF-8` | `RNF: Aislamiento y tokens de diseño`, `RNF: Accesibilidad`, `RNF: Rendimiento y Core Web Vitals`
  - **Archivos a crear/modificar:** `src/pages/OptionAPreviewPage.tsx`, `src/App.tsx`
  - **Alcance:** Montar `<main>` con un `<h1>` `sr-only` exclusivo de la vista de validación, seguido de `<ProblemSection isAboveTheFold />` y `<ServicesSection />` en secuencia natural, sin pasar estado compartido ni estilos entre ambas secciones. Confirmar que el contraste tonal entre Sección 3 (`surface-primary`) y Sección 4 (`surface-secondary`) proviene únicamente de tokens globales.
  - **Hecho cuando:** `npx tsc --noEmit` y `npm run build` pasan; la jerarquía de encabezados es estrictamente `H1 (sr-only) -> H2 (manifiesto) -> H3 (dolores) -> H2 (servicios) -> H3 (tarjetas)`; una búsqueda estática confirma cero imports cruzados entre `src/sections/problem/` y `src/sections/services/`.

- [x] **T-12: Ejecutar batería completa de QA (Responsive, Accesibilidad, Movimiento Reducido, CWV y Extensibilidad)** *(~30 min)*
  - **Cubre:** `RF-1` a `RF-9` | Todos los RNF y Casos Límite 1–12 de `spec.md`
  - **Archivos a crear/modificar:** Solo correcciones puntuales en el módulo correspondiente si la auditoría detecta algún desvío (respetando aislamiento) + registro de resultados en la verificación.
  - **Alcance:**
    1. **Extensibilidad (`RF-3`, `RF-7`):** Prueba temporal añadiendo un 4.º dolor en `problem.data.ts` verificando numeración `01/04`–`04/04` y desanclaje sticky sin tocar JSX (revertir a 3 dolores tras confirmar).
    2. **Responsive (`320px` a ultrawide):** Verificar `scrollWidth <= clientWidth` en `320px`, `375px`, `768px`, `1023px`, `1024px`, `1280×650`, `1440px` y `2560px`, redimensionado con drawer abierto, barras dinámicas móviles y zoom `200%`.
    3. **Accesibilidad:** Recorrido 100% por teclado, verificación de `aria-hidden` en indicador circular y `StickyVisualStage`, emulación de **Forced Colors** e **imágenes deshabilitadas**.
    4. **Movimiento reducido:** Emulación en frío y cambio dinámico en caliente de `prefers-reduced-motion: reduce` en móvil y escritorio.
    5. **Core Web Vitals y red lenta:** Lighthouse en móvil y escritorio (`CLS < 0.1`, `INP < 200ms`, `LCP`), y prueba Slow 3G + bloqueo de imagen en bloque sticky comprobando placeholder inmediato.
  - **Hecho cuando:** Todos los chequeos de `spec.md` Sección 8 (Criterios de Finalización) pasan sin desvíos, `npx tsc --noEmit` y `npm run build` finalizan limpios y todos los checkboxes previos están marcados `[x]`.
