# Especificación — Opción B: Secciones 3 (Problema/Dolor) y 4 (Servicios)

**Proyecto:** Landing Page — GEPI Software  
**Identificador:** `002-opcion-b-problema-servicios`  
**Estado:** En revisión  
**Idioma de producto:** Español  
**Documentos rectores:** Principios de la Constitución del proyecto y reglas operativas del agente

---

## 1. Contexto y Objetivo

### Contexto
La landing page de GEPI Software busca comunicar con claridad, dinamismo y autoridad editorial el valor de sus soluciones B2B. Para comparar propuestas de diseño, narrativa visual y animaciones en igualdad de condiciones frente a la Opción A antes de invertir en copy comercial definitivo y recursos gráficos finales de marca, el equipo necesita definir y validar la **Opción B** para dos módulos consecutivos: la **Sección 3 (Problema / Dolor)** y la **Sección 4 (Servicios)**.

Ambas secciones se conciben desde una base **mobile-first** y como **módulos independientes y autocontenidos** dentro de la variante Opción B, sin estado ni estilos acoplados entre sí ni con la Opción A. Las únicas dependencias compartidas permitidas son la lectura de los datos B2B genéricos (en modo solo lectura) y los tokens globales de diseño del proyecto, logrando continuidad visual exclusivamente a través de esos tokens y de su orden consecutivo en pantalla.

### Objetivo
Definir dos secciones independientes pero narrativamente coherentes que:
1. Capturen la atención sobre los dolores operativos B2B en la **Sección 3** mediante un bloque central (encabezado, mensaje breve y botón de llamado a la atención) rodeado en escritorio por una órbita elíptica cerrada de tarjetas visuales decorativas con movimiento continuo lento, percepción de profundidad exclusivamente mediante escala y opacidad (`transform` y `opacity`) y control explícito de pausa/reanudación, mientras exponen los dolores operativos completos de forma accesible en escritorio y como lista vertical limpia en móvil y tablet.
2. Presenten los 3 pilares de servicio de GEPI Software en la **Sección 4** mediante un encabezado a todo ancho seguido en escritorio por un bloque dividido (split sticky) donde un visual fijo a la izquierda acompaña y cambia suavemente según el servicio activo mientras a la derecha se recorren los servicios con numeración, descripción ampliada, puntos clave y botón de llamado a la atención simulado, apilándose en móvil y tablet en una sola columna con el visual siempre encima de cada bloque de texto.
3. Permitan validar dirección visual, fluidez de animaciones aceleradas por GPU, rendimiento (Core Web Vitals), accesibilidad integral y comportamiento responsive desde `320px` hasta monitores ultrawide (`21:9` / `32:9`) usando contenido B2B genérico de solo lectura desacoplado de la presentación.

---

## 2. Usuarios

- **Visitante B2B decisor (cliente potencial):** Directores de operaciones, gerentes de tecnología, fundadores o líderes de negocio que evalúan a GEPI Software desde celular, tablet o escritorio. Necesitan identificar en segundos si GEPI comprende sus cuellos de botella operativos y explorar con claridad qué ofrece cada pilar de servicio sin fricción visual.
- **Visitante con necesidades de accesibilidad o sensibilidad al movimiento:** Personas que navegan mediante teclado, lectores de pantalla, dispositivos táctiles de gran formato, zoom de página o de texto (hasta `200%`), modo de alto contraste del sistema (Forced Colors) o con la preferencia de movimiento reducido (`prefers-reduced-motion`) activada, y requieren una experiencia igualmente legible, operable y serena.
- **Equipo interno de producto, diseño y stakeholders de GEPI Software:** Quienes compararán directamente esta Opción B contra la Opción A en igualdad de contenido para evaluar diseño, impacto visual, animaciones y usabilidad antes de decidir la dirección final de la landing page.

---

## 3. Historias de Usuario

