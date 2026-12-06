# Plan Técnico — Opción B: Secciones 3 (Problema/Dolor) y 4 (Servicios)

**Proyecto:** Landing Page — GEPI Software  
**Identificador:** `002-opcion-b-problema-servicios`  
**Especificación fuente:** `specs/002-opcion-b-problema-servicios/spec.md`  
**Documentos rectores:** `docs/Constitucion.md` y `docs/AGENTS.md`  
**Stack acotado:** React 19, TypeScript 5.7 (`strict: true`, `any` prohibido), Tailwind CSS 3.4 y Vite 6.1 (**cero dependencias externas nuevas**).

---

## 1. Estructura de Carpetas y Componentes Modulares
**Cubre:** `[RF-1]` `[RF-2]` `[RF-3]` `[RF-4]` `[RF-5]` `[RF-6]` `[RF-7]` `[RF-8]` `[RF-9]`

Para garantizar aislamiento modular estricto (`docs/Constitucion.md` #3 y `docs/AGENTS.md` #2) sin modificar ni acoplar ningún archivo de la Opción A (`src/sections/problem/` y `src/sections/services/`), la **Opción B** vive en dos carpetas de sección completamente independientes y autocontenidas (`problem-option-b` y `services-option-b`) con **cero imports cruzados entre sí ni hacia la Opción A**. La única capa compartida de datos es un módulo canónico de solo lectura en `src/data/` (`docs/Constitucion.md` #4 y `docs/AGENTS.md` #3). Todo el código, tipos y componentes usan inglés técnico; el copy y etiquetas de interfaz viven en español (`docs/Constitucion.md` #6).

```text
src/
├── data/                                        # CAPA CANÓNICA DE SOLO LECTURA (sin UI ni estado) [RF-1, RF-7]
│   ├── b2bContent.types.ts                      # Tipos de dominio B2B puros (dolores, síntomas, pilares de servicio) [RF-7]
│   └── b2bContent.data.ts                       # Fuente única de solo lectura con paridad exacta frente a Opción A [RF-7]
│
├── styles/
│   └── tokens.css                               # Tokens globales existentes (consumidos sin modificación ni CSS global nuevo) [RF-1]
│
├── sections/
│   ├── problem/                                 # OPCIÓN A — INTACTA (prohibido modificar o importar desde Opción B) [RF-1]
│   ├── services/                                # OPCIÓN A — INTACTA (prohibido modificar o importar desde Opción B) [RF-1]
│   │
│   ├── problem-option-b/                        # MÓDULO AISLADO — SECCIÓN 3 OPCIÓN B (Problema / Dolor) [RF-1..RF-4, RF-7..RF-9]
│   │   ├── index.ts                             # Barrel público: exporta solo ProblemOptionBSection y sus tipos públicos [RF-1]
│   │   ├── ProblemOptionBSection.tsx            # Contenedor <section>, coordina escena orbital, bloque central y lista semántica [RF-1..RF-4]
│   │   ├── components/
│   │   │   ├── ProblemCentralBlock.tsx          # Bloque central protegido: eyebrow, H2, subtítulo y CTA simulado [RF-2]
│   │   │   ├── OrbitStage.tsx                   # Escena elíptica decorativa (aria-hidden, >=1024px) y medición segura [RF-3, RF-9]
│   │   │   ├── OrbitVisualCard.tsx              # Tarjeta orbital individual GPU-only, etiqueta sólida AA y fallback aislado [RF-3, RF-8]
│   │   │   ├── OrbitPauseButton.tsx             # Botón accesible "Pausar / Reanudar animación" (solo >=1024px sin reduced-motion) [RF-3, RF-9]
│   │   │   ├── PainPointsSemanticList.tsx       # Lista única H3 + descripción: visible en <1024px y lg:sr-only en >=1024px [RF-4, RF-7]
│   │   │   └── OrbitIcons.tsx                   # 2 SVGs inline mínimos (Pausa y Reanudar) con currentColor y aria-hidden [RF-3]
│   │   ├── hooks/
│   │   │   ├── useOrbitMotion.ts                # Motor rAF GPU-only (transform/opacity), ciclo 32s, compuertas IO + visibilitychange [RF-3, RF-9]
│   │   │   ├── useOrbitGeometry.ts              # ResizeObserver sobre escena y bloque central para garantizar cero solapamiento [RF-2, RF-3]
│   │   │   └── useSectionViewportMotion.ts      # Listener local reactivo matchMedia (>=1024px y prefers-reduced-motion) [RF-3, RF-4, RF-9]
│   │   ├── types/
│   │   │   └── problemOptionB.types.ts          # Interfaces TypeScript estrictas locales de la Sección 3 Opción B [RF-7]
│   │   └── data/
│   │       └── problemOptionB.data.ts           # Adaptador de solo lectura desde src/data/b2bContent.data.ts + labels UI Opción B [RF-7]
│   │
│   └── services-option-b/                       # MÓDULO AISLADO — SECCIÓN 4 OPCIÓN B (Servicios) [RF-1, RF-5..RF-9]
│       ├── index.ts                             # Barrel público: exporta solo ServicesOptionBSection y sus tipos públicos [RF-1]
│       ├── ServicesOptionBSection.tsx           # Contenedor <section>, encabezado H2 a todo ancho y composición responsive [RF-1, RF-5, RF-6]
│       ├── components/
│       │   ├── ServicesSectionHeader.tsx        # Encabezado editorial a todo ancho (eyebrow, H2, subtítulo) sobre el split [RF-5]
│       │   ├── ServiceStickyVisualStage.tsx     # Visual sticky izquierdo (>=1024px), transición 400ms/120ms y anti-race-condition [RF-5, RF-8, RF-9]
│       │   └── ServicePillarBlock.tsx           # Bloque de pilar: visual superior (<1024px), 01/03, H3, descripción, puntos clave y CTA [RF-5, RF-6, RF-8]
│       ├── hooks/
│       │   ├── useActiveServicePillar.ts        # Banda central 40%–60%, bordes, desempate superior y prioridad por foco Tab [RF-5]
│       │   ├── useStickyImageLoader.ts          # Caché de carga + contador monotónico para descartar cargas obsoletas [RF-8]
│       │   └── useServicesViewportMotion.ts     # Listener local reactivo matchMedia (>=1024px y prefers-reduced-motion) [RF-5, RF-6, RF-9]
│       ├── types/
│       │   └── servicesOptionB.types.ts         # Interfaces TypeScript estrictas locales de la Sección 4 Opción B [RF-7]
│       └── data/
│           └── servicesOptionB.data.ts          # Adaptador de solo lectura desde src/data/b2bContent.data.ts + labels UI Opción B [RF-7]
│
├── pages/
│   ├── OptionAPreviewPage.tsx                   # Vista Opción A existente (sin modificar) [RF-1]
│   └── OptionBPreviewPage.tsx                   # Vista de validación aislada Opción B: compone Sección 3 y Sección 4 [RF-1, RF-8]
│
└── App.tsx                                      # Shell liviano con switcher comparativo Opción A vs. Opción B (?variant=a|b) [RF-1]

public/
└── assets/
    └── option-a/                                # Reutiliza los mismos .webp editoriales existentes para comparación en igualdad [RF-7, RF-8]
```

### Reglas de Frontera Modular (`[RF-1]`)
- **Cero imports cruzados:** `src/sections/problem-option-b/` no importa nada de `src/sections/services-option-b/`, ni viceversa; ninguna de las dos importa nada de `src/sections/problem/` ni `src/sections/services/`.
- **Hooks duplicados intencionalmente por sección:** Cada módulo (`problem-option-b` y `services-option-b`) encapsula su propio listener liviano de `matchMedia` en vez de crear un contexto global compartido, garantizando que borrar o entregar una sola sección a otro desarrollador nunca rompa dependencias externas.
- **Cero CSS global adicional:** Todas las reglas de estilo, estados `pointer-fine:`, `focus-visible:` y `forced-colors:` se expresan exclusivamente mediante utilidades de Tailwind apoyadas en los tokens ya existentes en `src/styles/tokens.css` y `tailwind.config.ts`.

---

## 2. Reutilización y Extensión Limpia del Modelo de Datos Tipado B2B
**Cubre:** `[RF-1]` `[RF-2]` `[RF-3]` `[RF-4]` `[RF-5]` `[RF-7]` `[RF-8]`

Para comparar la Opción A y la Opción B con exactamente el mismo contenido B2B genérico sin acoplar la Opción B a tipos internos específicos de la Opción A (como `ParallaxAnchor`, `parallaxFactor`, `closeDrawerAriaLabel` o la tupla rígida de 3 elementos en `ServicesSectionData`), se crea una capa canónica de dominio puro y **solo lectura** en `src/data/`.

### 2.1 Capa Canónica B2B de Solo Lectura (`src/data/b2bContent.types.ts`)

```ts
export type MediaFallbackTone =
  | 'surface-muted'
  | 'surface-accent'
  | 'surface-contrast';

export interface CanonicalMediaAsset {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly objectPosition?: 'center' | 'top' | 'bottom';
  readonly fallbackTone: MediaFallbackTone;
}

export interface CanonicalPainPoint {
  readonly id: string;
  /** Etiqueta breve (2–4 palabras) para visuales editoriales sin desbordar tarjetas [RF-3] */
  readonly shortLabel: string;
  readonly title: string;
  readonly description: string;
  readonly media: CanonicalMediaAsset;
}

export interface CanonicalOperationalSymptom {
  readonly id: string;
  readonly shortLabel: string;
  readonly media: CanonicalMediaAsset;
}

export interface CanonicalServicePillar {
  readonly id: string;
  readonly categoryLabel: string;
  readonly title: string;
  readonly expandedDescription: string;
  /** 3 a 4 puntos clave de valor [RF-5] */
  readonly keyPoints: readonly string[];
  readonly simulatedCtaLabel: string;
  readonly media: CanonicalMediaAsset;
}

export interface CanonicalB2BContent {
  readonly problem: {
    readonly sectionAriaLabel: string;
    readonly eyebrow: string;
    readonly headline: string;
    readonly subcopy: string;
    /** Lista extensible de dolores operativos principales (3 por defecto) [RF-4, RF-7] */
    readonly painPoints: readonly CanonicalPainPoint[];
    /** Síntomas operativos visuales complementarios (3 por defecto) [RF-3, RF-7] */
    readonly operationalSymptoms: readonly CanonicalOperationalSymptom[];
  };
  readonly services: {
    readonly eyebrow: string;
    readonly title: string;
    readonly subtitle: string;
    readonly keyPointsHeading: string;
    /** Array extensible (sin tupla rígida) para admitir 4+ pilares sin cambiar la mecánica [RF-5, RF-7] */
    readonly pillars: readonly CanonicalServicePillar[];
  };
}
```

### 2.2 Proyección Local por Sección en Opción B (`[RF-3, RF-4, RF-5, RF-7]`)

Cada sección proyecta los datos canónicos hacia su propio contrato de presentación sin mutarlos:

1. **Sección 3 (`src/sections/problem-option-b/types/problemOptionB.types.ts` y `data/problemOptionB.data.ts`):**
   ```ts
   export type OrbitItemPriority = 'primary' | 'secondary';

   export interface OrbitCardItem {
     readonly id: string;
     readonly shortLabel: string;
     readonly priority: OrbitItemPriority;
     readonly media: CanonicalMediaAsset;
   }

   export interface ProblemOptionBSectionData {
     readonly sectionAriaLabel: string;
     readonly eyebrow: string;
     readonly headline: string;
     readonly subcopy: string;
     readonly centralCtaLabel: string;
     readonly pauseAnimationLabel: string;
     readonly resumeAnimationLabel: string;
     readonly orbitControlsAriaLabel: string;
     readonly painPointsListHeadingSrOnly: string;
     /** Todos los dolores disponibles para lista visible (<1024px) y semántica (>=1024px) [RF-4, RF-7] */
     readonly painPoints: readonly CanonicalPainPoint[];
     /** Selección acotada de hasta 6 tarjetas equiespaciadas para la órbita [RF-3, RF-7, RF-9] */
     readonly orbitItems: readonly OrbitCardItem[];
   }
   ```
   - **Regla de extensibilidad y composición determinista de la órbita (`MAX_ORBIT_ITEMS = 6`):**
     - La lista `painPoints` expone el **100% de los dolores** disponibles (si marketing añade un 4.º o 5.º dolor en `b2bContent.data.ts`, aparecen automáticamente en la lista vertical de `< 1024px` y en la lista semántica accesible de `>= 1024px`).
     - El adaptador construye `orbitItems` tomando los primeros `min(painPoints.length, 3)` dolores como `priority: 'primary'` (para fijarse al frente en `prefers-reduced-motion`) y completa hasta `6` elementos con los dolores adicionales o `operationalSymptoms` como `priority: 'secondary'`, intercalados de forma alternada (`primary, secondary, primary, secondary, primary, secondary`) para que al girar en órbita o quedar congelados los 3 principales ocupen las 3 posiciones frontales y los 3 secundarios las 3 traseras (`[RF-3, RF-7, RF-9]`).
   - **Paridad de contenido y assets:** Reutiliza exactamente el mismo copy de `problemData` (`"Crecer no debería significar multiplicar procesos manuales..."` y los 3 dolores: *"Información dispersa en múltiples herramientas"*, *"Cuellos de botella que frenan la escala comercial"*, *"Decisiones críticas sin visibilidad en tiempo real"*) más 3 síntomas derivados con etiquetas breves (*"Procesos fragmentados"*, *"Planillas paralelas"*, *"Sistemas desconectados"*) y los activos `/assets/option-a/pain-1..3.webp` y `/assets/option-a/manifesto-1..3.webp`. El CTA central simulado de la Sección 3 usa `"Explorar cómo lo resolvemos"` y los controles de pausa `"Pausar animación"` / `"Reanudar animación"`.

2. **Sección 4 (`src/sections/services-option-b/types/servicesOptionB.types.ts` y `data/servicesOptionB.data.ts`):**
   ```ts
   export interface ServicesOptionBSectionData {
     readonly eyebrow: string;
     readonly title: string;
     readonly subtitle: string;
     readonly keyPointsHeading: string;
     readonly activePillarBadgeLabel: string;
     /** Lista extensible de pilares; la numeración 01/03..01/N se calcula dinámicamente [RF-5, RF-7] */
     readonly pillars: readonly CanonicalServicePillar[];
   }
   ```
   - **Paridad de contenido:** Reutiliza exactamente el mismo encabezado (`"Arquitectura y software diseñados para destrabar tu operación"`) y los mismos 3 pilares (*"Software Operativo Centralizado"*, *"Conexión de Sistemas y Procesos"*, *"Tableros y Experiencias B2B"*) con sus descripciones ampliadas, 3–4 puntos clave, CTAs simulados y visuales `/assets/option-a/service-1..3.webp`, sin dependencia de los campos del drawer de la Opción A.

---

## 3. Arquitectura de Animaciones, Scroll y Accesibilidad
**Cubre:** `[RF-2]` `[RF-3]` `[RF-4]` `[RF-5]` `[RF-6]` `[RF-8]` `[RF-9]`

Todas las animaciones y transiciones operan **estrictamente sobre propiedades aceleradas por GPU (`transform` y `opacity`)** conforme a `docs/AGENTS.md` #4. Queda expresamente prohibido cualquier `filter: blur()` animado o en transición, así como animar `top`, `left`, `width`, `height` o `margin`.

### 3.1 Matriz Responsive Mobile-First (`320px` a Ultrawide) (`[RF-2, RF-3, RF-4, RF-5, RF-6, RF-9]`)

| Viewport | Sección 3 (Problema / Dolor) | Sección 4 (Servicios) |
| :--- | :--- | :--- |
| **Móvil (`320px–767px`)** *(base)* | Bloque central (`H2`, subtítulo, CTA multilínea seguro) + lista vertical visible de todos los dolores (`H3` + descripción). **Sin órbita ni botón de pausa.** | Encabezado `H2` a todo ancho + 1 columna vertical apilada sin `sticky`. Visual **siempre encima** del texto con `aspect-[16/10]` y `max-h-[220px]` (evita ocupar toda la pantalla en `320px`). |
| **Tablet (`768px–1023px`)** | Misma estructura vertical limpia con mayor holgura tipográfica. **Sin órbita ni botón de pausa.** | Encabezado `H2` a todo ancho + 1 columna centrada más holgada sin `sticky`. Visual **siempre encima** del texto con `aspect-[16/10]` y `max-h-[320px]`. |
| **Escritorio y Tablet Horizontal (`>= 1024px`)** | Bloque central protegido + **órbita elíptica cerrada horaria** de hasta 6 tarjetas decorativas (`aria-hidden`) + botón **"Pausar / Reanudar animación"** + lista semántica completa en `lg:sr-only`. | Encabezado `H2` a todo ancho por encima del split. Debajo, `lg:grid lg:grid-cols-12`: visual fijo izquierdo (`lg:col-span-5`, `lg:sticky lg:top-[12svh]`) + pilares desplazables derechos (`lg:col-span-7`). |
| **Ultrawide (`21:9` / `32:9`, `>= 1536px`) y Ventanas de Baja Altura** | Escena contenida en `max-w-editorial` centrado; `useOrbitGeometry` calcula radios `(Rx, Ry)` para que ninguna tarjeta se recorte lateralmente, toque el bloque central ni invada el borde superior de la Sección 4. | Contenedor editorial centrado `max-w-editorial`; `ServiceStickyVisualStage` limita su altura a `max-h-[calc(100svh-7rem)]` con encuadre proporcional para evitar recortes en ventanas anchas y bajas. |

### 3.2 Geometría y Motor de la Órbita GPU-Friendly (`useOrbitGeometry` + `useOrbitMotion`) (`[RF-2, RF-3, RF-8, RF-9]`)

1. **Geometría matemática con zona de resguardo garantizada (`useOrbitGeometry.ts`):**
   - `ResizeObserver` mide únicamente al montar o cambiar tamaño (nunca dentro de `requestAnimationFrame`):
     - Ancho y alto de la escena (`stageW`, `stageH`), acotada a `max-w-editorial`.
     - Caja del bloque central (`safeW`, `safeH`) — la cual se adapta automáticamente si el usuario aplica **zoom solo de texto al `200%`** o si crece el copy.
     - Dimensiones fijas de cada tarjeta orbital (`cardW`, `cardH`, reservadas explícitamente por clases responsivas de Tailwind para `CLS < 0.1`).
   - Cálculo de radios elípticos `(Rx, Ry)` con margen de seguridad (`EDGE_PADDING = 16`, `SAFE_GAP = 24`):
     - Radios máximos internos a la escena (evitan recortes en `21:9`/`32:9` y evitan invadir la Sección 4):
       `maxRx = (stageW - cardW) / 2 - EDGE_PADDING`
       `maxRy = (stageH - cardH) / 2 - EDGE_PADDING`
     - Altura dinámica segura de la escena: el contenedor calcula un `minHeight` mínimo equivalente a `safeH + 2 * cardH + 4 * SAFE_GAP` (acotado proporcionalmente en pantallas muy bajas reduciendo la tarjeta al tamaño compacto), asegurando que el radio vertical efectivo `Ry` despeje completamente la parte superior e inferior del bloque central.
     - Radios efectivos: `Rx = min(maxRx, max(safeW / 2 + cardW / 2 + SAFE_GAP, stageW * 0.39))` y `Ry = min(maxRy, max(safeH / 2 + cardH / 2 + SAFE_GAP, stageH * 0.36))`.
     - Las tarjetas parten centradas en el origen `(50%, 50%)` del escenario (con `overflow-visible` dentro del margen interno acotado, pero contenido global `overflow-x-clip` en la sección) y toda su posición se expresa vía `transform: translate3d(x, y, 0) scale(s)`.

2. **Trayectoria horaria y profundidad exclusiva en `transform` + `opacity` (`useOrbitMotion.ts`):**
   - Duración de ciclo completo: `ORBIT_CYCLE_MS = 32_000` (32 segundos, centro exacto del rango editorial `28s–36s`).
   - Para cada tarjeta `i` de `M = orbitItems.length` (`M <= 6`), espaciada equiespaciadamente por `angleStep = (2 * Math.PI) / M`:
     - Ángulo en sentido horario (en coordenadas de pantalla `+x` derecha, `+y` abajo):
       `theta = baseAngle + (elapsedMs / ORBIT_CYCLE_MS) * 2 * Math.PI + i * angleStep`.
     - Coordenadas: `x = Rx * Math.cos(theta)` y `y = Ry * Math.sin(theta)`.
     - Factor de profundidad normalizado: `depth = (1 + Math.sin(theta)) / 2` (`0` en extremo trasero superior, `1` en extremo frontal inferior, `0.5` en horizonte izquierdo/derecho).
     - **Mitad frontal (`Math.sin(theta) >= 0`, es decir `depth >= 0.5`):**
       - Escala completa/nítida: interpolación suave `0.94 -> 1.00` (escala `1.00` en plano frontal).
       - Opacidad de tarjeta: `1.00`.
       - Etiqueta breve sobre superficie sólida (`bg-surface-elevated text-ink-primary border border-line-strong` — alto contraste WCAG AA independiente de degradados sobre imagen y resistente a Forced Colors): `opacity` sube de `0` a `1` en una rampa limpia al cruzar la frontera frontal (`depth` de `0.50` a `0.58`) y permanece en `1` durante todo el recorrido frontal.
     - **Mitad trasera (`Math.sin(theta) < 0`, es decir `depth < 0.5`):**
       - Escala reducida: interpolación suave `0.76 -> 0.90`.
       - Opacidad de tarjeta reducida: interpolación suave `0.42 -> 0.72`.
       - Etiqueta breve oculta: `opacity = 0` estrictamente durante toda la mitad trasera (cero texto de bajo contraste o ilegible).
     - **Orden visual de apilamiento:** Mitad trasera por detrás del bloque central (`z-10`), mitad frontal en `z-20`, bloque central protegido en `z-30`.
   - **Cero re-renders por frame:** El loop `requestAnimationFrame` escribe únicamente `cardRef.style.transform`, `cardRef.style.opacity` y `labelRef.style.opacity` directamente sobre los nodos DOM referenciados.

3. **Control explícito de pausa y compuertas de rendimiento (`[RF-3, RF-9]`):**
   - Condición única de ejecución:
     `shouldAnimate = isDesktop && !prefersReducedMotion && !isManuallyPaused && isInViewport && isTabVisible`
   - **Botón accesible (`OrbitPauseButton`):** Renderizado solo cuando `isDesktop && !prefersReducedMotion`. Usa `<button type="button" aria-pressed={isManuallyPaused}>`, texto explícito `"Pausar animación"` / `"Reanudar animación"`, ícono SVG inline `aria-hidden="true"`, área táctil mínima `min-h-[44px]` (usable por toque en tablets horizontales `>= 1024px`) y anillo `focus-visible` de alto contraste.
   - **Compuertas automáticas:** `IntersectionObserver` sobre la Sección 3 (`threshold: 0`, `rootMargin: '80px'`) y listener `document.visibilitychange`. Cuando la sección sale del viewport o la pestaña pasa a segundo plano, el reloj `elapsedMsRef` se detiene; al volver, reanuda desde el ángulo exacto **solo si `isManuallyPaused === false`**.
   - **Sin hover individual ni ilusión de clic:** Las tarjetas llevan `pointer-events-none select-none` y su contenedor lleva `aria-hidden="true"`.

4. **Fallback estático y dinámico para `prefers-reduced-motion` en Sección 3 (`[RF-9]`):**
   - Si `prefersReducedMotion === true` en escritorio (`>= 1024px`), el loop `rAF` no se inicia.
   - Posiciones fijas deterministas por ángulo:
     - Los 3 ítems `priority: 'primary'` (los 3 dolores principales) se fijan en los ángulos frontales `35°`, `90°` y `145°` con `scale(1)`, `opacity: 1` y etiqueta sólida visible (`opacity: 1`, WCAG AA).
     - Los 3 ítems `priority: 'secondary'` se fijan en los ángulos traseros `215°`, `270°` y `325°` con `scale(0.80)`, `opacity: 0.45` y etiqueta oculta (`opacity: 0`).
   - `OrbitPauseButton` se desmonta cuando `prefersReducedMotion` pasa a `true`. Si `document.activeElement` era el botón de pausa al ocurrir el cambio en vivo, un efecto traslada el foco de forma predecible al botón central (`centralCtaRef.current?.focus({ preventScroll: true })`).

5. **Paridad semántica con un único árbol de encabezados (`PainPointsSemanticList` — `[RF-4]`):**
   - Renderiza una única lista semántica `<ul>` con cada dolor en `<li><article><h3>...</h3><p>...</p></article></li>`.
   - Clases responsive: visible como lista vertical limpia en móvil/tablet (`mt-10 grid gap-4`) y oculta visualmente pero 100% expuesta a lectores de pantalla en escritorio (`lg:sr-only`). Así no se duplican encabezados `H3` en el DOM y los usuarios de lectores de pantalla en escritorio reciben exactamente los mismos dolores completos que en móvil y que en la Opción A.

### 3.3 Sincronización del Split Sticky y Prevención de Condiciones de Carrera (`[RF-5, RF-6, RF-8, RF-9]`)

1. **Estructura del encabezado y fijación (`ServicesOptionBSection`):**
   - `ServicesSectionHeader` (`H2` + eyebrow + subtítulo) se ubica a todo ancho por encima del contenedor dividido.
   - El bloque dividido (`lg:grid lg:grid-cols-12`) envuelve únicamente la columna izquierda sticky y la columna derecha de pilares. De ese modo `position: sticky` (`lg:sticky lg:top-[12svh]`) se ancla exactamente al entrar al contenedor de pilares y se libera de manera 100% nativa al superar el último pilar.

2. **Algoritmo determinista de activación (`useActiveServicePillar.ts` — `[RF-5]`):**
   - Activo solo cuando `isDesktop === true` y compuerta `IntersectionObserver` sobre el contenedor de pilares está abierta; evaluación coalescida en `requestAnimationFrame` desde listener `scroll` `{ passive: true }`.
   - En cada evaluación:
     1. Si el modo **prioridad por foco `Tab`** (`focusLockRef`) está activo tras un foco reciente en un CTA y el desplazamiento vertical desde ese foco es `< 24px`, se preserva el pilar enfocado para que el scroll mínimo del navegador no revierta la sincronización.
     2. Se mide `center_i = rect_i.top + rect_i.height / 2` para cada pilar `i = 0 .. N-1` frente a `vpCenter = window.innerHeight * 0.5`.
     3. **Borde superior:** Si el centro del primer pilar (`center_0`) está por debajo de `vpCenter` y todos los pilares están por debajo de `vpCenter`, se selecciona `pillars[0].id`.
     4. **Borde inferior / reingreso desde abajo:** Si el centro del último pilar (`center_{N-1}`) está por encima de `vpCenter` y todos los centros están por encima de `0.4 * window.innerHeight`, se selecciona `pillars[N - 1].id`.
     5. **Banda central (`40%–60%`) y desempate:** Se busca el pilar con menor distancia `|center_i - vpCenter|` iterando en orden ascendente `0 -> N-1` con comparación estricta (`distance < bestDistance`), garantizando que ante empate exacto prevalece siempre el **pilar superior**. Si el pilar actualmente activo sigue dentro de la banda `[0.4 * vpH, 0.6 * vpH]` y la mejora del candidato es menor que un margen anti-vibración (`12px`), se conserva el activo actual.
   - **Activación inmediata por teclado (`Tab`):** Cada botón CTA en `ServicePillarBlock` dispara `onFocus={() => activateByFocus(pillar.id)}`, que actualiza de inmediato `activeServiceId` y fija `focusLockRef` hasta que el usuario vuelva a scrollear explícitamente.

3. **Diferenciación visual activo/inactivo resistente a Forced Colors (`ServicePillarBlock.tsx` — `[RF-5]`):**
   - Pilar activo: borde estructural izquierdo prominente (`border-l-4 border-accent-primary forced-colors:border-[Highlight]`), insignia visible de estado (`"Activo"`) con borde explícito y título `H3` en `text-ink-primary`.
   - Pilares inactivos: borde sutil (`border-l-2 border-line-subtle`) y tipografía en `text-ink-secondary` (contraste `>= 7:1` sobre `surface-secondary`, muy por encima de WCAG AA), garantizando lectura cómoda en todo momento sin depender de opacidad baja.

4. **Carga de imágenes sin condiciones de carrera (`useStickyImageLoader.ts` + `ServiceStickyVisualStage.tsx` — `[RF-8, RF-9]`):**
   - Mantiene un registro en memoria `Map<string, 'loading' | 'loaded' | 'error'>` y un contador monotónico `requestTokenRef`.
   - Al cambiar `activeServiceId` hacia `nextPillar`:
     - Incrementa `const token = ++requestTokenRef.current`.
     - Si `status(nextPillar.media.src) === 'loaded'`, aplica la transición inmediata hacia el nuevo visual (`duration-stage` `400ms` con `opacity` + `translate3d(0, 6px, 0) -> 0` en modo normal; `duration-reduced` `120ms` solo `opacity` sin `transform` en `prefers-reduced-motion`).
     - Si aún no está cargada (`loading` o no iniciada), muestra **de inmediato** el respaldo visual (placeholder) con dimensiones explícitas del nuevo pilar —nunca congelando la imagen del pilar anterior— y dispara carga precargada vinculada a `token`.
     - Cuando resuelve `onload`/`onerror`, si `token !== requestTokenRef.current` (porque el usuario ya avanzó hacia otro pilar), **el resultado se descarta silenciosamente** y nunca sobrescribe el visual activo.
   - **Aislamiento de carga en la órbita (`OrbitVisualCard.tsx`):** Cada tarjeta gestiona su propio estado local `status: 'loading' | 'loaded' | 'error'` sobre dimensiones fijas reservadas (`width`/`height` explícitos), de modo que un fallo parcial o carga tardía en una tarjeta jamás afecta al resto de la órbita ni provoca saltos de layout.

---

## 4. Contrato de Integración con el Resto de la Landing
**Cubre:** `[RF-1]` `[RF-2]` `[RF-5]` `[RF-7]` `[RF-8]`

### 4.1 Tokens Globales de Tailwind Esperados (`[RF-1]`)
La Opción B reutiliza al 100% los tokens ya definidos en `src/styles/tokens.css` y `tailwind.config.ts`, **sin crear CSS global nuevo ni alterar tokens usados por la Opción A**:

| Categoría | Tokens de Tailwind Reutilizados | Uso en Opción B |
| :--- | :--- | :--- |
| **Superficies** | `bg-surface-primary`, `bg-surface-secondary`, `bg-surface-elevated` | Contraste tonal editorial entre Sección 3 (`surface-primary`) y Sección 4 (`surface-secondary`), más superficie sólida de alto contraste para etiquetas frontales de la órbita y tarjetas (`surface-elevated`). |
| **Respaldo Visual** | `bg-fallback-muted`, `bg-fallback-accent`, `bg-fallback-contrast` | Placeholders durante carga lenta o fallo de imágenes en tarjetas orbitales y visual sticky (`RF-8`). |
| **Texto** | `text-ink-primary`, `text-ink-secondary`, `text-ink-muted`, `text-ink-inverse` | Jerarquía `H2`/`H3`, descripciones, etiquetas frontales WCAG AA y pilares inactivos legibles (`>= 4.5:1`). |
| **Bordes, Acentos y Foco** | `border-line-subtle`, `border-line-strong`, `bg-accent-primary`, `text-accent-on-primary`, `outline-focus-visible` | Indicador estructural del pilar activo, borde de etiquetas frontales, CTAs simulados, botón de pausa y anillos `focus-visible` compatibles con Forced Colors. |
| **Tipografía y Layout** | `font-display`, `font-sans`, `font-mono`, `max-w-editorial`, `rounded-card`, `rounded-pill`, `shadow-editorial` | Títulos editoriales, numeración `01/03` (`font-mono`), contención en ultrawide (`80rem`) y radios consistentes. |
| **Movimiento e Interacción** | `duration-micro` (`280ms`), `duration-stage` (`400ms`), `duration-reduced` (`120ms`), `ease-editorial`, variante `pointer-fine:` | Microinteracciones de botones, transición del split sticky, fundido en movimiento reducido y prevención de sticky hover táctil. |

### 4.2 Contrato de Props, Anclas y Switcher Comparativo (`[RF-1, RF-8]`)

1. **Props y anclas de cada módulo independiente:**
   ```ts
   export interface ProblemOptionBSectionProps {
     readonly id?: string; // Por defecto: "problema"
     readonly data?: ProblemOptionBSectionData;
     /** true en validación aislada (carga normal arriba del fold); false por defecto en landing completa [RF-8] */
     readonly isAboveTheFold?: boolean;
     readonly onCentralCtaClick?: () => void;
   }

   export interface ServicesOptionBSectionProps {
     readonly id?: string; // Por defecto: "servicios"
     readonly data?: ServicesOptionBSectionData;
     readonly isAboveTheFold?: boolean;
     readonly onSimulatedCtaClick?: (serviceId: string) => void;
   }
   ```
2. **Vista de validación y Switcher Comparativo (`Opción A` vs. `Opción B`) en `src/App.tsx`:**
   - `OptionBPreviewPage.tsx` monta dentro de `<main>` un `<h1>` `sr-only` de vista previa (para conservar jerarquía `H1 -> H2 -> H3` sin afectar los `H2` internos), seguido de `<ProblemOptionBSection id="problema" isAboveTheFold />` y `<ServicesOptionBSection id="servicios" />`.
   - `src/App.tsx` incorpora un **switcher discreto de vista previa** (`role="tablist"` o barra fija superior compacta con dos botones accesibles `"Opción A"` y `"Opción B"`, sincronizado con el parámetro de URL `?variant=a` / `?variant=b`, por defecto `b` o `a` configurable) que alterna el montaje completo entre `<OptionAPreviewPage />` y `<OptionBPreviewPage />`:
     - Al cambiar de variante, la anterior se desmonta por completo (liberando `rAF`, `ResizeObserver` e `IntersectionObserver`) y la nueva se monta desde cero con scroll restaurado arriba (`window.scrollTo({ top: 0, behavior: 'auto' })`), garantizando comparación justa sin estado ni estilos cruzados.
     - En la integración final de la landing de producción, el switcher de `App.tsx` desaparece y la landing importa directamente los barrels de la variante elegida (`src/sections/problem-option-b` y `src/sections/services-option-b`).

---

## 5. Decisiones Técnicas Justificadas y Alternativas Descartadas
**Cubre:** `[RF-1]` `[RF-2]` `[RF-3]` `[RF-4]` `[RF-5]` `[RF-7]` `[RF-8]` `[RF-9]`

| Decisión Elegida | Justificación Técnica | Alternativa Descartada y Motivo |
| :--- | :--- | :--- |
| **Motor orbital en `rAF` mutando refs (`transform` y `opacity`) + `ResizeObserver` sin librerías externas** `[RF-3, RF-9]` | Cumple `Constitucion.md` #1 (0 dependencias nuevas) y `AGENTS.md` #4 (solo `transform`/`opacity`, sin `filter: blur()`), garantiza pausa/reanudación en el ángulo exacto, respeta dinámicamente la zona segura ante zoom de texto al `200%` y permite distribución angular automática para `<= 6` ítems sin re-renders de React. | **CSS `@keyframes` puros con `animation-play-state`:** No permite adaptar dinámicamente los radios elípticos `(Rx, Ry)` a la altura real del bloque central bajo zoom `200%` o ultrawide sin cálculos complejos en JS, dificulta sincronizar la curva de opacidad de etiquetas frontales vs. traseras y exige keyframes fijos para un número fijo de tarjetas. **Framer Motion / GSAP:** Agregan 30–45 KB gzipped innecesarios y requieren aprobación de nueva librería. |
| **Profundidad exclusivamente con escala + opacidad y etiqueta sólida en mitad frontal (`opacity: 0` atrás)** `[RF-3, RF-9]` | Respeta estrictamente `AGENTS.md` #4 (prohibición de animar `filter: blur()`), sostiene 60fps estables en portátiles integrados, cumple WCAG AA en toda etiqueta visible y sobrevive intacto a Forced Colors sin degradados frágiles sobre imágenes. | **Desenfoque progresivo (`filter: blur()`) y degradados sobre imágenes:** Viola `AGENTS.md` #4, dispara repintados costosos por cuadro y vuelve ilegibles las etiquetas en modo Forced Colors o en tarjetas traseras congeladas. |
| **Capa canónica de solo lectura en `src/data/` + adaptadores locales por sección** `[RF-1, RF-7]` | Garantiza paridad de contenido B2B entre Opción A y Opción B con cero modificaciones a los archivos de Opción A, elimina acoplamiento con tipos específicos de la Opción A (como `ParallaxAnchor` o tupla fija de 3 servicios) y permite extensibilidad limpia a 4+ dolores/servicios. | **Importar `problemData` y `servicesData` directamente desde `src/sections/problem/` y `src/sections/services/`:** Acopla la Opción B a las carpetas internas de la Opción A, arrastrando propiedades del drawer y parallax que no pertenecen a la Opción B. |
| **Lista única de dolores con `lg:sr-only` (`PainPointsSemanticList`) + órbita `aria-hidden`** `[RF-4]` | Evita duplicar encabezados `H3` en el DOM, asegura paridad informativa exacta para lectores de pantalla en escritorio (`>= 1024px`) y renderiza la lista vertical limpia en `< 1024px` desde una sola fuente de verdad. | **Ocultar las tarjetas orbitales sin lista semántica o hacer enfocables las tarjetas en movimiento:** Dejaría sin acceso a los dolores a lectores de pantalla en escritorio o provocaría saltos de foco desorientadores sobre elementos en órbita. |
| **Hook `useActiveServicePillar` con banda `40%–60%`, empate superior y override por foco `Tab`** `[RF-5]` | Determinista ante pilares desbalanceados, scroll rápido, reingreso desde abajo y navegación secuencial por teclado, manteniendo costo CPU cero fuera del viewport vía compuerta `IntersectionObserver`. | **`IntersectionObserver` puro con `threshold` fijo:** Se vuelve impredecible cuando un pilar es más alto que la ventana o cuando el usuario navega con `Tab` en el borde inferior sin cruzar el umbral central. |
| **Caché de imágenes con contador monotónico en `useStickyImageLoader`** `[RF-8]` | Garantiza reemplazo inmediato por placeholder ante carga pendiente y descarta deterministamente respuestas tardías de servicios previos en redes lentas (cero condiciones de carrera). | **Cambiar únicamente el atributo `src` de un `<img>`:** Congela la imagen del servicio anterior mientras descarga la nueva o puede pintar una imagen obsoleta fuera de orden tras scroll rápido. |
| **Visual de Sección 4 `< 1024px` siempre encima del texto con `max-h` acotado** `[RF-6]` | Establece un ritmo editorial único y verificable en móvil/tablet, evita desorientación visual y protege la visibilidad del texto en pantallas de `320px`. | **Alternar visual encima/debajo o usar `aspect-square` sin tope de altura:** En `320px` un visual sin tope vertical empuja el título y el CTA fuera de la pantalla. |

---

## 6. Estrategia de Verificación y Pruebas
**Cubre:** `[RF-1]` `[RF-2]` `[RF-3]` `[RF-4]` `[RF-5]` `[RF-6]` `[RF-7]` `[RF-8]` `[RF-9]`

Cada tarea del futuro `tasks.md` y el cierre de la Opción B se validarán contra los siguientes chequeos verificables (`docs/Constitucion.md` #5 y `docs/AGENTS.md` #4–#6):

1. **Tipado estricto, build y auditoría de aislamiento (`[RF-1, RF-7]`):**
   - Ejecutar `npm run typecheck` (`tsc --noEmit`, `strict: true`, cero usos de `any`, cero errores).
   - Ejecutar `npm run build` confirmando bundle limpio sin dependencias nuevas ni CSS global agregado.
   - Verificación estática de imports: confirmar cero imports entre `src/sections/problem-option-b/`, `src/sections/services-option-b/`, `src/sections/problem/` y `src/sections/services/`.
2. **Extensibilidad y paridad de datos (`[RF-4, RF-5, RF-7]`):**
   - Validar mediante el switcher `Opción A` vs. `Opción B` que ambas comparten el mismo contenido B2B real sin estado residual al alternar.
   - Prueba controlada añadiendo temporalmente un 4.º dolor y un 4.º servicio en `b2bContent.data.ts`: confirmar que la lista visible/semántica muestra 4 dolores, la órbita mantiene un máximo de 6 tarjetas equiespaciadas por ángulo y el split sticky actualiza la numeración a `01/04`–`04/04` y desancla tras el 4.º pilar.
3. **Matriz Responsive y Casos Límite de Layout (`[RF-2, RF-3, RF-4, RF-6]`):**
   - Probar en los viewports: `320×568`, `375×812`, `768×1024`, `1023×768`, `1024×768`, `1280×650` (baja altura), `1440×900`, `2560×1080` (`21:9`) y `3440×1440` (`21:9` / `32:9`).
   - Verificar `scrollWidth <= clientWidth` en todos los anchos, ajuste multilínea limpio en CTAs y encabezados `01/03 + H3` desde `320px`, altura máxima acotada del visual superior en `< 1024px`, ausencia de recorte abrupto de la órbita en ultrawide y cero invasión sobre el bloque central ni sobre el `H2` de la Sección 4.
   - Probar **zoom de página al `200%`** (verificando transición limpia al cruzar `< 1024px`) y **zoom solo de texto al `200%`** (verificando crecimiento seguro sin recortes en etiquetas frontales, bloque central y pilares de servicio), más cadenas técnicas largas sin espacios en etiquetas orbitales, títulos y CTAs.
   - Simular aparición/ocultamiento de barras móviles y redimensionado cruzando `768px` y `1024px`.
4. **Mecánica orbital, GPU y control de pausa (`[RF-3, RF-9]`):**
   - En Chrome DevTools (Performance + Paint Flashing): confirmar que la órbita opera a 60fps sin repaints continuos ni `filter: blur()`, gira en sentido horario con ciclo `28s–36s`, oculta etiquetas en la mitad trasera (`opacity: 0`) y mantiene tarjetas sin hover ni clic.
   - Verificar pausa/reanudación manual desde el botón por ratón, teclado (`Enter`/`Espacio`) y emulación táctil en tablet horizontal (`1024×768`), pausa automática al hacer scroll fuera de la Sección 3 o cambiar de pestaña (`visibilitychange`), y respeto de la pausa manual al volver.
5. **Accesibilidad integral, teclado y Forced Colors (`[RF-2, RF-4, RF-5]`):**
   - Recorrer toda la vista exclusivamente con teclado (`Tab` / `Shift+Tab`): validar orden lógico, anillos `focus-visible` de alto contraste, ausencia de paradas en tarjetas orbitales y **activación inmediata del pilar y sincronización del visual izquierdo al tabular por los CTAs de la Sección 4**.
   - Auditar árbol de accesibilidad / lector de pantalla (NVDA o VoiceOver): verificar jerarquía `H1 (sr-only preview) -> H2 -> H3`, lectura completa de los dolores en escritorio vía `PainPointsSemanticList`, invisibilidad de la órbita (`aria-hidden`), silencio del visual sticky al scrollear y anuncio claro del estado del botón de pausa.
   - Activar emulación **Forced Colors** e **imágenes deshabilitadas**: verificar contraste WCAG AA en etiquetas frontales sobre superficie sólida, visibilidad del indicador estructural del servicio activo frente a inactivos (manteniendo WCAG AA en inactivos), bordes y focos.
6. **Movimiento Reducido (`prefers-reduced-motion`) (`[RF-9]`):**
   - Cargar con `prefers-reduced-motion: reduce`: verificar órbita estática desde el primer frame con los 3 dolores principales fijados al frente (etiquetas visibles WCAG AA) y los 3 secundarios atrás sin texto, ausencia del botón de pausa, precedencia en `< 1024px` y fundido de opacidad `≤ 150ms` en Sección 4.
   - Alternar la preferencia **en caliente durante la sesión** con el foco puesto sobre el botón de pausa y verificar la reubicación predecible del foco hacia el botón central sin recargar.
7. **Core Web Vitals y Resiliencia en Red Lenta (`[RF-8]`):**
   - Auditar con Lighthouse en móvil y escritorio verificando `CLS < 0.1`, `INP < 200ms` y `LCP` saludable.
   - Simular red **Slow 3G** + bloqueo selectivo de 2 de 6 imágenes orbitales y 1 imagen de servicio: confirmar placeholders inmediatos aislados en la órbita y **descarte de imágenes obsoletas** en el split sticky al scrollear velozmente `01 -> 02 -> 03` (sin sobrescribir nunca el servicio activo actual).

---

## 7. Matriz de Trazabilidad (Spec -> Plan)

| Requisito Funcional | Cobertura Explícita en el Plan |
| :--- | :--- |
| **RF-1** (Aislamiento modular, límite de dependencias y transición entre secciones) | Sec. 1 (carpetas aisladas `problem-option-b` y `services-option-b` sin imports cruzados ni acoplamiento con Opción A), Sec. 2.1 (`src/data/` solo lectura), Sec. 4.1–4.2 (tokens y switcher), Sec. 6 #1. |
| **RF-2** (Bloque central Sección 3: H2, subtítulo, CTA simulado y zona de resguardo) | Sec. 1 (`ProblemCentralBlock`), Sec. 2.2, Sec. 3.1, Sec. 3.2 (`useOrbitGeometry`), Sec. 4.2, Sec. 6 #3 y #5. |
| **RF-3** (Órbita elíptica horaria `28s–36s`, GPU-only `transform`/`opacity`, etiquetas frontales/traseras, pausa explícita y automática) | Sec. 1 (`OrbitStage`, `OrbitVisualCard`, `OrbitPauseButton`, `OrbitIcons`, `useOrbitMotion`, `useOrbitGeometry`), Sec. 3.1, Sec. 3.2, Sec. 5, Sec. 6 #4. |
| **RF-4** (Paridad accesible en escritorio con `lg:sr-only` y lista vertical visible en `< 1024px`) | Sec. 1 (`PainPointsSemanticList`, `useSectionViewportMotion`), Sec. 2.2, Sec. 3.1, Sec. 3.2 #5, Sec. 5, Sec. 6 #2 y #5. |
| **RF-5** (Sección 4: H2 a todo ancho, split sticky, banda `40%–60%`, bordes, empate superior, `Tab`, indicador estructural y CTAs) | Sec. 1 (`ServicesSectionHeader`, `ServiceStickyVisualStage`, `ServicePillarBlock`, `useActiveServicePillar`), Sec. 2.2, Sec. 3.1, Sec. 3.3, Sec. 4.1–4.2, Sec. 5, Sec. 6 #5. |
| **RF-6** (Sección 4 en `< 1024px`: 1 columna, sin sticky, visual siempre encima con `max-h` acotado) | Sec. 1 (`ServicePillarBlock`, `useServicesViewportMotion`), Sec. 3.1, Sec. 5, Sec. 6 #3. |
| **RF-7** (Datos B2B de solo lectura con paridad Opción A y extensibilidad con máximo 6 en órbita) | Sec. 1 (`src/data/`, adaptadores locales), Sec. 2.1–2.2, Sec. 5, Sec. 6 #1 y #2. |
| **RF-8** (Dimensiones explícitas, carga priorizada/diferida, fallos parciales aislados y anti-race-condition) | Sec. 1 (`OrbitVisualCard`, `ServiceStickyVisualStage`, `useStickyImageLoader`), Sec. 3.3 #4, Sec. 4.2 (`isAboveTheFold`), Sec. 5, Sec. 6 #7. |
| **RF-9** (`prefers-reduced-motion`, precedencia `< 1024px`, 3 principales al frente estáticos, fundido `≤ 150ms` y cambio en vivo con foco) | Sec. 1 (`useSectionViewportMotion`, `useServicesViewportMotion`, `OrbitPauseButton`), Sec. 3.2 #4, Sec. 3.3 #4, Sec. 5, Sec. 6 #6. |
