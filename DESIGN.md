---
name: GEPI Software — Plano Técnico / Ingeniería Editorial
description: Sistema visual de ingeniería editorial y plano técnico para la landing page B2B de GEPI Software.
colors:
  paper-ivory: "#F6F5F0"
  steel-navy: "#0F2537"
  slate-ink: "#4A6072"
  hairline-subtle: "rgba(15, 37, 55, 0.12)"
  hairline-strong: "rgba(15, 37, 55, 0.18)"
  blueprint-blue: "#123A63"
  deep-navy: "#0F2537"
  carbon-ink: "#141413"
  technical-white: "#F4F7FA"
  blueprint-cyan: "#A9C1DA"
  blueprint-grid-light: "rgba(15, 37, 55, 0.08)"
  blueprint-grid-dark: "rgba(169, 193, 218, 0.14)"
typography:
  display:
    fontFamily: "'Space Grotesk', system-ui, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "'Space Grotesk', system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  body:
    fontFamily: "'IBM Plex Sans', system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "'IBM Plex Mono', ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0.1em"
rounded:
  sm: "4px"
  md: "6px"
spacing:
  xs: "8px"
  sm: "16px"
  md: "24px"
  lg: "40px"
  xl: "64px"
components:
  button-primary-light:
    backgroundColor: "{colors.steel-navy}"
    textColor: "{colors.technical-white}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
  button-primary-light-hover:
    backgroundColor: "{colors.blueprint-blue}"
    textColor: "{colors.technical-white}"
  button-primary-dark:
    backgroundColor: "{colors.blueprint-cyan}"
    textColor: "{colors.steel-navy}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "12px 24px"
  button-primary-dark-hover:
    backgroundColor: "{colors.technical-white}"
    textColor: "{colors.steel-navy}"
  card-light:
    backgroundColor: "{colors.paper-ivory}"
    textColor: "{colors.steel-navy}"
    rounded: "{rounded.md}"
    padding: "24px"
  card-blueprint:
    backgroundColor: "{colors.blueprint-blue}"
    textColor: "{colors.technical-white}"
    rounded: "{rounded.md}"
    padding: "24px"
  badge-technical:
    backgroundColor: "{colors.deep-navy}"
    textColor: "{colors.blueprint-cyan}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "4px 10px"
---

# Sistema de Diseño — GEPI Software

**Dirección visual:** Plano Técnico / Ingeniería Editorial  
**Documentos rectores:** `docs/Constitucion.md`, `docs/AGENTS.md` y `PRODUCT.md`

---

## Overview

GEPI Software proyecta rigor de ingeniería de software B2B mediante un lenguaje visual de **Plano Técnico / Ingeniería Editorial**. La interfaz combina la claridad editorial del papel técnico claro (`#F6F5F0`) con la autoridad estructural del cianotipo arquitectónico (`#123A63`), respaldada por geometría filosa, bordes nítidos de `1px`, tipografía técnica de alta legibilidad y movimiento mecánico sin rebotes blandos.