- **HU-1 (Lectura enfocada y clara en móvil y tablet):** Como visitante B2B en celular o tablet (`< 1024px`), quiero ver el mensaje central de dolor con su botón de llamado a la atención seguido de los dolores operativos en una lista vertical limpia (sin órbita superpuesta), y avanzar hacia los pilares de servicio apilados en una sola columna con el visual siempre encima de cada servicio, para consumir toda la propuesta de valor sin sobrecarga ni gestos horizontales.
- **HU-2 (Impacto visual editorial y control de movimiento en escritorio — Sección 3):** Como visitante B2B en escritorio o tablet horizontal (`>= 1024px`), quiero percibir una órbita elíptica lenta con sensación de profundidad limpia alrededor del mensaje central sin que ninguna tarjeta tape el texto ni invada la siguiente sección, y contar con un botón accesible para pausar o reanudar la animación en cualquier momento.
- **HU-3 (Recorrido editorial sincronizado en escritorio — Sección 4):** Como visitante B2B en escritorio (`>= 1024px`), quiero explorar los pilares de servicio en un bloque dividido donde el visual de la izquierda se fije al entrar en los pilares y transicione suavemente al avanzar, retroceder o tabular por `01/03`, `02/03` y `03/03`, distinguiendo claramente el servicio activo sin perder legibilidad en los inactivos.
- **HU-4 (Experiencia respetuosa con movimiento reducido):** Como visitante con sensibilidad al movimiento, quiero que en escritorio la órbita permanezca completamente estática desde el inicio (con los 3 dolores principales nítidos al frente y los visuales secundarios atrás sin texto) y que los cambios visuales del split sticky ocurran mediante un fundido mínimo de opacidad sin movimiento espacial, reaccionando en vivo si cambio la preferencia durante la sesión.
- **HU-5 (Accesibilidad integral por teclado, lectores de pantalla y alto contraste):** Como visitante que utiliza teclado, lector de pantalla, zoom al `200%` o modo de alto contraste (Forced Colors), quiero acceder a la lista completa de dolores operativos (`H3` y descripción breve) incluso en escritorio, navegar por botones con foco de alto contraste, sincronizar el visual de la Sección 4 al avanzar con `Tab`, y conservar contraste WCAG AA en cada etiqueta, servicio y control.
- **HU-6 (Comparación justa y aislamiento modular para el equipo):** Como stakeholder o integrante del equipo de GEPI Software, quiero evaluar la Opción B leyendo exactamente los mismos datos B2B genéricos de solo lectura que la Opción A, con las Secciones 3 y 4 estrictamente aisladas entre sí y respecto a la Opción A, para comparar ambas opciones objetivamente y trabajar en paralelo sin conflictos.

---

## 4. Requisitos Funcionales

### RF-1: Aislamiento modular, límite de dependencias y continuidad narrativa
La Sección 3 (Problema/Dolor) y la Sección 4 (Servicios) deben funcionar como módulos independientes y autocontenidos dentro de la variante Opción B, sin acoplamiento entre sí ni con la Opción A.

- **Criterios de aceptación (EARS):**
  - El sistema debe estructurar la Sección 3 y la Sección 4 como módulos independientes dentro de la Opción B sin compartir estado interno, eventos ni reglas de estilo acopladas entre sí ni con la Opción A.
  - El sistema debe limitar las dependencias compartidas exclusivamente a la lectura de los datos B2B genéricos (en modo solo lectura) y a los tokens globales de diseño del proyecto (colores, tipografías, espaciados, radios, sombras, fondos de respaldo y contraste tonal).
  - CUANDO el usuario finaliza el recorrido de la Sección 3 y continúa desplazándose hacia la Sección 4, el sistema debe ofrecer una transición visual limpia mediante espaciado editorial y contraste tonal definido por tokens globales, garantizando que ninguna tarjeta de la órbita invada el borde superior ni el encabezado de la Sección 4.

### RF-2: Sección 3 — Bloque central con mensaje de dolor y botón de llamado a la atención
El núcleo de la Sección 3 presenta un bloque centrado con encabezado de nivel 2 (`H2`), mensaje breve sobre el problema operativo y un botón de llamado a la atención simulado.

- **Criterios de aceptación (EARS):**
  - El sistema debe mostrar en el centro de la Sección 3 un encabezado de nivel 2 (`H2`), un subtítulo o texto breve de contexto B2B y un botón de llamado a la atención claramente visible con contraste mínimo WCAG AA sobre su superficie de fondo.
  - El sistema debe operar el botón de llamado a la atención como un control simulado de demostración que responda con estados visuales diferenciados de reposo, `hover` (solo en dispositivos con puntero fino), foco visible de teclado (`focus-visible`) y pulsación breve (`active`), sin disparar formularios, mensajes emergentes ni navegación externa, y admitiendo ajuste multilínea seguro en anchos reducidos.
  - El sistema debe reservar un área de resguardo visual alrededor del bloque central para garantizar la legibilidad constante del encabezado, subtítulo y botón en todos los anchos de pantalla, incluso bajo ampliación de texto al `200%`.

### RF-3: Sección 3 — Órbita elíptica decorativa con profundidad GPU-friendly y control de pausa en escritorio (`>= 1024px`)
En escritorio, el bloque central se rodea de una órbita elíptica cerrada de tarjetas visuales decorativas cuya sensación de profundidad opera exclusivamente con escala y opacidad (`transform` y `opacity`), acompañada de un control explícito y accesible de pausa/reanudación.

