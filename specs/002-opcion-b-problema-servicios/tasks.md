# Lista de Tareas Atómicas — Opción B: Secciones 3 (Problema/Dolor) y 4 (Servicios)

**Proyecto:** Landing Page — GEPI Software  
**Identificador:** `002-opcion-b-problema-servicios`  
**Especificación fuente:** `specs/002-opcion-b-problema-servicios/spec.md`  
**Plan técnico:** `specs/002-opcion-b-problema-servicios/plan.md`  
**Documentos rectores:** `docs/Constitucion.md` y `docs/AGENTS.md`

> **Protocolo de ejecución (`docs/AGENTS.md` #6):** Ejecutar **una sola tarea a la vez** en estricto orden de dependencia. Al finalizar cada tarea, correr sus validaciones obligatorias, marcar el checkbox como `[x]` y detenerse antes de iniciar la siguiente.  
> **Regla de aislamiento (`docs/Constitucion.md` #3 y `docs/AGENTS.md` #2):** Prohibido modificar cualquier archivo de la Opción A (`src/sections/problem/`, `src/sections/services/`, `src/pages/OptionAPreviewPage.tsx`) o añadir CSS global nuevo. La **Fase 2 (Sección 3)** y la **Fase 3 (Sección 4)** son estrictamente independientes entre sí (cero imports cruzados) y pueden ejecutarse en paralelo una vez cerrada la Fase 1.

---

## Fase 1 — Datos Compartidos Tipados de Solo Lectura

- [x] **T-01: Crear capa canónica de datos B2B tipados de solo lectura** *(~20 min)*
  - **Cubre:** `RF-1`, `RF-7`, `RF-8` | `RNF: Aislamiento y límites de dependencia`, `RNF: Rendimiento y Core Web Vitals`
  - **Archivos a crear/modificar:** `src/data/b2bContent.types.ts`, `src/data/b2bContent.data.ts`
  - **Alcance:** Definir las interfaces puras de dominio (`MediaFallbackTone`, `CanonicalMediaAsset`, `CanonicalPainPoint`, `CanonicalOperationalSymptom`, `CanonicalServicePillar`, `CanonicalB2BContent`) sin `any` ni campos acoplados a la presentación de la Opción A (sin `ParallaxAnchor`, `closeDrawerAriaLabel` ni tuplas rígidas). Poblar `b2bContent.data.ts` en modo solo lectura con paridad exacta de copy B2B en español frente a la Opción A (encabezados, 3 dolores con `shortLabel` de 2–4 palabras, 3 síntomas operativos derivados y 3 pilares de servicio con descripción ampliada, 3–4 puntos clave y CTA simulado) reutilizando `/assets/option-a/*.webp` con dimensiones explícitas (`width`/`height`) y `fallbackTone`.
  - **Hecho cuando:** `npx tsc --noEmit` y `npm run build` finalizan con código `0`, no existe ningún `any` ni modificación en archivos de la Opción A, todos los textos visibles y `alt` están en español, y los arreglos `painPoints` y `pillars` son extensibles (`readonly` arrays).

---

## Fase 2 — Módulo Aislado: Sección 3 Opción B (`src/sections/problem-option-b/`)
*(Prohibido importar desde `src/sections/services-option-b/`, `src/sections/problem/` o `src/sections/services/`)*

### Subfase 2A — Estructura Mobile-First y Paridad Semántica de Sección 3

- [x] **T-02: Crear tipos locales, adaptador de datos y hook de viewport/movimiento de la Sección 3** *(~20 min)*
  - **Cubre:** `RF-1`, `RF-3`, `RF-4`, `RF-7`, `RF-9` | `RNF: Aislamiento y límites de dependencia`, `RNF: Movimiento reducido`
  - **Archivos a crear/modificar:** `src/sections/problem-option-b/types/problemOptionB.types.ts`, `src/sections/problem-option-b/data/problemOptionB.data.ts`, `src/sections/problem-option-b/hooks/useSectionViewportMotion.ts`
  - **Alcance:**
    - `problemOptionB.types.ts`: declarar `OrbitItemPriority`, `OrbitCardItem`, `ProblemOptionBSectionData` y `ProblemOptionBSectionProps` (`id`, `data`, `isAboveTheFold`, `onCentralCtaClick`).
    - `problemOptionB.data.ts`: proyectar `b2bContent.problem` en modo solo lectura exponiendo el 100% de `painPoints` y construyendo `orbitItems` con tope `MAX_ORBIT_ITEMS = 6` equiespaciados, alternando los 3 dolores principales (`priority: 'primary'`) con 3 secundarios (`priority: 'secondary'`) para fijar los principales al frente en `prefers-reduced-motion`, e incluir labels de UI en español (`centralCtaLabel`, `"Pausar animación"`, `"Reanudar animación"`).
    - `useSectionViewportMotion.ts`: suscribir listeners reactivos de `matchMedia` para `(min-width: 1024px)` y `(prefers-reduced-motion: reduce)` con limpieza en desmontaje.
  - **Hecho cuando:** `npx tsc --noEmit` y `npm run build` pasan con código `0`, el adaptador conserva paridad exacta con `src/data/b2bContent.data.ts` y tope de `6` ítems orbitales, y `useSectionViewportMotion` reacciona en vivo ante cambios de `prefers-reduced-motion` y cruces del umbral `1024px`.

- [x] **T-03: Construir estructura mobile-first del bloque central y lista semántica de dolores de Sección 3** *(~25 min)*
  - **Cubre:** `RF-1`, `RF-2`, `RF-4`, `RF-7` | `RNF: Responsive (320px a ultrawide)`, `RNF: Accesibilidad`, `RNF: Movimiento reducido`
  - **Archivos a crear/modificar:** `src/sections/problem-option-b/components/ProblemCentralBlock.tsx`, `src/sections/problem-option-b/components/PainPointsSemanticList.tsx`, `src/sections/problem-option-b/ProblemOptionBSection.tsx`
  - **Alcance:**
    - `ProblemCentralBlock.tsx`: bloque centrado con eyebrow, `<h2>`, subtítulo breve y CTA simulado (`<button type="button">`) usando exclusivamente tokens globales (`surface-primary`, `ink-primary/secondary`, `accent-primary/on-primary`, `focus-visible`), estados `pointer-fine:hover:*`, `focus-visible:outline-2`, `active:scale-[0.985]` (suprimido en `prefers-reduced-motion`), ajuste multilínea seguro (`break-words`, `whitespace-normal`, `min-h-[44px]`) y `ref` reenviado para medición de zona segura y retorno de foco.
    - `PainPointsSemanticList.tsx`: lista semántica única `<ul>` con cada dolor en `<article>` (`<h3>` + `<p>` con corte seguro de palabras largas), visible como lista vertical limpia en `< 1024px` y oculta visualmente pero accesible (`lg:sr-only`) en `>= 1024px`.
    - `ProblemOptionBSection.tsx`: contenedor `<section id={id}>` (`id = "problema"` por defecto) con `max-w-editorial`, `overflow-x-clip` y composición base mobile-first sin órbita en `< 1024px`.
  - **Hecho cuando:** `npx tsc --noEmit` y `npm run build` pasan; en `320px`, `768px` y `1023px` se visualizan el bloque central y todos los dolores apilados sin desbordamiento horizontal ni hover pegajoso táctil; con teclado `Tab` el botón central muestra foco de alto contraste y el lector de pantalla lee `H2 -> H3` completos en móvil y escritorio; en `prefers-reduced-motion` no hay escalado al pulsar el botón.

### Subfase 2B — Órbita Animada GPU-Friendly, Profundidad y Control de Pausa de Sección 3

- [x] **T-04: Implementar hooks de geometría segura (`ResizeObserver`) y motor orbital GPU-friendly (`rAF`)** *(~30 min)*
  - **Cubre:** `RF-2`, `RF-3`, `RF-9` | `RNF: Rendimiento y Core Web Vitals`, `RNF: Responsive (320px a ultrawide)`, `RNF: Movimiento reducido`
  - **Archivos a crear/modificar:** `src/sections/problem-option-b/hooks/useOrbitGeometry.ts`, `src/sections/problem-option-b/hooks/useOrbitMotion.ts`
  - **Alcance:**
    - `useOrbitGeometry.ts`: medir mediante `ResizeObserver` las dimensiones del escenario orbital y del bloque central (nunca dentro de `rAF`) para calcular radios elípticos `(Rx, Ry)` y altura mínima dinámica de la escena garantizando zona de resguardo sin solapamiento incluso bajo zoom solo de texto al `200%`, pantallas ultrawide (`21:9` / `32:9`) o ventanas de poca altura (`1280×650`), evitando invadir el borde superior de la Sección 4.
    - `useOrbitMotion.ts`: animar en `requestAnimationFrame` en sentido horario (`ORBIT_CYCLE_MS = 32_000`) mutando únicamente refs DOM (`transform: translate3d(...) scale(...)` y `opacity` de tarjeta/etiqueta, **cero `filter: blur()`**, cero re-renders por frame); mitad frontal a escala `0.94–1.00` con etiqueta `opacity: 1` y mitad trasera a escala `0.76–0.90` + opacidad `0.42–0.72` con etiqueta `opacity: 0`; integrar compuertas `IntersectionObserver` y `document.visibilitychange` (respetando pausa manual al volver); en `prefers-reduced-motion`, fijar estáticamente los 3 ítems `primary` al frente (`35°`, `90°`, `145°`) y los 3 `secondary` atrás (`215°`, `270°`, `325°`) sin iniciar `rAF`.
  - **Hecho cuando:** `npx tsc --noEmit` y `npm run build` pasan con código `0`, todos los observers, listeners y `rAF` se limpian en el desmontaje, no existe ninguna referencia a `filter` o `blur`, y la lógica cubre los estados `isDesktop`, `prefersReducedMotion`, `isManuallyPaused`, `isInViewport` e `isTabVisible`.

- [x] **T-05: Construir componentes visuales de la órbita, botón de pausa accesible y barrel de Sección 3** *(~30 min)*
  - **Cubre:** `RF-1`, `RF-2`, `RF-3`, `RF-8`, `RF-9` | `RNF: Rendimiento y Core Web Vitals`, `RNF: Responsive (320px a ultrawide)`, `RNF: Accesibilidad`, `RNF: Movimiento reducido`
  - **Archivos a crear/modificar:** `src/sections/problem-option-b/components/OrbitIcons.tsx`, `src/sections/problem-option-b/components/OrbitVisualCard.tsx`, `src/sections/problem-option-b/components/OrbitPauseButton.tsx`, `src/sections/problem-option-b/components/OrbitStage.tsx`, `src/sections/problem-option-b/ProblemOptionBSection.tsx`, `src/sections/problem-option-b/index.ts`
  - **Alcance:**
    - `OrbitIcons.tsx`: 2 SVGs inline mínimos (Pausa y Reanudar) con `currentColor` y `aria-hidden="true"`.
    - `OrbitVisualCard.tsx`: tarjeta estrictamente decorativa (`pointer-events-none select-none`), dimensiones explícitas (`width`/`height`), prioridad controlada por `isAboveTheFold`, estado local de carga/error aislado por tarjeta con respaldo tonal por tokens y etiqueta breve frontal sobre superficie sólida de alto contraste (`bg-surface-elevated text-ink-primary border border-line-strong`, corte seguro `break-words`, resistente a Forced Colors).
    - `OrbitPauseButton.tsx`: botón `<button type="button" aria-pressed={isPaused}>` con texto explícito `"Pausar animación"` / `"Reanudar animación"`, `min-h-[44px]`, anillo `focus-visible` y oculto cuando `< 1024px` o `prefers-reduced-motion` está activo.
    - `OrbitStage.tsx` + `ProblemOptionBSection.tsx` + `index.ts`: montar la escena orbital (`aria-hidden="true"`, solo en `>= 1024px`), coordinar `OrbitPauseButton` y el traslado predecible de foco hacia el botón central si `prefers-reduced-motion` se activa en vivo mientras el foco estaba en el botón de pausa; exportar únicamente `ProblemOptionBSection` y sus tipos públicos en `index.ts`.
  - **Hecho cuando:** `npx tsc --noEmit` y `npm run build` pasan; en `1024px`, `1280×650`, `1440px` y `2560px` la órbita gira suavemente en sentido horario sin tapar el bloque central ni invadir la Sección 4; en `< 1024px` no existe órbita ni botón de pausa; con teclado (`Tab`/`Enter`/`Space`) el botón pausa y reanuda sin saltos angulares; con `prefers-reduced-motion` la órbita aparece estática con los 3 dolores al frente, sin botón de pausa y preservando el foco al cambiar la preferencia en vivo.

---

## Fase 3 — Módulo Aislado: Sección 4 Opción B (`src/sections/services-option-b/`)
*(Independiente de la Fase 2; prohibido importar desde `src/sections/problem-option-b/`, `src/sections/problem/` o `src/sections/services/`)*

### Subfase 3A — Estructura Mobile-First de Sección 4

- [x] **T-06: Crear tipos locales, adaptador de datos y hook de viewport/movimiento de la Sección 4** *(~20 min)*
  - **Cubre:** `RF-1`, `RF-5`, `RF-6`, `RF-7`, `RF-9` | `RNF: Aislamiento y límites de dependencia`, `RNF: Movimiento reducido`
  - **Archivos a crear/modificar:** `src/sections/services-option-b/types/servicesOptionB.types.ts`, `src/sections/services-option-b/data/servicesOptionB.data.ts`, `src/sections/services-option-b/hooks/useServicesViewportMotion.ts`
  - **Alcance:**
    - `servicesOptionB.types.ts`: definir `ServicesOptionBSectionData` (con array extensible `pillars: readonly CanonicalServicePillar[]`) y `ServicesOptionBSectionProps` (`id`, `data`, `isAboveTheFold`, `onSimulatedCtaClick`).
    - `servicesOptionB.data.ts`: proyectar `b2bContent.services` en modo solo lectura con paridad exacta respecto a la Opción A y metadatos de UI de Opción B (`activePillarBadgeLabel: 'Activo'`).
    - `useServicesViewportMotion.ts`: listener local reactivo de `matchMedia` para `(min-width: 1024px)` y `(prefers-reduced-motion: reduce)` con limpieza en desmontaje.
  - **Hecho cuando:** `npx tsc --noEmit` y `npm run build` pasan con código `0`, no existen imports desde `problem-option-b` ni desde la Opción A, y el modelo soporta `N` pilares sin tuplas rígidas.

- [x] **T-07: Construir encabezado a todo ancho y bloques de servicio mobile-first de Sección 4** *(~25 min)*
  - **Cubre:** `RF-1`, `RF-5`, `RF-6`, `RF-7`, `RF-8`, `RF-9` | `RNF: Responsive (320px a ultrawide)`, `RNF: Accesibilidad`, `RNF: Movimiento reducido`
  - **Archivos a crear/modificar:** `src/sections/services-option-b/components/ServicesSectionHeader.tsx`, `src/sections/services-option-b/components/ServicePillarBlock.tsx`, `src/sections/services-option-b/ServicesOptionBSection.tsx`
  - **Alcance:**
    - `ServicesSectionHeader.tsx`: `<header>` editorial a todo ancho (`max-w-editorial`) con eyebrow, `<h2>` y subtítulo breve por encima del contenedor de pilares.
    - `ServicePillarBlock.tsx`: `<article>` con visual **siempre encima** del texto en `< 1024px` (`lg:hidden`, `aspect-[16/10]`, `max-h-[220px] sm:max-h-[280px] md:max-h-[320px]`, dimensiones explícitas, `loading="lazy"` controlado y fallback por tokens), numeración dinámica `01/03` (`font-mono`), `<h3>` con ajuste multilínea seguro desde `320px` (`break-words`), descripción ampliada, lista de 3–4 puntos clave, diferenciación estructural de estado activo (`border-l-4 border-accent-primary forced-colors:border-[Highlight]` + insignia `"Activo"`, manteniendo `text-ink-secondary` WCAG AA en inactivos) y CTA simulado (`<button type="button">`, `min-h-[44px]`, ajuste multilínea, `pointer-fine:hover:*`, `focus-visible`, `active` suprimido en `prefers-reduced-motion` y prop `onCtaFocus`).
    - `ServicesOptionBSection.tsx`: contenedor `<section id={id}>` (`id = "servicios"`, `bg-surface-secondary`) con flujo vertical de 1 columna en `< 1024px`.
  - **Hecho cuando:** `npx tsc --noEmit` y `npm run build` pasan; en `320px`, `375px`, `768px` y `1023px` cada visual aparece encima de su bloque sin ocupar toda la pantalla ni generar desbordamiento horizontal; los CTAs y `01/03 + H3` se ajustan en varias líneas limpiamente; en teclado los CTAs son enfocables con alto contraste y en `prefers-reduced-motion` no hay escalados.

### Subfase 3B — Lógica Split Sticky y Transición de Visuales de Sección 4

- [x] **T-08: Implementar hooks de activación de pilar (`40%–60%` + `Tab`) y carga anti-race-condition** *(~30 min)*
  - **Cubre:** `RF-5`, `RF-8`, `RF-9` | `RNF: Rendimiento y Core Web Vitals`, `RNF: Accesibilidad`, `RNF: Movimiento reducido`
  - **Archivos a crear/modificar:** `src/sections/services-option-b/hooks/useActiveServicePillar.ts`, `src/sections/services-option-b/hooks/useStickyImageLoader.ts`
  - **Alcance:**
    - `useActiveServicePillar.ts`: compuerta `IntersectionObserver` + listener `scroll` `{ passive: true }` coalescido en `rAF` (solo en `>= 1024px`). Implementa proximidad al centro del viewport con banda de histéresis `40%–60%`, borde superior (`01`), borde inferior / reingreso desde abajo (último pilar), desempate estricto a favor del pilar superior y método `activateByFocus(pillarId)` que sincroniza inmediatamente el pilar al tabular con `Tab` en un CTA sin que el scroll mínimo del navegador revierta la selección.
    - `useStickyImageLoader.ts`: registro en memoria (`loading` / `loaded` / `error`) por `src` + contador monotónico `requestTokenRef` que muestra de inmediato el estado placeholder al cambiar a una imagen aún descargando y **descarta cualquier carga obsoleta** cuya resolución llegue tras cambiar a otro pilar activo.
  - **Hecho cuando:** `npx tsc --noEmit` y `npm run build` pasan con código `0`, todos los observers/listeners/frames se limpian al desmontar y el hook maneja de forma determinista scroll rápido, empates, reingreso desde abajo, `Tab` y cargas tardías fuera de orden.

- [x] **T-09: Construir `ServiceStickyVisualStage`, completar split sticky en `ServicesOptionBSection` y barrel** *(~30 min)*
  - **Cubre:** `RF-1`, `RF-5`, `RF-6`, `RF-8`, `RF-9` | `RNF: Rendimiento y Core Web Vitals`, `RNF: Responsive (320px a ultrawide)`, `RNF: Accesibilidad`, `RNF: Movimiento reducido`
  - **Archivos a crear/modificar:** `src/sections/services-option-b/components/ServiceStickyVisualStage.tsx`, `src/sections/services-option-b/ServicesOptionBSection.tsx`, `src/sections/services-option-b/index.ts`
  - **Alcance:**
    - `ServiceStickyVisualStage.tsx`: columna izquierda (`hidden lg:block lg:col-span-5`) con `lg:sticky lg:top-[12svh]`, altura acotada (`max-h-[calc(100svh-7rem)]`), `aria-hidden="true"` (silencioso para lectores de pantalla), dimensiones reservadas (`CLS < 0.1`), placeholder inmediato por tokens globales y transición GPU-only (`duration-stage` `400ms` en `opacity`/`transform` en modo normal; `duration-reduced` `120ms` solo `opacity` sin traslación en `prefers-reduced-motion`).
    - `ServicesOptionBSection.tsx` + `index.ts`: envolver el split (`lg:grid lg:grid-cols-12`) por debajo de `ServicesSectionHeader` para que el visual se fije recién al ingresar a los pilares y se libere naturalmente al terminar el último; conectar `useActiveServicePillar` y `onCtaFocus` en cada `ServicePillarBlock`; exportar únicamente `ServicesOptionBSection` y sus tipos públicos en `index.ts`.
  - **Hecho cuando:** `npx tsc --noEmit` y `npm run build` pasan; en `1024px`, `1280×650`, `1440px` y `2560px` el visual se fija debajo del `H2`, transiciona en `400ms` (`<= 120ms` solo opacidad en `prefers-reduced-motion`), se sincroniza al avanzar con `Tab`, descarta imágenes obsoletas en Slow 3G y se desancla limpiamente al final; en `< 1024px` no existe comportamiento sticky ni desbordamiento horizontal.

---

## Fase 4 — Vista Comparativa, Integración y QA Final

- [x] **T-10: Crear `OptionBPreviewPage` e integrar switcher comparativo `Opción A` vs. `Opción B` en `App.tsx`** *(~20 min)*
  - **Cubre:** `RF-1`, `RF-7`, `RF-8` | `RNF: Aislamiento y límites de dependencia`, `RNF: Accesibilidad`, `RNF: Rendimiento y Core Web Vitals`
  - **Archivos a crear/modificar:** `src/pages/OptionBPreviewPage.tsx`, `src/App.tsx`
  - **Alcance:**
    - `OptionBPreviewPage.tsx`: componer `<main>` con `<h1>` `sr-only` de vista previa, `<ProblemOptionBSection id="problema" isAboveTheFold />` y `<ServicesOptionBSection id="servicios" />` en secuencia natural sin estado compartido entre ambas secciones.
    - `App.tsx`: añadir una barra compacta y accesible (`role="tablist"` o navegación de variantes con botones `"Opción A"` y `"Opción B"`, sincronizada con `?variant=a|b`) que desmonta completamente una vista previa antes de montar la otra y restaura scroll arriba (`behavior: 'auto'`), sin tocar ningún archivo de `src/sections/problem/`, `src/sections/services/` ni `src/pages/OptionAPreviewPage.tsx`.
  - **Hecho cuando:** `npx tsc --noEmit` y `npm run build` pasan; alternar entre `Opción A` y `Opción B` por ratón, teclado y URL (`?variant=a` / `?variant=b`) funciona sin fugas de listeners ni estado residual; la jerarquía en Opción B es `H1 (sr-only) -> H2 (problema) -> H3 (dolores) -> H2 (servicios) -> H3 (pilares)`; y una revisión estática confirma cero cambios en archivos de Opción A y cero imports cruzados entre secciones.

- [x] **T-11: Ejecutar auditoría QA integral de la Opción B (Aislamiento, Extensibilidad, Responsive, a11y, Movimiento Reducido y CWV)** *(~30 min)*
  - **Cubre:** `RF-1` a `RF-9` | Todos los RNF y Casos Límite 1–13 de `spec.md`
  - **Archivos a crear/modificar:** Solo correcciones puntuales dentro del módulo afectado de Opción B si la auditoría detecta algún desvío (sin tocar Opción A ni crear CSS global).
  - **Alcance:**
    1. **Aislamiento y calidad técnica (`RF-1`):** Confirmar `npx tsc --noEmit`, `npm run build`, cero `any`, cero dependencias nuevas en `package.json`, cero CSS global nuevo y cero imports cruzados entre `problem-option-b`, `services-option-b` y Opción A.
    2. **Paridad y extensibilidad (`RF-4`, `RF-5`, `RF-7`):** Prueba temporal añadiendo un 4.º dolor y un 4.º servicio en `src/data/b2bContent.data.ts`, verificando 4 dolores en lista visible/semántica, máximo 6 tarjetas equiespaciadas en órbita y numeración `01/04`–`04/04` con desanclaje correcto (revertir tras verificar).
    3. **Matriz Responsive (`320px` a ultrawide):** Validar `scrollWidth <= clientWidth` en `320×568`, `375×812`, `768×1024`, `1023×768`, `1024×768`, `1280×650`, `1440×900`, `2560×1080` (`21:9`) y `3440×1440` (`32:9`), barras dinámicas móviles, zoom de página al `200%`, zoom solo de texto al `200%`, palabras largas sin espacios y redimensionado cruzando `768px` y `1024px`.
    4. **GPU, pausa y accesibilidad (`RF-2`, `RF-3`, `RF-4`, `RF-5`):** Verificar en DevTools Paint Flashing ausencia de `filter: blur()` y repaints continuos; probar pausa manual (teclado/ratón/toque en `1024×768`), pausa fuera de viewport y en pestaña inactiva; recorrer 100% con teclado (`Tab` sincronizando Sección 4), árbol de accesibilidad (`aria-hidden` en órbita y visual sticky, `lg:sr-only` en lista de dolores), **Forced Colors** e **imágenes deshabilitadas**.
    5. **Movimiento reducido y CWV (`RF-8`, `RF-9`):** Probar `prefers-reduced-motion: reduce` en carga inicial y alternando en caliente con foco sobre el botón de pausa; correr Lighthouse (`CLS < 0.1`, `INP < 200ms`, `LCP`) y simular Slow 3G + bloqueo parcial de imágenes en órbita y scroll rápido `01 -> 02 -> 03` verificando descarte de cargas obsoletas.
  - **Hecho cuando:** Los 9 criterios de finalización de `specs/002-opcion-b-problema-servicios/spec.md` Sección 8 se cumplen íntegramente, `npx tsc --noEmit` y `npm run build` finalizan con código `0`, todas las pruebas responsive (`320px` a ultrawide), teclado, Forced Colors, `prefers-reduced-motion` y CWV están verificadas sin desvíos y todos los checkboxes `T-01` a `T-11` quedan marcados `[x]`.
