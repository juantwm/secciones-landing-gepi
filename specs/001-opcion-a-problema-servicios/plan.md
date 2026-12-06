# Plan Técnico — Opción A: Secciones 3 (Problema/Dolor) y 4 (Servicios)

**Proyecto:** Landing Page — GEPI Software  
**Identificador:** `001-opcion-a-problema-servicios`  
**Especificación fuente:** `specs/001-opcion-a-problema-servicios/spec.md`  
**Documentos rectores:** `docs/Constitucion.md` y `docs/AGENTS.md`  
**Stack acotado:** React, TypeScript (strict, `any` prohibido), Tailwind CSS y Vite (cero dependencias de terceros nuevas requeridas).

---

## 1. Estructura de Carpetas y Componentes Modulares
**Cubre:** `[RF-1]` `[RF-2]` `[RF-3]` `[RF-4]` `[RF-5]` `[RF-6]` `[RF-7]` `[RF-8]` `[RF-9]`

Para garantizar aislamiento modular estricto (`docs/Constitucion.md` #3 y `docs/AGENTS.md` #2) y permitir que 3 desarrolladores integren secciones en paralelo sin conflictos, la **Sección 3 (`problem`)** y la **Sección 4 (`services`)** vivirán en carpetas autocontenidas independientes con **cero imports cruzados entre sí**. Todo el código, tipos y componentes usan inglés técnico; el copy, etiquetas y textos accesibles viven exclusivamente en español dentro de archivos de datos tipados (`docs/Constitucion.md` #4 y #6).

```text
src/
├── styles/
│   └── tokens.css                          # Variables semánticas globales consumidas por el tema de Tailwind [RF-1]
├── sections/
│   ├── problem/                            # MÓDULO AISLADO — SECCIÓN 3 (Problema / Dolor) [RF-1, RF-2, RF-3, RF-7, RF-8, RF-9]
│   │   ├── index.ts                        # Barrel export público (solo ProblemSection y tipos públicos) [RF-1]
│   │   ├── ProblemSection.tsx              # Contenedor semántico <section>, coordina manifiesto + bloque de dolores [RF-1, RF-2, RF-3]
│   │   ├── components/
│   │   │   ├── ManifestoHero.tsx           # H2 central + 4–6 tarjetas flotantes parallax en >=1024px [RF-2, RF-9]
│   │   │   ├── FloatingVisualCard.tsx      # Tarjeta visual individual con dimensiones explícitas y fallback [RF-2, RF-8]
│   │   │   ├── PainPointsTrack.tsx         # Flujo apilado (<1024px) y split sticky (>=1024px) con banda 40%–60% [RF-3, RF-8, RF-9]
│   │   │   ├── PainPointCard.tsx           # Bloque individual de dolor (01/03, H3, descripción y visual en <1024px) [RF-3, RF-8]
│   │   │   └── StickyVisualStage.tsx       # Visual fijo izquierdo (>=1024px) con placeholder inmediato y fundido 300–500ms [RF-3, RF-8, RF-9]
│   │   ├── hooks/
│   │   │   ├── useParallaxProgress.ts      # Progreso [0..1] en rAF + gate IntersectionObserver, desactivado en <1024px / reduced-motion [RF-2, RF-9]
│   │   │   ├── useActivePainPoint.ts       # Cálculo del dolor más cercano al centro del viewport (banda 40%–60%) [RF-3]
│   │   │   └── useViewportMotionState.ts   # Listener reactivo de matchMedia (>=1024px y prefers-reduced-motion) [RF-2, RF-3, RF-9]
│   │   ├── types/
│   │   │   └── problem.types.ts            # Interfaces TypeScript estrictas de la Sección 3 [RF-7]
│   │   └── data/
│   │       └── problem.data.ts             # Copy B2B genérico de prueba en español (manifiesto, tarjetas y 3 dolores) [RF-7]
│   │
│   └── services/                           # MÓDULO AISLADO — SECCIÓN 4 (Servicios) [RF-1, RF-4, RF-5, RF-6, RF-7, RF-8, RF-9]
│       ├── index.ts                        # Barrel export público (solo ServicesSection y tipos públicos) [RF-1]
│       ├── ServicesSection.tsx             # Contenedor semántico <section>, encabezado H2, grilla y estado del drawer [RF-1, RF-4, RF-6]
│       ├── components/
│       │   ├── ServiceCard.tsx             # Control interactivo único (<button>) con visual de fondo, etiqueta, H3 e indicador circular [RF-4, RF-5, RF-8]
│       │   ├── ServiceDetailDrawer.tsx     # Panel lateral superpuesto (drawer) con portal, scroll lock, focus trap y scroll interno [RF-6, RF-9]
│       │   └── ServiceIcons.tsx            # 2 SVGs inline mínimos locales (flecha circular y cierre X) con currentColor [RF-4, RF-5, RF-6]
│       ├── hooks/
│       │   ├── useDrawerAccessibility.ts   # Focus trap, cierre por Escape, bloqueo de scroll y retorno de foco a la tarjeta origen [RF-6]
│       │   └── useReducedMotion.ts         # Listener reactivo local de prefers-reduced-motion [RF-9]
│       ├── types/
│       │   └── services.types.ts           # Interfaces TypeScript estrictas de la Sección 4 [RF-7]
│       └── data/
│           └── services.data.ts            # Copy B2B genérico de prueba en español (3 pilares + detalles + CTA simulado) [RF-7]
│
└── pages/
    └── OptionAPreviewPage.tsx              # Vista de validación aislada: compone <ProblemSection /> y <ServicesSection /> [RF-1, RF-8]

public/
└── assets/
    └── option-a/                           # Recursos visuales editoriales de prueba con relación de aspecto controlada [RF-8]
        ├── manifesto-1.webp ... manifesto-6.webp
        ├── pain-1.webp ... pain-3.webp
        └── service-1.webp ... service-3.webp
```

### Reglas de Frontera Modular (`[RF-1]`)
- **Prohibición de acoplamiento:** `src/sections/problem/` no importa nada de `src/sections/services/` ni viceversa.
- **Sin CSS global por sección:** Ninguna sección escribe selectores globales ni sobrescribe utilidades de Tailwind; ambas consumen exclusivamente clases utilitarias apoyadas en los tokens del tema.
- **Composición limpia:** `OptionAPreviewPage.tsx` solo monta ambas secciones en orden dentro de `<main>` (incluyendo un `<h1>` visualmente oculto `sr-only` exclusivamente para la vista de validación aislada, preservando la jerarquía `H1 -> H2 -> H3` sin alterar los `H2` internos de cada sección).

---

## 2. Modelo de Datos Tipado (Desacoplado de la UI)
**Cubre:** `[RF-2]` `[RF-3]` `[RF-4]` `[RF-6]` `[RF-7]` `[RF-8]`

### 2.1 Interfaces de la Sección 3 (`src/sections/problem/types/problem.types.ts`)

```ts
export interface MediaAsset {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  /** Encuadre opcional de foco (ej. "center", "top") para consistencia en distintos ratios [RF-8] */
  readonly objectPosition?: 'center' | 'top' | 'bottom';
  /** Token semántico de respaldo visual mientras carga o en caso de error [RF-1, RF-8] */
  readonly fallbackTone: 'surface-muted' | 'surface-accent' | 'surface-contrast';
}

export type ParallaxAnchor =
  | 'top-left'
  | 'top-right'
  | 'mid-left'
  | 'mid-right'
  | 'bottom-left'
  | 'bottom-right';

export interface FloatingManifestoCardData {
  readonly id: string;
  readonly anchor: ParallaxAnchor;
  /** Velocidad relativa acotada; el hook limita el desplazamiento máximo en px [RF-2] */
  readonly parallaxFactor: number;
  readonly optionalLabel?: string;
  readonly media: MediaAsset;
}

export interface PainPointItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly media: MediaAsset;
}

export interface ProblemSectionData {
  readonly sectionAriaLabel: string;
  readonly manifestoEyebrow?: string;
  readonly manifestoHeadline: string;
  readonly manifestoSubcopy?: string;
  /** Entre 4 y 6 tarjetas flotantes visibles únicamente en escritorio >= 1024px [RF-2] */
  readonly floatingCards: readonly FloatingManifestoCardData[];
  /** Lista extensible (inicialmente 3 elementos); la numeración 01/03 se deriva dinámicamente de su longitud [RF-3, RF-7] */
  readonly painPoints: readonly PainPointItem[];
}

export interface ProblemSectionProps {
  readonly id?: string;
  readonly data?: ProblemSectionData;
  /** True en validación aislada (carga prioritaria en primer pantallazo); false por defecto en landing integrada [RF-8] */
  readonly isAboveTheFold?: boolean;
}
```

### 2.2 Interfaces de la Sección 4 (`src/sections/services/types/services.types.ts`)

```ts
export interface ServiceMediaAsset {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly objectPosition?: 'center' | 'top' | 'bottom';
  readonly fallbackTone: 'surface-muted' | 'surface-accent' | 'surface-contrast';
}

export interface ServiceDetailData {
  readonly expandedDescription: string;
  /** 3 a 4 puntos clave de valor [RF-6] */
  readonly keyPoints: readonly string[];
  readonly simulatedCtaLabel: string;
  readonly simulatedCtaFeedback: string;
}

export interface ServicePillarItem {
  readonly id: string;
  readonly categoryLabel: string;
  readonly title: string;
  /** Etiqueta accesible explícita para la tarjeta como control único [RF-5] */
  readonly openActionAriaLabel: string;
  readonly media: ServiceMediaAsset;
  readonly detail: ServiceDetailData;
}

export interface ServicesSectionData {
  readonly sectionEyebrow?: string;
  readonly sectionTitle: string;
  readonly sectionSubtitle?: string;
  readonly closeDrawerAriaLabel: string;
  /** 3 pilares de servicio [RF-4] */
  readonly services: readonly [ServicePillarItem, ServicePillarItem, ServicePillarItem];
}

export interface ServicesSectionProps {
  readonly id?: string;
  readonly data?: ServicesSectionData;
  /** Permite priorizar carga solo si se previsualiza de forma aislada arriba del fold [RF-8] */
  readonly isAboveTheFold?: boolean;
  /** Callbacks opcionales para futura telemetría o integración sin acoplar estado [RF-1] */
  readonly onServiceOpen?: (serviceId: string) => void;
  readonly onSimulatedCtaClick?: (serviceId: string) => void;
}
```

### 2.3 Ejemplo Concreto de Datos B2B Genéricos en Español (`[RF-7]`)

**Sección 3 (`problem.data.ts`):**
- `manifestoHeadline`: `"Crecer no debería significar multiplicar procesos manuales ni perder visibilidad sobre tu operación."`
- `floatingCards` (4 tarjetas iniciales, ampliable hasta 6):
  1. `top-left` (`parallaxFactor: -0.6`, etiqueta opcional `"Procesos fragmentados"`)
  2. `top-right` (`parallaxFactor: 0.8`, etiqueta opcional `"Planillas paralelas"`)
  3. `bottom-left` (`parallaxFactor: 0.5`, etiqueta opcional `"Demoras en reportes"`)
  4. `bottom-right` (`parallaxFactor: -0.75`, etiqueta opcional `"Sistemas desconectados"`)
- `painPoints` (3 bloques iniciales; el formato `01/03`, `02/03`, `03/03` se calcula dinámicamente con `String(index + 1).padStart(2, '0') + '/' + String(total).padStart(2, '0')` para garantizar extensibilidad automática si se suma un 4.º bloque):
  1. `pain-fragmented-ops`: `"Información dispersa en múltiples herramientas"` — `"Los equipos pierden horas consolidando planillas, correos y sistemas heredados que no conversan entre sí, generando duplicidad y errores evitables."`
  2. `pain-bottlenecks`: `"Cuellos de botella que frenan la escala comercial"` — `"Cuando cada pedido, aprobación o seguimiento depende de tareas manuales, el crecimiento operativo eleva los costos más rápido que los ingresos."`
  3. `pain-blind-decisions`: `"Decisiones críticas sin visibilidad en tiempo real"` — `"Sin métricas confiables ni trazabilidad unificada, los líderes reaccionan tarde ante desvíos de inventario, tiempos de entrega o márgenes."`

**Sección 4 (`services.data.ts`):**
- `sectionTitle`: `"Arquitectura y software diseñados para destrabar tu operación"`
- `closeDrawerAriaLabel`: `"Cerrar detalle del servicio"`
- `services` (3 pilares):
  1. `service-custom-platforms` — Etiqueta: `"PLATAFORMAS A MEDIDA"` | Título: `"Software Operativo Centralizado"` | Detalle: descripción ampliada + 4 puntos clave (flujos unificados por área, trazabilidad extremo a extremo, permisos por rol, escalabilidad modular) + CTA simulado `"Solicitar diagnóstico de operación"` (feedback local no intrusivo en el drawer: `"Acción de demostración — el formulario de contacto se habilitará en la integración final."`).
  2. `service-automation` — Etiqueta: `"AUTOMATIZACIÓN E INTEGRACIÓN"` | Título: `"Conexión de Sistemas y Procesos"` | Detalle: descripción ampliada + 3 puntos clave (eliminación de carga manual duplicada, sincronización segura entre ERP/CRM, alertas automáticas ante desvíos) + CTA simulado `"Explorar integraciones posibles"`.
  3. `service-analytics` — Etiqueta: `"DATOS Y PRODUCTO DIGITAL"` | Título: `"Tableros y Experiencias B2B"` | Detalle: descripción ampliada + 4 puntos clave (indicadores en tiempo real para dirección, portales de autogestión para clientes/proveedores, diseño centrado en adopción del equipo, evolución iterativa continua) + CTA simulado `"Ver alcance de implementación"`.

---

## 3. Arquitectura de Animaciones, Scroll y Accesibilidad
**Cubre:** `[RF-2]` `[RF-3]` `[RF-4]` `[RF-5]` `[RF-6]` `[RF-8]` `[RF-9]`

Todas las animaciones operan **exclusivamente sobre propiedades aceleradas por GPU (`transform` y `opacity`)** (`docs/AGENTS.md` #4), sin animar `height`, `width`, `top`, `left` ni `margin`.

### 3.1 Enfoque Mobile-First y Matriz de Breakpoints (`[RF-2, RF-3, RF-4, RF-9]`)

| Rango de Viewport | Manifiesto (Sección 3) | Dolores Operativos (Sección 3) | Tarjetas de Servicios (Sección 4) |
| :--- | :--- | :--- | :--- |
| **Móvil (`320px–767px`)** *(base)* | Flujo vertical limpio, H2 centrado/alineado, **sin tarjetas flotantes** ni parallax. | 1 columna vertical; cada dolor (`01/03` + H3 + texto) se apila con su propio visual encima/debajo. Scroll 100% nativo, sin `sticky`. | 1 columna vertical apilada; altura proporcionada con `aspect-[4/5]` o `min-h` acotado (evitando `100vh` rígido por barras móviles). Sin carrusel horizontal. |
| **Tablet (`768px–1023px`)** | Flujo vertical limpio, **sin tarjetas flotantes** ni parallax. | 1 columna vertical limpia con mayor holgura tipográfica; sin `sticky`. | Grilla de 2 columnas (`md:grid-cols-2`, con la 3.ª tarjeta centrada o en fila equilibrada manteniendo alturas uniformes). |
| **Escritorio (`>= 1024px`)** | H2 central protegido por zona segura + **4 a 6 tarjetas flotantes** con parallax acotado y reversible. | Split sticky en 2 columnas (`lg:grid-cols-12`): columna izquierda fija (`lg:sticky`) con `StickyVisualStage`; columna derecha desplazable con los dolores. | 3 columnas en una sola fila horizontal (`lg:grid-cols-3`) con alturas uniformes (`h-full`, relación vertical alta). |
| **Ultrawide (`>= 1536px`)** | Acotado al contenedor editorial centrado (`max-w-editorial`) para que las tarjetas flotantes mantengan cohesión con el H2. | Acotado a `max-w-editorial`; altura máxima del visual fijo acotada proporcionalmente (`max-h-[75svh]`). | Acotado a `max-w-editorial` preservando proporciones de las 3 tarjetas; las superficies de fondo se extienden a sangre. |

**Manejo de barras dinámicas móviles y pantallas de baja altura:**
- Se evita `h-screen` (`100vh`) en bloques de contenido móvil para prevenir saltos al ocultarse la barra del navegador; se emplean espaciados verticales proporcionales y `svh` (`min-h-[70svh]` / `max-h-[72svh]` en el contenedor sticky de escritorio).
- En pantallas de escritorio muy bajas (ej. `1280×650`), `StickyVisualStage` limita su altura con `max-h-[calc(100svh-8rem)]` y `aspect-[4/3]` adaptable para no recortar nunca el encuadre.

### 3.2 Lógica del Parallax en el Manifiesto (`[RF-2, RF-9]`)
- **Condición de ejecución:** Activo **únicamente** cuando `isDesktop (>= 1024px) && !prefersReducedMotion`.
- **Compuerta de eficiencia (`IntersectionObserver`):** El listener de scroll `{ passive: true }` solo se suscribe mientras `ManifestoHero` intersecta el viewport (con margen preventivo de `150px`), logrando costo CPU cero cuando el usuario está en otra sección.
- **Cálculo acotado y reversible:** En cada frame coalescido por `requestAnimationFrame`:
  1. Se calcula el progreso normalizado `p = clamp((viewportHeight - rect.top) / (viewportHeight + rect.height), 0, 1)`.
  2. Se centra en `delta = (p - 0.5) * 2` (`[-1, 1]`).
  3. Cada tarjeta aplica `translateY = clamp(delta * parallaxFactor * MAX_TRAVEL_PX, -MAX_TRAVEL_PX, MAX_TRAVEL_PX)` con `MAX_TRAVEL_PX = 42` mediante `transform: translate3d(0, ${translateY}px, 0)`.
  4. Al desplazarse hacia arriba o abajo, `delta` se recalcula de forma continua y totalmente reversible.
- **Zona segura de legibilidad:** Las 4–6 tarjetas se posicionan exclusivamente en los carriles laterales/perimetrales del contenedor editorial (`pointer-events-none select-none`), dejando un corredor central reservado para el texto del manifiesto (`z-10`) de modo que ningún desplazamiento dentro de `±42px` pueda invadir o tapar el H2.

### 3.3 Sincronización del Bloque Split Sticky y Carga Lenta (`[RF-3, RF-8, RF-9]`)
- **Transición manifiesto → dolores y desanclaje:** El bloque de dolores usa `position: sticky` nativo (`lg:sticky lg:top-[15svh]`) sobre la columna izquierda dentro del contenedor padre que envuelve a los `N` bloques de dolor. Esto garantiza:
  - Encuadre inmediato del primer dolor (`01/03`) al entrar al bloque dividido.
  - Desanclaje 100% natural al terminar el último dolor, acompañando el scroll hacia la Sección 4 sin scripts de fijación manuales ni saltos de layout.
- **Criterio exacto de activación (banda central 40%–60%):**
  - `useActivePainPoint` mantiene un `IntersectionObserver` como compuerta sobre el contenedor `PainPointsTrack`.
  - Cuando la pista es visible en escritorio (`>= 1024px`), un callback coalescido en `requestAnimationFrame` mide el centro vertical de cada bloque de dolor (`itemCenter = rect.top + rect.height / 2`) frente al centro del viewport (`vpCenter = viewportHeight * 0.5`).
  - Se selecciona el bloque con menor distancia `|itemCenter - vpCenter|`. Si el bloque activo actual sigue dentro de la banda central `[0.4 * vpHeight, 0.6 * vpHeight]` y otro bloque apenas toca el borde, se conserva el activo actual hasta que el nuevo bloque quede estrictamente más cerca del centro — eliminando parpadeos en fronteras y resistiendo dolores de distinta longitud o scroll rápido/saltos directos.
- **Transición visual y manejo inmediato de carga lenta (`[RF-3, RF-8]`):**
  - `StickyVisualStage` conserva un mapa en memoria (`loadedSrcSet`) de imágenes ya decodificadas.
  - Al cambiar `activePainPointId`, la etapa cambia inmediatamente el destino al nuevo dolor:
    - Si la imagen del nuevo dolor ya está cargada, se realiza un fundido cruzado suave de `opacity` (y opcionalmente un micro-asentamiento `translate3d` de `6px -> 0`) con duración de **400ms** (dentro del rango verificable **300ms–500ms**) y curva de desaceleración suave (`cubic-bezier(0.22, 1, 0.36, 1)`).
    - Si la imagen del nuevo dolor **aún está cargando** o falló, se muestra **de inmediato** el respaldo visual del nuevo dolor (superficie tonal de tokens globales con dimensiones fijas reservadas), nunca congelando la imagen del dolor anterior; cuando dispara `onLoad`, la imagen reemplaza el placeholder con un fundido suave de `opacity` (300ms).
- **Accesibilidad en lectores de pantalla:** El contenedor `StickyVisualStage` (solo escritorio) lleva `aria-hidden="true"` para que los cambios automáticos de visual al scrollear sean **completamente silenciosos** para lectores de pantalla. La información textual completa (`01/03`, H3 y descripción) y las descripciones visuales equivalentes permanecen accesibles en orden natural de lectura dentro de cada `PainPointCard`.

### 3.4 Microinteracciones de Tarjetas y Panel Lateral Superpuesto (Drawer) (`[RF-4, RF-5, RF-6]`)
- **Control interactivo único (`ServiceCard`):**
  - La tarjeta semántica `<article>` contiene un único `<button type="button">` que ocupa el 100% de la superficie de la tarjeta (`w-full h-full text-left`), con `aria-label={service.openActionAriaLabel}`, `aria-haspopup="dialog"` y `aria-expanded={isOpen}`.
  - Dentro del botón viven: la capa visual de fondo (con gradiente/scrim de contraste AA basado en tokens), la etiqueta superior, el `<h3>` del título (con corte seguro `break-words` / `hyphens-auto` para palabras largas) y el **botón circular indicador** marcado con `aria-hidden="true"`. Así existe **una sola parada de tabulación por tarjeta** y cero elementos interactivos anidados.
- **Estados visuales explícitos (`[RF-5]`):**
  - **Reposo:** Visual de fondo encuadrado (`object-cover`), scrim de contraste, etiqueta superior, título H3 y botón circular visible como señal clara (clave para dispositivos táctiles).
  - **Hover (solo puntero fino):** Aplicado exclusivamente bajo `@media (hover: hover) and (pointer: fine)` (variante personalizada de Tailwind o media query de utilidad), evitando *sticky hover* en pantallas táctiles. Duración **300ms** (rango **200ms–350ms**) con `ease-out`: escala sutil `scale(1.03)` sobre la imagen de fondo y desplazamiento/acento de color en el indicador circular (`translate-x-0.5` / cambio de contraste).
  - **Focus-visible:** Anillo de foco de alto contraste (`focus-visible:outline-2 focus-visible:outline-offset-4`) visible incluso en modo `forced-colors`.
  - **Active (pulsación):** Compresión breve `active:scale-[0.985]` durante el toque/clic (suprimida si `prefers-reduced-motion`).
  - **Abierto (mientras su drawer está activo):** Borde de acento y realce de estado en la tarjeta origen indicando cuál servicio está siendo inspeccionado.
- **Panel Lateral Superpuesto (`ServiceDetailDrawer` — `[RF-6]`):**
  - Renderizado mediante `createPortal` en `document.body` con `role="dialog"`, `aria-modal="true"` y `aria-labelledby` apuntando al título del servicio dentro del panel.
  - **Disposición:** Panel lateral derecho en tablet/escritorio (`max-w-lg w-full h-full`) y hoja amplia de altura segura en móvil (`max-h-[92svh]`), con cabecera fija (incluyendo botón de cierre explícito `aria-label={closeDrawerAriaLabel}`), cuerpo con scroll interno (`overflow-y-auto overscroll-contain`) y pie con el CTA simulado.
  - **Comportamiento del hook `useDrawerAccessibility`:**
    1. Al abrir: guarda referencia a `document.activeElement` (la tarjeta origen), bloquea scroll del `body` compensando el ancho del scrollbar para evitar desplazamiento horizontal, mueve foco al encabezado o botón de cierre del drawer, y activa *focus trap* cíclico (`Tab` / `Shift+Tab`) entre los elementos enfocables internos.
    2. Cierre: responde a botón de cierre explícito, tecla `Escape` o clic/toque en el backdrop atenuado.
    3. Al cerrar: libera el scroll lock y devuelve el foco exactamente a la tarjeta origen con `focus({ preventScroll: true })`.
    4. Determinismo ante clics rápidos: el estado almacena `activeServiceId: string | null`, imposibilitando abrir dos paneles simultáneos.

### 3.5 Fallback Dinámico para `prefers-reduced-motion` (`[RF-9]`)
- Ambos módulos suscriben un listener en vivo (`matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', ...)`) para reaccionar **dinámicamente durante la sesión** sin recargar la página.
- **Precedencia:** Si `viewport < 1024px`, las tarjetas flotantes del manifiesto no se renderizan nunca (prevalece la regla móvil/tablet).
- **En escritorio (`>= 1024px`) con `reducedMotion === true`:**
  - Las 4–6 tarjetas del manifiesto se renderizan fijas en su posición base (`transform: none`), sin suscribir el listener de parallax.
  - Los cambios del visual en `StickyVisualStage` y la apertura/cierre de `ServiceDetailDrawer` eliminan cualquier `transform`/`scale`/`translate` y pasan a un fundido mínimo de `opacity` de **120ms** (`≤ 150ms`) o cambio instantáneo.
  - Se desactivan las escalas en hover y `active`, manteniendo únicamente cambios de contraste/color y anillos `focus-visible`.
  - Cualquier scroll programático usa `behavior: 'auto'` (suprimiendo `smooth`).

---

## 4. Contrato de Integración con el Resto de la Landing
**Cubre:** `[RF-1]` `[RF-4]` `[RF-7]` `[RF-8]`

### 4.1 Tokens Globales de Tailwind Esperados (`[RF-1]`)
Ambas secciones consumen exclusivamente estos tokens semánticos (definidos en el tema de Tailwind sobre `src/styles/tokens.css`), sin colores hexadecimales hardcodeados en JSX ni CSS global ad-hoc:

| Categoría | Tokens Semánticos Esperados | Uso en Opción A |
| :--- | :--- | :--- |
| **Superficies** | `bg-surface-primary`, `bg-surface-secondary`, `bg-surface-elevated`, `bg-surface-scrim` | Contraste tonal entre Sección 3 (`surface-primary`) y Sección 4 (`surface-secondary`), fondo del drawer (`surface-elevated`) y scrim legible en tarjetas (`surface-scrim`). |
| **Respaldo Visual** | `bg-fallback-muted`, `bg-fallback-accent`, `bg-fallback-contrast` | Placeholders durante carga lenta o error de imágenes (`RF-8`). |
| **Texto** | `text-ink-primary`, `text-ink-secondary`, `text-ink-muted`, `text-ink-inverse` | Jerarquía editorial en H2/H3, numeración `01/03`, descripciones y textos sobre visuales oscuros. |
| **Bordes y Acentos** | `border-line-subtle`, `border-line-strong`, `bg-accent-primary`, `text-accent-on-primary`, `ring-focus-visible` | Separadores editoriales, énfasis del dolor activo, acento del botón circular y anillo `focus-visible` de alto contraste. |
| **Tipografía** | `font-display`, `font-sans`, `font-mono` | H2/H3 editoriales (`font-display`), cuerpo (`font-sans`) y numeración de progreso `01/03` (`font-mono`). |
| **Contenedor y Ritmo** | `max-w-editorial` (ej. `80rem` / `1280px`), `rounded-card`, `rounded-pill`, `shadow-editorial`, `shadow-drawer` | Contención en pantallas ultrawide, radios consistentes y elevación sobria. |
| **Movimiento** | `duration-micro` (`280ms`), `duration-stage` (`400ms`), `duration-reduced` (`120ms`), `ease-editorial` (`cubic-bezier(0.22, 1, 0.36, 1)`) | Ritmos verificables centralizados en el tema (`RF-3`, `RF-5`, `RF-9`). |

### 4.2 Contrato de Props, Anclas y Callbacks
- **Anclas por defecto:**
  - `ProblemSection`: `id = "problema"` (permite enlaces directos desde la navegación global futura hacia `#problema`).
  - `ServicesSection`: `id = "servicios"` (permite enlaces hacia `#servicios`).
- **Props de integración:**
  - `data` opcional en ambas secciones (si se omite, consumen `problemData` / `servicesData` locales, garantizando operación autónoma inmediata).
  - `isAboveTheFold?: boolean`: en la landing completa se omite (`false`, activando `loading="lazy"` debajo del fold conforme a `docs/AGENTS.md` #4); en `OptionAPreviewPage` se pasa `isAboveTheFold={true}` a `ProblemSection` para no penalizar el LCP del primer pantallazo de validación (`RF-8`).
  - `onServiceOpen` y `onSimulatedCtaClick`: callbacks opcionales en `ServicesSection` para conectar analítica o abrir un formulario real de contacto en fases posteriores sin reescribir el módulo.

---

## 5. Decisiones Técnicas Justificadas y Alternativas Descartadas
**Cubre:** `[RF-1]` `[RF-2]` `[RF-3]` `[RF-5]` `[RF-6]` `[RF-8]` `[RF-9]`

| Decisión Elegida | Justificación Técnica | Alternativa Descartada y Motivo |
| :--- | :--- | :--- |
| **Animaciones nativas (Tailwind CSS + `rAF` pasivo + `matchMedia`) sin librerías externas** `[RF-2, RF-3, RF-5, RF-9]` | Cumple estrictamente `Constitucion.md` #1 (0 dependencias nuevas, 0 KB extra en bundle), anima exclusivamente `transform`/`opacity` y garantiza limpieza instantánea al cambiar breakpoints o `prefers-reduced-motion`. | **Framer Motion / GSAP ScrollTrigger:** Añaden ~30–45 KB gzipped innecesarios para 3 efectos acotados, complejizan la desactivación en caliente en `<1024px` y requieren aprobación de dependencia global. |
| **Detección de dolor activo por centro vertical (40%–60%) en `rAF` con compuerta `IntersectionObserver`** `[RF-3]` | Preciso y determinista ante dolores de altura desigual, scroll rápido o saltos directos, con costo CPU nulo cuando la sección está fuera del viewport. | **`IntersectionObserver` puro con umbrales fijos:** Falla o deja estados ambiguos cuando un bloque de dolor supera la altura de la banda central o el usuario arrastra la barra de scroll velozmente. |
| **Panel lateral superpuesto (Drawer) vía Portal** `[RF-6]` | Preserva alturas idénticas en las 3 tarjetas (`CLS < 0.1`), ofrece scroll interno cómodo para 3–4 puntos clave + CTA y resuelve foco y bloqueo de fondo limpiamente. | **Expansión inline sobre la tarjeta:** Rompe la uniformidad de altura de la fila en escritorio, genera CLS al empujar contenido inferior y complica la lectura con zoom al 200%. |
| **Control interactivo único (`<button>`) + indicador circular `aria-hidden`** `[RF-5]` | Evita controles interactivos anidados (HTML inválido), ofrece una sola parada de tabulación clara y maximiza el área táctil. | **Tarjeta clicable con `<div>` + `<button>` interno separado:** Duplica foco de teclado o genera vulneraciones de accesibilidad semántica. |
| **2 SVGs inline locales (`ServiceIcons.tsx`) con `currentColor`** `[RF-4, RF-5, RF-6]` | Cero dependencias nuevas para solo 2 íconos (flecha y cierre) y adaptación automática en modo Forced Colors / alto contraste. | **Instalar `lucide-react` / `heroicons`:** Sobredimensionado para 2 íconos en una validación aislada; si toda la landing adopta una librería de íconos en el futuro, el reemplazo queda encapsulado en `ServiceIcons.tsx`. |
| **Alturas proporcionales y `svh` en lugar de `100vh`** `[RF-2, RF-3, RF-4]` | Evita saltos bruscos cuando los navegadores móviles ocultan o muestran su barra de direcciones durante el scroll. | **`h-screen` / `100vh` rígido:** Provoca saltos visuales y recortes frecuentes en iOS Safari y Chrome Android. |
| **Prop `isAboveTheFold` para priorizar carga según contexto** `[RF-8]` | Protege LCP en la entrega de validación aislada (donde Sección 3 es el primer pantallazo) y mantiene `loading="lazy"` al integrarse debajo del fold en la landing completa. | **`loading="lazy"` incondicional en todas las imágenes:** Penalizaría LCP durante la validación aislada de la Opción A. |

---

## 6. Estrategia de Verificación y Pruebas
**Cubre:** `[RF-1]` `[RF-2]` `[RF-3]` `[RF-4]` `[RF-5]` `[RF-6]` `[RF-7]` `[RF-8]` `[RF-9]`

Cada tarea de implementación del futuro `tasks.md` y el cierre completo de la Opción A se validarán contra los siguientes chequeos obligatorios (`docs/Constitucion.md` #5 y `docs/AGENTS.md` #4–#6):

1. **Tipado estricto y compilación limpia (`[RF-1, RF-7]`):**
   - Ejecutar `npx tsc --noEmit` con `strict: true` (cero errores, cero usos de `any`).
   - Ejecutar `npm run build` verificando bundle limpio, sin advertencias de resolución ni CSS global no autorizado.
   - Verificación estática de aislamiento: confirmar ausencia de imports entre `src/sections/problem/` y `src/sections/services/`.
2. **Desacoplamiento y extensibilidad de datos (`[RF-3, RF-7]`):**
   - Prueba controlada añadiendo temporalmente un 4.º dolor en `problem.data.ts` y verificando que la numeración pasa automáticamente a `01/04`–`04/04`, el bloque sticky recorre los 4 elementos y se desancla sin tocar ningún componente JSX.
3. **Matriz Responsive y Casos Límite de Layout (`[RF-2, RF-3, RF-4]`):**
   - Probar en DevTools y dispositivos reales en los anchos: `320px`, `375px`, `768px`, `1023px`, `1024px`, `1280×650` (baja altura), `1440px` y `2560px` (ultrawide).
   - Confirmar `scrollWidth <= clientWidth` (cero desbordamiento horizontal), sin tarjetas flotantes ni sticky en `<1024px`, alturas uniformes de tarjetas en tablet/escritorio y redimensionado cruzando `768px` y `1024px` (incluso con el drawer abierto).
   - Probar zoom de texto del navegador al `200%` y cadenas técnicas largas sin espacios verificando ausencia de solapamientos con el botón circular y scroll interno operativo en el drawer.
4. **Accesibilidad (a11y) y Teclado (`[RF-5, RF-6, RF-9]`):**
   - Recorrer ambas secciones exclusivamente con teclado (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`): confirmar una única parada por tarjeta, `focus-visible` de alto contraste, foco atrapado dentro del drawer y retorno exacto a la tarjeta origen al cerrar.
   - Validar jerarquía de encabezados (`H2` manifiesto -> `H3` dolores -> `H2` servicios -> `H3` tarjetas) y comprobar con lector de pantalla (NVDA / VoiceOver) que el botón circular es ignorado (`aria-hidden`) y los cambios visuales al scrollear en el bloque sticky son silenciosos.
   - Activar emulación de **Forced Colors (Alto Contraste)** e **imágenes deshabilitadas** confirmando visibilidad de bordes, botón circular, dolor activo y contraste WCAG AA.
5. **Movimiento Reducido (`prefers-reduced-motion`) (`[RF-9]`):**
   - Activar `prefers-reduced-motion: reduce` en DevTools (Rendering): confirmar ausencia de parallax en escritorio (tarjetas estáticas), precedencia móvil (sin tarjetas flotantes en `<1024px`), supresión de escalas/smooth-scroll y transiciones ≤ 150ms.
   - Alternar la preferencia **en caliente durante la sesión** (con scroll a mitad de sección y con el drawer abierto) verificando adaptación inmediata sin recargar.
6. **Core Web Vitals y Red Lenta (`[RF-8]`):**
   - Ejecutar auditoría Lighthouse y panel Performance en móvil y escritorio verificando: `CLS < 0.1`, `INP < 200ms` (clics rápidos consecutivos en tarjetas y cierre de drawer) y `LCP` saludable.
   - Simular red **Slow 3G** y bloqueo individual de una imagen de dolor para verificar que el bloque sticky muestra de inmediato el placeholder del nuevo dolor (nunca la imagen previa congelada) y realiza el reemplazo suave al completar la carga.

---

## 7. Matriz de Trazabilidad (Spec -> Plan)

| Requisito Funcional | Cobertura en el Plan |
| :--- | :--- |
| **RF-1** (Aislamiento modular y tokens globales) | Sec. 1 (carpetas aisladas sin imports cruzados), Sec. 4.1 (tokens Tailwind), Sec. 4.2 (contrato de props), Sec. 6 #1. |
| **RF-2** (Manifiesto mobile-first + parallax 4–6 tarjetas en escritorio) | Sec. 1 (`ManifestoHero`, `FloatingVisualCard`, `useParallaxProgress`), Sec. 2.1, Sec. 3.1, Sec. 3.2, Sec. 5. |
| **RF-3** (Dolores apilados + split sticky 40%–60%, 300–500ms, desanclaje) | Sec. 1 (`PainPointsTrack`, `StickyVisualStage`, `useActivePainPoint`), Sec. 2.1, Sec. 3.1, Sec. 3.3, Sec. 5. |
| **RF-4** (3 tarjetas inmersivas, H2/H3, responsive móvil/tablet/escritorio) | Sec. 1 (`ServicesSection`, `ServiceCard`), Sec. 2.2, Sec. 3.1, Sec. 3.4, Sec. 6 #3. |
| **RF-5** (Control único, hover puntero fino 200–350ms, focus-visible, active) | Sec. 1 (`ServiceCard`, `ServiceIcons`), Sec. 3.4, Sec. 5, Sec. 6 #4. |
| **RF-6** (Detalle en drawer superpuesto, focus trap, scroll lock, retorno foco) | Sec. 1 (`ServiceDetailDrawer`, `useDrawerAccessibility`), Sec. 2.2, Sec. 3.4, Sec. 5, Sec. 6 #4. |
| **RF-7** (Contenido B2B genérico desacoplado y extensible) | Sec. 1 (`data/*.ts`, `types/*.ts`), Sec. 2.1–2.3, Sec. 6 #2. |
| **RF-8** (Carga priorizada/diferida, dimensiones explícitas y placeholder inmediato) | Sec. 1 (`FloatingVisualCard`, `StickyVisualStage`), Sec. 2.1–2.2, Sec. 3.3, Sec. 4.2 (`isAboveTheFold`), Sec. 6 #6. |
| **RF-9** (`prefers-reduced-motion`, precedencia móvil y cambio dinámico) | Sec. 1 (`useViewportMotionState`, `useReducedMotion`), Sec. 3.1, Sec. 3.5, Sec. 6 #5. |