- **Criterios de aceptación (EARS):**
  - DONDE el ancho de pantalla sea mayor o igual a `1024px` (escritorio y tablets horizontales) y la preferencia de movimiento reducido esté inactiva, el sistema debe disponer un máximo acotado de **6 elementos visuales** equiespaciados por ángulo (por defecto, los 3 dolores operativos principales más 3 síntomas derivados) en una **órbita elíptica cerrada en sentido horario** alrededor del bloque central, con un ciclo completo lento y editorial de entre `28s` y `36s`.
  - MIENTRAS la órbita se encuentra activa en escritorio, el sistema debe acotar estrictamente toda la trayectoria elíptica dentro de los límites de la Sección 3 para que ninguna tarjeta cubra ni invada el bloque central, no invada el borde superior de la Sección 4 y no sufra recortes abruptos en los bordes laterales o verticales en monitores ultrawide (`21:9` / `32:9`) ni en ventanas de poca altura.
  - MIENTRAS las tarjetas recorren la órbita, el sistema debe construir la animación y la sensación de profundidad operando **exclusivamente sobre propiedades aceleradas por GPU (`transform` y `opacity`)**, prohibiendo cualquier transición o animación de desenfoque (`filter: blur()`).
  - MIENTRAS cada tarjeta transita por la **mitad frontal** de la órbita, el sistema debe presentarla a escala completa y máxima nitidez con su etiqueta breve legible sobre una superficie sólida de alto contraste (cumpliendo mínimo WCAG AA sin depender de degradados sobre imágenes); MIENTRAS transita por la **mitad trasera**, el sistema debe reducir su escala y opacidad y ocultar por completo su etiqueta (`opacity` en cero) para evitar texto de bajo contraste o ilegible.
  - El sistema debe tratar las tarjetas orbitales como elementos estrictamente decorativos y no interactivos: ocultos para tecnologías asistivas (`aria-hidden`), sin resaltado individual al pasar el puntero (`hover`), sin ilusión de clic y sin paradas en el orden de tabulación.
  - DONDE el ancho de pantalla sea mayor o igual a `1024px` y la preferencia de movimiento reducido esté inactiva, el sistema debe proveer un botón explícito, visible y accesible de **"Pausar animación" / "Reanudar animación"** (con estado reflejado claramente para teclado, ratón, toque y lectores de pantalla) que permita detener o reanudar la órbita desde su posición actual sin saltos bruscos.
  - CUANDO la Sección 3 salga completamente del viewport o la pestaña del navegador pase a segundo plano, el sistema debe pausar automáticamente la animación de la órbita; CUANDO vuelva a estar visible, el sistema debe reanudarla suavemente desde su posición actual únicamente si el usuario no la pausó manualmente y la preferencia de movimiento reducido continúa inactiva.

### RF-4: Sección 3 — Paridad informativa accesible en escritorio y lista vertical limpia en móvil y tablet (`< 1024px`)
Los dolores operativos completos (título y descripción breve) permanecen accesibles en todos los viewports, adaptando su presentación visual según el tamaño de pantalla.

- **Criterios de aceptación (EARS):**
  - DONDE el ancho de pantalla sea menor a `1024px` (móvil `< 768px` y tablet `768px–1023px`), el sistema debe omitir por completo la órbita animada, el botón de pausa/reanudación y cualquier elemento visual superpuesto alrededor del bloque central.
  - DONDE el ancho de pantalla sea menor a `1024px`, el sistema debe presentar debajo del bloque central (encabezado `H2`, subtítulo y botón simulado) una lista vertical limpia y compacta que muestre de forma visible todos los dolores operativos disponibles en la fuente de datos (cada uno con título en encabezado nivel 3 / `H3` y descripción breve), sin desplazamiento horizontal.
  - DONDE el ancho de pantalla sea mayor o igual a `1024px` (escritorio), el sistema debe exponer todos los dolores operativos disponibles (con su título `H3` y descripción breve) en una estructura semántica accesible para lectores de pantalla, garantizando paridad informativa completa frente a móvil/tablet y frente a la Opción A mientras la órbita visual permanece decorativa (`aria-hidden`).

### RF-5: Sección 4 — Encabezado a todo ancho y bloque dividido (split sticky) en escritorio (`>= 1024px`)
La Sección 4 presenta su encabezado a todo ancho seguido en escritorio de un bloque dividido con visual fijo a la izquierda y recorrido sincronizado de los pilares de servicio a la derecha.

- **Criterios de aceptación (EARS):**
  - El sistema debe ubicar el encabezado de la Sección 4 (`H2`) a todo ancho por encima del contenedor dividido, seguido de los pilares de servicio (3 por defecto, extensibles sin rediseñar la mecánica), cada uno compuesto por numeración de progreso (por ejemplo, `01/03`, `02/03`, `03/03`), título en encabezado nivel 3 (`H3`), descripción ampliada, de 3 a 4 puntos clave de valor, un visual asociado y un botón de llamado a la atención (CTA) simulado.
  - DONDE el ancho de pantalla sea mayor o igual a `1024px` (escritorio), el sistema debe disponer un bloque dividido con el visual asociado en la columna izquierda y los pilares de servicio desplazándose verticalmente en la columna derecha; el visual izquierdo debe fijarse (sticky) recién al ingresar al contenedor de pilares y liberarse (desanclarse) de forma natural al completar el último pilar.
  - MIENTRAS el usuario se desplaza verticalmente en escritorio, el sistema debe considerar activo el pilar cuyo centro vertical se encuentre más próximo al centro del viewport utilizando una banda de histéresis del `40%` al `60%` del alto visible para evitar alternancias o parpadeos en los límites:
    - Antes de alcanzar el primer pilar (`01`), el sistema debe mantener activo el primer pilar.
    - Al superar el último pilar (o al reingresar a la Sección 4 desde abajo), el sistema debe mantener activo el último pilar hasta que otro pilar pase a ser el más cercano al centro del viewport.
    - SI dos pilares quedan en empate exacto de distancia respecto al centro del viewport, ENTONCES el sistema debe mantener activo el pilar superior.
  - CUANDO el usuario navegue por teclado (`Tab`) hacia el botón CTA de un pilar de servicio en escritorio, el sistema debe activar ese pilar de inmediato y sincronizar el visual izquierdo aunque el desplazamiento mínimo del navegador no haya centrado el bloque en la banda `40%–60%`.
  - CUANDO cambie el pilar de servicio activo en escritorio y la preferencia de movimiento reducido esté inactiva, el sistema debe actualizar el visual fijo de la columna izquierda mediante una transición suave de entre `300ms` y `500ms` operando exclusivamente sobre `transform` y `opacity`.
  - MIENTRAS un pilar de servicio sea el activo en escritorio, el sistema debe distinguirlo mediante un indicador estructural claro (borde lateral o insignia de estado que sobreviva a Forced Colors) y énfasis tipográfico, asegurando al mismo tiempo que todos los pilares inactivos conserven contraste mínimo WCAG AA para lectura cómoda en todo momento.
  - El sistema debe operar el CTA simulado de cada pilar como un control interactivo accesible por puntero, tacto y teclado que responda exclusivamente con estados visuales claros (`hover` en puntero fino, `focus-visible` de alto contraste y pulsación `active`), sin disparar mensajes, formularios ni navegación externa, evitando estados hover pegajosos en pantallas táctiles y soportando ajuste multilínea seguro.