Todo módulo de la landing (secciones 1 a 9) debe consumir exclusivamente estos tokens a través del tema global de Tailwind CSS, manteniendo aislamiento estricto por sección (`docs/Constitucion.md` #3 y `docs/AGENTS.md` #2) y cumplimiento verificable de accesibilidad WCAG AA, Forced Colors y `prefers-reduced-motion`.

---

## Colors

Paleta oficial basada en la **Paleta 8** y la **Paleta 16** aprobadas:

### Superficie clara (Sección 3 — Problema / Dolor y bloques editoriales claros)
- **Fondo papel marfil (`paper-ivory`):** `#F6F5F0` — superficie base de lectura editorial.
- **Tinta principal azul marino acero (`steel-navy`):** `#0F2537` — titulares `H2`/`H3`, texto de máximo énfasis y botones primarios sobre fondo claro.
- **Texto secundario gris pizarra (`slate-ink`):** `#4A6072` — párrafos de cuerpo, subtítulos y descripciones con contraste WCAG AA legible sobre `#F6F5F0`.
- **Líneas divisorias (`hairline-subtle` / `hairline-strong`):** `#0F2537` al `12%`–`18%` de opacidad (`rgba(15, 37, 55, 0.12)` a `rgba(15, 37, 55, 0.18)`) para retículas, separadores y bordes de `1px`.

### Superficie de impacto / arquitectura (Sección 4 — Servicios y paneles visuales)
- **Fondo cianotipo (`blueprint-blue`):** `#123A63` — superficie principal de la Sección 4 y paneles arquitectónicos.
- **Superficie profunda de contraste (`deep-navy` / `carbon-ink`):** `#0F2537` y `#141413` — marcos visuales, encabezados técnicos, superficies de mayor profundidad y contrastes estructurales.
- **Tinta principal blanco técnico (`technical-white`):** `#F4F7FA` — titulares, textos principales y trazos de máxima nitidez sobre fondos cianotipo y oscuros.
- **Acento secundario cian plano (`blueprint-cyan`):** `#A9C1DA` — etiquetas técnicas, numeraciones, líneas de diagrama, indicadores activos y detalles de plano técnico.

### Reglas cromáticas estrictas
- **Prohibido** usar el azul genérico de Tailwind (`blue-600` o derivados) en botones, bordes, acentos o estados activos.
- **Prohibido** usar fondos `slate-950` planos sin estructura, textura de plano técnico ni jerarquía tonal.
- Todos los pares texto/fondo deben cumplir como mínimo contraste **WCAG AA** (`>= 4.5:1` texto normal, `>= 3:1` texto grande y elementos gráficos) y preservar bordes y foco en modo **Forced Colors**.

---

## Typography

Las tres familias se cargan desde **Google Fonts**:

1. **Display / Titulares (`H2`, `H3`):** `Space Grotesk`
   - Pesos: `500`, `600`, `700`.
   - Tracking negativo ajustado: `-0.03em`.
   - Interlineado compacto: `1.05`–`1.15`.
   - Uso: manifiestos, títulos de sección (`H2`) y encabezados de dolores o pilares de servicio (`H3`).

2. **Cuerpo de texto:** `IBM Plex Sans`
   - Pesos: `400`, `500`, `600`.
   - Interlineado cómodo: `1.55`–`1.65`.
   - **Prohibido usar `Inter`** en cualquier parte de la interfaz.
   - Uso: párrafos, descripciones ampliadas, puntos clave y texto de botones.

3. **Datos, numeraciones y etiquetas de categoría:** `IBM Plex Mono`
   - Pesos: `400`, `500`, `600`.
   - En mayúsculas (`uppercase`) con tracking amplio de `0.08em` a `0.12em`, haciendo eco directo de `"SOFTWARE"` en el isotipo de GEPI.
   - Uso: progresión `01/03`, categorías de servicio, eyebrows técnicos, etiquetas de diagramas y badges de estado.

---

## Layout

- **Progresión mobile-first estricta:** Desde `320px` (móvil base) hasta monitores ultrawide (`21:9` / `32:9`), con quiebres coherentes en `< 768px` (móvil), `768px–1023px` (tablet) y `>= 1024px` (escritorio).
- **Contenedor editorial acotado:** Ancho máximo editorial centrado (`80rem` / `1280px`) para mantener proporciones legibles en pantallas ultrawide, mientras las superficies de fondo (`#F6F5F0` y `#123A63`) se extienden a sangre.
- **Ritmo de retícula técnica:** Separación limpia entre secciones mediante contraste tonal directo (papel marfil `#F6F5F0` -> cianotipo `#123A63`) y espaciado vertical generoso, sin saltos por barras dinámicas móviles (`svh` en lugar de `100vh` rígido).
- **Resiliencia:** Cero desbordamiento horizontal (`scrollWidth <= clientWidth`), tolerancia a zoom de página y solo texto al `200%` y cortes seguros de palabras técnicas largas.

---

## Elevation & Depth

- **Jerarquía por borde y plano tonal, no por sombras blandas:** La profundidad se construye mediante contraste entre superficies (`#F6F5F0`, `#123A63`, `#0F2537`, `#141413`) y **bordes nítidos de `1px`** (`#0F2537` al `12%`–`18%` en claro; `#A9C1DA` al `18%`–`30%` en cianotipo), reemplazando sombras difusas genéricas.
- **Textura de plano técnico (*blueprint*):** Los paneles visuales y marcos de arquitectura incorporan grillas ortogonales sutiles de `1px` como fondo estructural para reforzar precisión de ingeniería sin competir con el contenido.
- **Física de movimiento (inspirada en las animaciones `encastre` y `trazado` del logo):**
  - Curva oficial de aceleración/frenado: **`cubic-bezier(0.16, 1, 0.3, 1)`** — arranque firme y frenado seco, sin rebotes blandos ni elásticos (*no bounce*, *no spring*).
  - Propiedades permitidas: **exclusivamente `transform` y `opacity`** (aceleradas por GPU conforme a `docs/AGENTS.md` #4; prohibido animar `filter: blur()` o propiedades de layout).
  - Respeto estricto y dinámico a **`prefers-reduced-motion`**: desactivación de traslaciones, escalados y parallax, conservando únicamente transiciones mínimas de opacidad (`<= 150ms`) o estados estáticos limpios.

---

## Shapes

Lenguaje geométrico filoso y mecánico heredado del isotipo de GEPI Software:

- **Radios mínimos:** `4px` (`sm`) a `6px` (`md`) en botones, tarjetas, badges y marcos visuales. Quedan descartadas las tarjetas ultra redondeadas (`16px`–`24px`) o pills blandas donde rompan el carácter mecánico.
- **Bordes precisos:** Trazos de `1px` nítidos para delimitar contenedores, divisores, tablas de especificaciones y paneles de diagramas.
- **Guiño al corte diagonal de `45°`:** Uso puntual y controlado de esquina biselada a `45°` (por ejemplo, en badges de estado, etiquetas técnicas o marcos visuales principales) como firma geométrica conectada al logo, sin recargar cada elemento de la página.

---

## Components

- **Botones y CTAs:** Radios de `4px`, borde nítido de `1px`, altura mínima táctil `44px`, ajuste multilínea seguro, estados `hover` restringidos a puntero fino (`@media (hover: hover) and (pointer: fine)`), anillo `focus-visible` de alto contraste y transición firme con `cubic-bezier(0.16, 1, 0.3, 1)`.
- **Tarjetas y bloques de dolor/servicio:** Bordes de `1px`, radios de `4px`–`6px`, encabezados en `Space Grotesk`, metadatos/numeraciones `01/03` en `IBM Plex Mono` mayúsculas y diferenciación de estado activo mediante borde estructural acentuado e insignia técnica que sobrevivan a Forced Colors.
- **Regla obligatoria sobre visuales y marcos técnicos:**
  - Quedan **estrictamente prohibidas** las cajas oscuras vacías o placeholders lisos.
  - Cada tarjeta del manifiesto/órbita, cada visual sticky de dolor y cada una de las 3 tarjetas o visuales de servicio debe mostrar una **composición técnica nítida**: esquemas de arquitectura con líneas finas estilo cianotipo, nodos de flujo interconectados, métricas estructuradas o grillas limpias con contraste real sobre `#123A63` / `#0F2537` / `#141413` y trazos en `#F4F7FA` y `#A9C1DA`.

---

## Do's and Don'ts

### Hacer (Do's)
- Usar `#F6F5F0` + `#0F2537` + `#4A6072` en superficies claras (Sección 3) y `#123A63` + `#0F2537`/`#141413` + `#F4F7FA` + `#A9C1DA` en superficies de impacto/arquitectura (Sección 4 y paneles visuales).
- Cargar y aplicar `Space Grotesk` (titulares `H2`/`H3`), `IBM Plex Sans` (cuerpo) e `IBM Plex Mono` (numeraciones `01/03`, categorías y datos).
- Usar bordes nítidos de `1px`, radios de `4px`–`6px`, grillas sutiles de plano técnico y guiños puntuales de bisel a `45°`.
- Animar con `cubic-bezier(0.16, 1, 0.3, 1)` operando exclusivamente en `transform` y `opacity`, respetando `prefers-reduced-motion`.
- Proveer composiciones técnicas nítidas (diagramas, nodos, métricas estructuradas o grillas con contraste real) en cada visual de manifiesto, dolor y servicio.

### Evitar (Don'ts)
- **No usar** `blue-600` (u otros azules genéricos de Tailwind) ni fondos `slate-950` planos sin estructura.
- **No usar** la tipografía `Inter`.
- **No usar** tarjetas ultra redondeadas ni sombras difusas en lugar de bordes precisos de `1px`.
- **No usar** animaciones con rebote, elásticas ni efectos `filter: blur()` animados.
- **No dejar** cajas oscuras vacías ni placeholders lisos en tarjetas de manifiesto, visuales sticky de dolor o tarjetas de servicio.