### RF-6: Sección 4 — Presentación apilada en una columna en móvil y tablet (`< 1024px`)
En móvil y tablet, la Sección 4 adopta un apilamiento vertical limpio con orden visual uniforme y dimensiones acotadas para pantallas pequeñas.

- **Criterios de aceptación (EARS):**
  - DONDE el ancho de pantalla sea menor a `1024px` (móvil `< 768px` y tablet `768px–1023px`), el sistema debe apilar todos los pilares de servicio en una única columna vertical, desactivar todo comportamiento sticky y preservar el scroll vertical nativo sin retenciones ni carruseles horizontales.
  - DONDE el ancho de pantalla sea menor a `1024px`, el sistema debe ubicar el visual correspondiente **siempre encima** del bloque de texto de su pilar de servicio, con relación de aspecto consistente y altura máxima acotada para que el visual no ocupe toda la altura visible en dispositivos de `320px`.

### RF-7: Fuente de datos B2B de solo lectura, paridad con Opción A y extensibilidad
Ambas secciones consumen el mismo contenido B2B genérico de solo lectura que la Opción A, desacoplado de la presentación y extensible.

- **Criterios de aceptación (EARS):**
  - El sistema debe leer el mismo contenido B2B genérico realista en español que la Opción A (mensaje central, dolores operativos, síntomas visuales derivados y pilares de servicio con descripción ampliada, 3 a 4 puntos clave y CTA simulado) en modo solo lectura, sin textos de relleno ininteligibles y sin acoplamiento de estado con la Opción A.
  - El sistema debe mantener todo el contenido desacoplado de la capa de presentación y preparado para admitir dolores o pilares de servicio adicionales sin alterar la mecánica visual ni la estructura de interacción: la lista visible (móvil/tablet) y semántica accesible (escritorio) debe exponer todos los dolores disponibles, mientras la órbita distribuye dinámicamente un máximo acotado de 6 elementos visuales equiespaciados por ángulo.

### RF-8: Estrategia de carga de medios, prevención de condiciones de carrera y respaldo visual
Todos los recursos visuales reservan dimensiones explícitas, cargan según prioridad contextual, previenen sobrescrituras por carga tardía y proveen respaldo inmediato con tokens globales.

- **Criterios de aceptación (EARS):**
  - El sistema debe reservar dimensiones explícitas y mantener un encuadre consistente en todos los recursos visuales (las tarjetas orbitales y los visuales de cada pilar de servicio) antes y después de su descarga para evitar desplazamientos de layout.
  - DONDE ambas secciones operen integradas debajo del primer pantallazo de la landing completa, el sistema debe cargar sus recursos visuales de forma diferida; DONDE operen en esta entrega de validación aislada, el sistema debe cargar con prioridad normal los visuales visibles en el primer pantallazo y de forma diferida los visuales inferiores.
  - SI un recurso visual tarda en cargar o falla en cualquiera de las dos secciones, ENTONCES el sistema debe mostrar un respaldo visual basado en tokens globales que preserve las dimensiones reservadas y garantice contraste legible sobre cualquier etiqueta o elemento superpuesto; en la órbita, cada tarjeta debe manejar carga tardía o fallo parcial de forma completamente aislada sin alterar las demás tarjetas ni provocar saltos visuales.
  - SI el usuario activa un pilar de servicio en el bloque dividido de escritorio cuyo visual aún está descargando, ENTONCES el sistema debe mostrar inmediatamente el respaldo visual (placeholder) de dimensiones fijas del nuevo servicio —nunca manteniendo congelado el visual del servicio anterior— y reemplazarlo con una transición suave al completarse la carga.
  - SI una imagen perteneciente a un pilar de servicio anterior termina de descargarse después de que el usuario ya cambió hacia otro pilar activo, ENTONCES el sistema debe descartar ese resultado obsoleto y nunca sobrescribir el visual del pilar actualmente activo.

### RF-9: Preferencia de movimiento reducido (`prefers-reduced-motion`) y precedencia con viewport
El sistema respeta automáticamente `prefers-reduced-motion`, mantiene la precedencia del viewport en pantallas pequeñas y reacciona dinámicamente durante la sesión sin perder estado ni foco.

- **Criterios de aceptación (EARS):**
  - DONDE coincidan un viewport móvil o tablet (`< 1024px`) y la preferencia de movimiento reducido activa, la regla de viewport tiene precedencia: el sistema no debe mostrar la órbita ni el control de pausa en la Sección 3 y debe mantener las presentaciones verticales limpias en ambas secciones.
  - MIENTRAS la preferencia de movimiento reducido esté activa en escritorio (`>= 1024px`), el sistema debe renderizar la órbita de la Sección 3 completamente estática desde el inicio y sin rotar: los 3 dolores principales deben permanecer fijados en el plano frontal (a escala completa y con etiquetas visibles sobre superficie de alto contraste WCAG AA) y los 3 visuales secundarios en el plano trasero a escala y opacidad reducidas sin etiquetas de texto; además, debe omitir el botón de "Pausar / Reanudar animación" al no existir movimiento activo.
  - MIENTRAS la preferencia de movimiento reducido esté activa en escritorio (`>= 1024px`), CUANDO cambie el pilar de servicio activo en la Sección 4 (por scroll o por navegación con `Tab`), el sistema debe actualizar el visual fijo mediante un fundido sobrio únicamente de opacidad (`≤ 150ms`) sin traslaciones ni escalados espaciales, y suprimir cualquier desplazamiento suave programático o escalado en interacciones de botones.
  - CUANDO el usuario active o desactive `prefers-reduced-motion` en su sistema operativo durante una sesión activa (incluso con el foco de teclado dentro de la Sección 3 o la Sección 4), el sistema debe aplicar o retirar dinámicamente estas reglas sin recargar la página ni extraviar la posición de lectura; si el foco estaba sobre el botón de pausa al activarse el movimiento reducido y ocultarse dicho control, el foco debe reubicarse de forma predecible en el botón central de la Sección 3.

---

## 5. Requisitos No Funcionales

### Rendimiento y Core Web Vitals
- **Estabilidad visual (CLS):** El desplazamiento acumulativo de diseño debe mantenerse estrictamente en `CLS < 0.1`, garantizado mediante dimensiones explícitas reservadas en todas las tarjetas orbitales y visuales de servicio y mediante el aislamiento de carga tardía en cada tarjeta.
- **Respuesta a interacciones (INP):** El botón de pausa/reanudación de la órbita, los CTAs simulados, la sincronización por `Tab` y el seguimiento del scroll en el bloque dividido deben responder de forma inmediata y fluida sin bloqueos perceptibles.
- **Carga inicial (LCP) y consumo de datos:** En la entrega de validación aislada, los elementos visibles en el primer pantallazo cargan con prioridad normal para no penalizar la pintura principal, mientras los recursos inferiores se cargan de forma diferida para cuidar el consumo en redes móviles.
- **Animaciones exclusivamente aceleradas por GPU:** Toda animación o transición (órbita elíptica, profundidad por escala y opacidad, cambio del visual sticky y microinteracciones de botones) debe operar **exclusivamente** sobre `transform` y `opacity`, sin animar desenfoque (`filter: blur()`), dimensiones de layout ni propiedades que provoquen repintados costosos, y pausando la órbita automáticamente fuera del viewport o en pestañas inactivas.

### Responsive (`320px` a ultrawide)
- **Rango completo sin desbordamiento:** Ambas secciones deben funcionar sin desbordamiento horizontal desde `320px` de ancho hasta monitores ultrawide (`21:9` / `32:9`), siguiendo progresión mobile-first (`< 768px` móvil, `768px–1023px` tablet, `>= 1024px` escritorio).
- **Contención editorial y escalado proporcional en ultrawide y baja altura:** En monitores ultrawide (`21:9` / `32:9`), tanto la escena orbital con su bloque central (Sección 3) como el bloque dividido (Sección 4) se acotan a un ancho máximo editorial centrado cuyas proporciones evitan recortes abruptos de la trayectoria orbital; en ventanas de poca altura vertical, la órbita y el visual fijo de la Sección 4 escalan proporcionalmente sin recortarse ni invadir el bloque central.
- **Zoom de página vs. zoom solo de texto al `200%`:** El diseño debe tolerar tanto zoom de página al `200%` (adaptándose limpiamente si cruza los umbrales de `1024px` o `768px`) como zoom solo de texto al `200%` (manteniendo la estructura activa con crecimiento seguro de tarjetas, etiquetas, botones y columnas sin recortes ni solapamientos).
- **Barras dinámicas en navegadores móviles:** El dimensionamiento vertical y las zonas cercanas al borde inferior deben absorber la aparición y ocultamiento de las barras del navegador móvil sin saltos bruscos ni obstrucción de botones CTA.

### Accesibilidad (teclado, lectores de pantalla y percepción visual)
- **Jerarquía semántica de encabezados:** Dado que el encabezado principal (`H1`) pertenece a la portada (Sección 1), el bloque central de la Sección 3 y el encabezado a todo ancho de la Sección 4 deben usar nivel 2 (`H2`), mientras cada dolor operativo (visible en `< 1024px` y expuesto semánticamente en `>= 1024px`) y cada pilar de servicio deben usar nivel 3 (`H3`).
- **Control explícito de animación continua:** En escritorio y tablets horizontales (`>= 1024px`) con animación activa, el botón "Pausar / Reanudar animación" provee control directo por teclado, ratón y toque sobre la órbita continua, complementado por pausa automática fuera del viewport, en segundo plano y con `prefers-reduced-motion`.
- **Operabilidad por teclado y sincronización:** El botón central de la Sección 3, el control de pausa/reanudación (cuando aplique) y el CTA simulado de cada pilar en la Sección 4 deben ser plenamente operables por teclado (`Tab`, `Enter` y `Espacio`) con anillo `focus-visible` de alto contraste y orden lógico; al tabular por los CTAs de la Sección 4 en escritorio, el pilar enfocado se activa inmediatamente sincronizando el visual izquierdo.
- **Lectores de pantalla:** La órbita visual de escritorio se declara decorativa (`aria-hidden`) mientras los dolores operativos completos se exponen en estructura semántica accesible; los cambios automáticos del visual fijo al desplazarse en la Sección 4 son silenciosos para tecnologías asistivas; y el botón de pausa/reanudación anuncia con claridad su acción y estado actual.
- **Contraste WCAG AA y Forced Colors:** Todos los textos visibles —incluidas las etiquetas de tarjetas frontales sobre superficie sólida de alto contraste, los pilares de servicio activos e inactivos, numeraciones y botones— deben cumplir como mínimo contraste WCAG AA. En modo de alto contraste del sistema (Forced Colors) o con imágenes deshabilitadas deben sobrevivir las superficies de etiquetas frontales, bordes, el indicador estructural del servicio activo, botones y anillos de foco, sin degradados dependientes de imagen ni texto desenfocado.
- **Objetivos táctiles:** Todos los controles accionables (botón central, botón de pausa/reanudación y CTAs de servicio) deben ofrecer áreas táctiles amplias y cómodas.

### Movimiento reducido
- **Ritmo verificable por defecto:** Órbita elíptica cerrada en sentido horario con ciclo completo lento de `28s` a `36s`; microinteracciones de botones entre `200ms` y `350ms` con desaceleración suave; transición del visual fijo en Sección 4 entre `300ms` y `500ms`, todo exclusivamente en `transform` y `opacity`.
- **Adaptación automática y en vivo:** El comportamiento de `prefers-reduced-motion` (RF-9) opera automáticamente desde el primer renderizado y reacciona dinámicamente durante la sesión ante cambios del sistema operativo.

### Aislamiento y límites de dependencia
- **Independencia estricta de módulos:** La Sección 3 y la Sección 4 son módulos independientes dentro de la Opción B sin estado acoplado entre sí ni con la Opción A, compartiendo exclusivamente la lectura de datos B2B genéricos (solo lectura) y los tokens globales de diseño.

---

## 6. Casos Límite

1. **Pantallas estrechas (`320px`) — botones CTA, encabezado numerado y altura visual:** SI el usuario visualiza ambas secciones en un ancho de `320px`, ENTONCES los botones CTA simulados y la combinación de numeración (`01/03`) con el título `H3` deben ajustarse en múltiples líneas de forma limpia sin desbordamiento horizontal, y el visual ubicado encima de cada servicio en la Sección 4 debe respetar su altura máxima acotada sin ocupar toda la pantalla visible.
2. **Zoom de página al `200%` vs. zoom solo de texto al `200%`:** SI el usuario aplica zoom de página al `200%` en escritorio cruzando por debajo de `1024px`, ENTONCES el sistema debe transicionar limpiamente a la presentación móvil/tablet sin órbita ni sticky; SI aplica zoom solo de texto al `200%` manteniendo el layout de escritorio `>= 1024px`, ENTONCES el bloque central, las superficies de etiquetas orbitales frontales y la columna de servicios deben crecer de forma segura sin recortes de texto ni invasión de la zona de resguardo.
3. **Barras dinámicas en navegadores móviles:** SI la barra de direcciones o de navegación inferior de un navegador móvil aparece o se oculta durante el desplazamiento, ENTONCES el sistema debe mantener estables las alturas de ambas secciones, evitar saltos visuales abruptos y preservar accesible el área táctil de los botones CTA cercanos al borde inferior.
4. **Viewports ultrawide (`21:9` / `32:9`) y ventanas de poca altura vertical:** SI el usuario accede desde un monitor ultrawide (`21:9` / `32:9`), ENTONCES la órbita elíptica y el split sticky permanecen centrados dentro del ancho máximo editorial sin recortar abruptamente los extremos laterales de la órbita ni invadir la Sección 4; SI accede desde una ventana ancha y de poca altura vertical, ENTONCES la órbita y el visual fijo ajustan proporcionalmente su escala para evitar recortes y proteger la legibilidad del bloque central.
5. **Textos largos y palabras técnicas sin espacios:** SI un título, punto clave, etiqueta breve de tarjeta orbital o texto de botón CTA contiene frases extensas o palabras largas sin espacios, ENTONCES el sistema debe aplicar cortes de línea seguros y crecimiento controlado sin desbordamiento horizontal ni colisiones con otros elementos.
6. **Cambio de `prefers-reduced-motion` durante la sesión (con o sin foco activo):** SI el usuario activa o desactiva `prefers-reduced-motion` mientras navega por las secciones o mantiene foco de teclado en la Sección 3 (incluido el botón de pausa) o la Sección 4, ENTONCES el sistema debe congelar inmediatamente la órbita con los 3 dolores principales al frente (o reanudarla), mostrar u ocultar el botón de pausa según corresponda reubicando el foco en el botón central si aquel desaparece, y conmutar el fundido del split sticky (`≤ 150ms` frente a `300ms–500ms`) sin recargar la página.
7. **Carga lenta, fallo parcial en la órbita y condiciones de carrera en el split sticky:**
   - SI una o varias imágenes de la órbita tardan en cargar o fallan mientras otras ya cargaron, ENTONCES cada tarjeta debe preservar sus dimensiones reservadas y mostrar de forma aislada su respaldo con tokens globales sin provocar saltos de layout ni destellos sobre las demás tarjetas.
   - SI el usuario avanza rápidamente por los pilares de la Sección 4 (`01 -> 02 -> 03`) en una red lenta, ENTONCES el sistema debe mostrar de inmediato el respaldo visual del pilar activo si aún no cargó, y descartar cualquier imagen de un pilar anterior que termine de descargarse tardíamente para nunca sobrescribir el visual del servicio actualmente activo.
8. **Modo de alto contraste (Forced Colors) e imágenes deshabilitadas:** SI el usuario navega con Forced Colors o imágenes bloqueadas, ENTONCES el sistema debe mantener legibles las etiquetas de las tarjetas frontales sobre su superficie sólida de contraste (con etiquetas traseras ocultas y sin desenfoque), conservar visible el indicador estructural del pilar de servicio activo (borde lateral o insignia de estado) frente a los inactivos, y preservar bordes de botones y anillos de foco.
9. **Scroll muy rápido, saltos directos, empates y reingreso desde abajo en la Sección 4:** SI el usuario scrollea velozmente, salta mediante ancla o reingresa a la Sección 4 desde abajo, ENTONCES el sistema debe activar inmediatamente el pilar correspondiente según la banda `40%–60%` (manteniendo el `01` antes del primer pilar, el último al superarlo o reingresar desde abajo, y el pilar superior ante empate exacto) sin acumular colas de transiciones atrasadas ni parpadeos.
10. **Navegación secuencial con `Tab` en la Sección 4 (escritorio):** SI un usuario en escritorio avanza con `Tab` entre los botones CTA de `01/03`, `02/03` y `03/03`, ENTONCES cada pilar enfocado debe pasar a ser el activo de inmediato y sincronizar el visual izquierdo aunque el desplazamiento mínimo del navegador lo mantenga cerca del borde inferior del viewport.
11. **Pilares de servicio con longitudes desbalanceadas y dolores adicionales:** SI un pilar de servicio contiene mucho más texto que los otros, ENTONCES la activación por proximidad al centro con banda `40%–60%` debe mantenerse estable y desanclar correctamente tras el último pilar; SI se agregan más dolores en los datos B2B, ENTONCES la lista visible/semántica los expone todos mientras la órbita conserva su máximo acotado de 6 elementos equiespaciados por ángulo.
12. **Tablets horizontales (`>= 1024px`) y dispositivos táctiles o híbridos:** SI un usuario accede desde una tablet horizontal o pantalla táctil de `>= 1024px`, ENTONCES el botón "Pausar / Reanudar animación" debe permitir pausar y reanudar la órbita por toque cómodamente, y los botones CTA simulados no deben quedar atascados en estado `hover` tras un toque.
13. **Sección 3 fuera del viewport, pestaña inactiva y redimensionamiento de ventana:** SI la Sección 3 sale del viewport o la pestaña del navegador pasa a segundo plano, ENTONCES la órbita se pausa automáticamente y reanuda al volver solo si no fue pausada manualmente; SI el usuario redimensiona o rota la pantalla cruzando `768px` o `1024px`, ENTONCES ambas secciones alternan limpiamente entre sus modos móvil/tablet y escritorio sin bloquear el scroll ni desalinear el servicio activo.

---

## 7. Fuera de Alcance

Quedan explícitamente fuera de esta entrega de la **Opción B**:
- Copy comercial definitivo de marketing y producción o curaduría de fotografías/ilustraciones finales de marca.
- El resto de las secciones de la landing page (secciones 1, 2 y 5 a 9), encabezado de navegación global y pie de página.
- Formularios funcionales de contacto, mensajes emergentes o envío real de leads al pulsar el botón central de la Sección 3 o los CTAs simulados de la Sección 4, integraciones con CRM/backend y páginas dedicadas por servicio.
- Modales, paneles laterales (drawers), interactividad individual en tarjetas de la órbita o vistas expandibles adicionales sobre los bloques de servicio.
- Efectos de desenfoque animados o en transición (`filter: blur()`).
- Analítica, seguimiento de eventos, pruebas A/B, soporte multi-idioma y selector manual de modo claro/oscuro.
- Variantes visuales distintas a la Opción B (como la Opción A o una futura Opción C).

---

## 8. Criterios de Finalización

Esta entrega implementada de la Opción B se considerará completa únicamente cuando se verifiquen todos los puntos siguientes:
1. **Aislamiento modular y límites de dependencia:** La Sección 3 y la Sección 4 operan como módulos independientes dentro de la Opción B sin estado ni estilos acoplados entre sí ni con la Opción A, compartiendo exclusivamente los datos B2B genéricos en modo solo lectura y los tokens globales de diseño.
2. **Sección 3 — Órbita GPU-friendly, pausa y paridad por viewport:** En escritorio (`>= 1024px`) se verifican el bloque central (`H2`, subtítulo y botón simulado), la órbita elíptica cerrada horaria de `28s–36s` acotada dentro de la Sección 3 con máximo 6 tarjetas operando exclusivamente sobre `transform` y `opacity` (sin `filter: blur()`), etiquetas frontales sobre superficie de alto contraste y etiquetas traseras ocultas (`opacity` en cero), tarjetas estrictamente decorativas (`aria-hidden`), botón accesible "Pausar / Reanudar animación", pausa automática fuera de viewport/pestaña inactiva y estructura semántica accesible de los dolores (`H3` + descripción); en móvil y tablet (`< 1024px`) se verifica la ausencia de órbita y la lista vertical limpia visible de todos los dolores.
3. **Sección 4 — Encabezado a todo ancho, split sticky y apilamiento uniforme:** En escritorio (`>= 1024px`) se verifican el encabezado `H2` a todo ancho sobre el bloque dividido, la fijación del visual izquierdo al ingresar al contenedor de pilares y su desanclaje al terminar el último, la activación por centro más próximo con banda `40%–60%` (incluidos bordes, empate superior y sincronización inmediata por `Tab`), la transición de `300ms–500ms` en `transform`/`opacity`, el indicador estructural del pilar activo manteniendo WCAG AA en pilares inactivos y los CTAs simulados; en móvil y tablet (`< 1024px`) se verifica el apilamiento en 1 columna con el visual siempre encima de cada bloque de texto y altura máxima acotada.
4. **Paridad de datos y extensibilidad (RF-7):** Ambas secciones consumen los mismos datos B2B genéricos de solo lectura que la Opción A; se verifica que añadir dolores adicionales los refleja en la lista visible/semántica manteniendo un máximo de 6 elementos equiespaciados en la órbita, y que añadir un cuarto servicio funciona sin alterar la mecánica del split sticky.
5. **Calidad técnica verificable:** La entrega supera la validación de tipado estricto y compilación limpia sin errores, cumpliendo con los estándares de calidad definidos en la Constitución del proyecto.
6. **Revisión responsive completa (`320px` a ultrawide):** Se comprueba la ausencia de desbordamiento horizontal, ajuste multilínea seguro en CTAs y encabezados numerados desde `320px`, tolerancia a barras dinámicas móviles, escalado sin recortes en ultrawide (`21:9` / `32:9`) y ventanas de baja altura, y comportamiento correcto tanto en zoom de página como en zoom solo de texto al `200%`.
7. **Rendimiento y resiliencia de medios:** Se comprueba `CLS < 0.1`, respuesta fluida a interacciones (`INP`), carga priorizada en el primer pantallazo de validación y diferida debajo, aislamiento ante carga tardía o fallo parcial en la órbita, reemplazo inmediato por placeholder y descarte de imágenes obsoletas por condición de carrera en la Sección 4.
8. **Accesibilidad integral y alto contraste:** Se verifican la jerarquía `H2`/`H3` consistente, operabilidad total por teclado (incluido el control de pausa y la sincronización con `Tab` en Sección 4), ausencia de ruido en lectores de pantalla por la órbita decorativa y cambios de visual sticky, contraste WCAG AA en todos los textos visibles y legibilidad completa en Forced Colors o con imágenes deshabilitadas.
9. **Movimiento reducido (`prefers-reduced-motion`):** Se comprueban la precedencia en `< 1024px`, la órbita completamente estática en escritorio con los 3 dolores principales fijados al frente (etiquetas WCAG AA) y los 3 visuales secundarios atrás sin etiquetas (sin botón de pausa visible), el fundido de opacidad `≤ 150ms` en Sección 4 y la adaptación dinámica en vivo (incluyendo preservación de foco) al cambiar la preferencia del sistema.

---

## 9. Dudas Abiertas

No existen dudas abiertas pendientes para esta especificación. Todas las decisiones funcionales, de mecánica orbital acelerada por GPU, accesibilidad, activación del bloque dividido, movimiento reducido, casos límite y gobernanza han quedado definidas y listas para revisión y aprobación antes de iniciar la fase de Plan.
