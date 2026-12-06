# Especificación — Opción A: Secciones 3 (Problema/Dolor) y 4 (Servicios)

**Proyecto:** Landing Page — GEPI Software  
**Identificador:** `001-opcion-a-problema-servicios`  
**Estado:** Aprobada para planificación  
**Idioma de producto:** Español  
**Documentos rectores:** `docs/Constitucion.md` y `docs/AGENTS.md`

---

## 1. Contexto y Objetivo

### Contexto
La landing page de GEPI Software busca comunicar con claridad y autoridad editorial el valor de sus soluciones B2B. Antes de invertir en el copy comercial definitivo y en la producción de recursos gráficos finales de marca, el equipo necesita validar la propuesta visual, el ritmo narrativo al desplazarse y la experiencia interactiva de la **Opción A** para dos módulos consecutivos de la página: la **Sección 3 (Problema / Dolor)** y la **Sección 4 (Servicios)**.

En cumplimiento estricto de `docs/Constitucion.md` y `docs/AGENTS.md`, ambas secciones se conciben desde una base **mobile-first** y como **módulos independientes y autocontenidos** que pueden integrarse y evolucionar sin estado ni estilos acoplados entre sí, logrando su cohesión visual exclusivamente a través de los tokens globales de diseño del proyecto y su orden secuencial en pantalla.

### Objetivo
Definir dos secciones independientes pero narrativamente conectadas que:
1. Conecten con los dolores operativos de un cliente B2B mediante una narrativa progresiva que parte de un manifiesto de impacto y recorre 3 dolores concretos, priorizando fluidez natural en móvil y escalando hacia una composición editorial interactiva en escritorio.
2. Conduzcan de forma natural desde el cierre del diagnóstico hacia la presentación de los 3 pilares de servicio de GEPI Software, permitiendo consultar un detalle breve de cada servicio en una vista superpuesta sin alterar la estructura de las tarjetas ni perder el contexto de lectura.
3. Permitan validar diseño editorial, parámetros verificables de animación, rendimiento (Core Web Vitals), accesibilidad y comportamiento responsive desde 320px hasta pantallas ultrawide utilizando contenido B2B genérico de prueba.

---

## 2. Usuarios

- **Visitante B2B decisor (cliente potencial):** Directores de operaciones, gerentes de tecnología, fundadores o líderes de negocio que evalúan a GEPI Software desde celular, tablet o escritorio. Buscan comprender rápidamente si GEPI entiende sus cuellos de botella operativos y qué servicios ofrece, con lectura cómoda y sin fricción al desplazarse.
- **Visitante con necesidades de accesibilidad o sensibilidad al movimiento:** Personas que navegan mediante teclado, lectores de pantalla, zoom de texto (hasta 200%), modo de alto contraste del sistema o con la preferencia de movimiento reducido activada, y requieren una experiencia igualmente clara, operable y elegante.
- **Equipo interno de producto, diseño y stakeholders de GEPI Software:** Quienes evaluarán esta entrega de la Opción A para validar la dirección visual, el ritmo editorial y la usabilidad antes de producir el contenido y los recursos visuales definitivos.

---

## 3. Historias de Usuario

- **HU-1 (Lectura fluida en móvil — experiencia base):** Como visitante B2B en celular, quiero recorrer de forma natural y directa el manifiesto, los 3 dolores operativos junto a sus visuales y las 3 tarjetas de servicios apiladas en una columna, sin elementos fijos invasivos ni gestos horizontales incómodos, para consumir toda la información sin fatiga.
- **HU-2 (Narrativa editorial con profundidad en escritorio):** Como visitante B2B en escritorio, quiero encontrar un manifiesto central rodeado de tarjetas visuales con parallax sutil y reversible, y avanzar hacia un bloque dividido donde el visual fijo acompaña el recorrido de cada dolor operativo, para percibir el posicionamiento editorial de GEPI Software con máxima claridad.
- **HU-3 (Exploración de pilares de servicio sin perder contexto):** Como visitante B2B en cualquier dispositivo, quiero identificar claramente que cada tarjeta de servicio es accionable y abrir un detalle breve en un modal o panel lateral superpuesto con cierre sencillo, para conocer qué incluye cada servicio sin que la página salte ni me saque de la sección.
- **HU-4 (Experiencia respetuosa con movimiento reducido):** Como visitante con sensibilidad al movimiento, quiero que la interfaz elimine automáticamente el parallax, los escalados y el desplazamiento suave programático —incluso si cambio la preferencia durante la sesión— manteniendo una estética sobria y legible.
- **HU-5 (Accesibilidad integral):** Como visitante que usa teclado, lector de pantalla, zoom al 200% o alto contraste del sistema, quiero recorrer cada tarjeta como un control único claro, entrar y salir del detalle abierto con foco predecible y sin anuncios intrusivos durante el scroll.
- **HU-6 (Validación ágil y modular):** Como stakeholder o integrante del equipo de GEPI Software, quiero evaluar la Opción A con contenido B2B de prueba desacoplado de la presentación y con las Secciones 3 y 4 estrictamente aisladas entre sí, para reemplazar textos, añadir más dolores o trabajar secciones en paralelo sin conflictos.

---

## 4. Requisitos Funcionales

### RF-1: Aislamiento modular y continuidad narrativa mediante tokens globales
La Sección 3 (Problema/Dolor) y la Sección 4 (Servicios) deben funcionar como módulos independientes y autocontenidos, cuya continuidad visual y narrativa se sustente únicamente en los tokens globales de diseño y su disposición consecutiva.

- **Criterios de aceptación (EARS):**
  - El sistema debe estructurar la Sección 3 y la Sección 4 como módulos independientes sin compartir estado interno ni reglas de estilo acopladas entre sí.
  - El sistema debe consumir exclusivamente los tokens globales de diseño del proyecto para colores, tipografías, espaciados, radios, sombras, fondos de respaldo y contraste tonal entre secciones.
  - CUANDO el usuario finaliza el recorrido de la Sección 3 y continúa desplazándose hacia la Sección 4, el sistema debe ofrecer una transición visual natural mediante espaciado editorial y contraste tonal definido por tokens globales, sin saltos de posición ni dependencia funcional entre ambos módulos.

### RF-2: Sección 3 — Manifiesto central (enfoque mobile-first y escalado a escritorio)
La apertura de la Sección 3 presenta una declaración central (manifiesto) con jerarquía de encabezado nivel 2 (H2). En móvil y tablet prioriza un flujo vertical limpio; en escritorio escala incorporando tarjetas visuales flotantes con parallax acotado.

- **Criterios de aceptación (EARS):**
  - El sistema debe presentar el manifiesto central con encabezado de nivel 2 (H2) y contraste legible sobre su superficie de fondo.
  - DONDE el ancho de pantalla sea menor a 1024px (móvil `< 768px` y tablet `768px–1023px`), el sistema debe renderizar el manifiesto en un flujo vertical limpio sin tarjetas visuales flotantes ni efecto parallax.
  - DONDE el ancho de pantalla sea mayor o igual a 1024px (escritorio) y la preferencia de movimiento reducido esté inactiva, el sistema debe mostrar entre 4 y 6 tarjetas visuales flotantes (imagen/visual con etiqueta mínima opcional) dispuestas alrededor del manifiesto, con un efecto parallax continuo vinculado al progreso del scroll, de desplazamiento máximo acotado y completamente reversible al desplazarse hacia abajo o hacia arriba.
  - MIENTRAS las tarjetas visuales flotantes se desplazan con el scroll en escritorio, el sistema debe garantizar que ninguna tarjeta cubra, invada ni degrade la legibilidad del texto del manifiesto.

### RF-3: Sección 3 — Recorrido de dolores operativos (base apilada y bloque dividido sticky en escritorio)
Tras el manifiesto se presentan 3 dolores operativos (diseñados de forma extensible para admitir bloques adicionales). En móvil y tablet se apilan en flujo natural; en escritorio escalan a un bloque dividido con visual fijo a la izquierda y dolores desplazables a la derecha.

- **Criterios de aceptación (EARS):**
  - El sistema debe presentar 3 bloques de dolor operativo, cada uno compuesto por numeración de progreso (por ejemplo, `01/03`), título en encabezado nivel 3 (H3), descripción breve y un visual asociado, preparados para admitir bloques adicionales sin rediseñar la mecánica.
  - DONDE el ancho de pantalla sea menor a 1024px (móvil `< 768px` y tablet `768px–1023px`), el sistema debe presentar cada dolor operativo apilado en una sola columna junto a su visual asociado (encima o debajo del texto), sin comportamiento fijo (sticky) y preservando el scroll vertical nativo sin retenciones.
  - DONDE el ancho de pantalla sea mayor o igual a 1024px (escritorio), CUANDO el usuario desciende desde el manifiesto hacia los dolores operativos, el sistema debe transicionar de forma continua y reversible hacia el bloque dividido con el visual fijo en la columna izquierda y el primer dolor (`01/03`) activo y encuadrado.
  - MIENTRAS el usuario se desplaza por los bloques de dolor en escritorio, el sistema debe considerar activo el bloque cuyo centro vertical se encuentre más próximo al centro del viewport (dentro de la banda central del 40% al 60% del alto visible), evitando alternancias o parpadeos en los bordes entre dolores.
  - CUANDO cambia el dolor operativo activo en escritorio (al desplazarse hacia abajo o hacia arriba) y el movimiento reducido está inactivo, el sistema debe actualizar el visual fijo de la columna izquierda mediante una transición suave de entre 300ms y 500ms y resaltar visualmente el bloque de texto activo frente a los inactivos.
  - CUANDO el usuario completa el recorrido del último dolor operativo en escritorio y continúa bajando, el sistema debe liberar (desanclar) el visual fijo de forma natural acompañando el flujo normal del scroll hacia el encabezado de la Sección 4.

### RF-4: Sección 4 — Presentación de los 3 pilares de servicio en tarjetas verticales inmersivas
La Sección 4 introduce un encabezado de sección en nivel 2 (H2) seguido de 3 pilares de servicio presentados en tarjetas verticales altas de estilo editorial limpio, con adaptación progresiva desde móvil hasta escritorio.

- **Criterios de aceptación (EARS):**
  - El sistema debe mostrar el encabezado de la Sección 4 con nivel 2 (H2) seguido de 3 tarjetas verticales inmersivas de servicio.
  - Cada tarjeta de servicio en estado de reposo debe mostrar: un visual de fondo con encuadre consistente y tratamiento de contraste para proteger la legibilidad del texto, una etiqueta superior de categoría, un título destacado con nivel 3 (H3) y un botón circular visible que actúe como señal visual y táctil de interactividad.
  - DONDE el ancho de pantalla sea menor a 768px (móvil), el sistema debe apilar las 3 tarjetas en una sola columna vertical con altura proporcionada a la pantalla, sin utilizar carruseles horizontales.
  - DONDE el ancho de pantalla esté entre 768px y 1023px (tablet), el sistema debe disponer las tarjetas en 1 o 2 columnas manteniendo alturas uniformes dentro de cada fila.
  - DONDE el ancho de pantalla sea mayor o igual a 1024px (escritorio), el sistema debe disponer las 3 tarjetas en una única fila horizontal equilibrada con alturas uniformes.

### RF-5: Sección 4 — Control interactivo único y estados visuales explícitos en tarjetas de servicio
Cada tarjeta de servicio opera como una única unidad interactiva accesible y presenta estados visuales claramente diferenciados con ritmo editorial verificable.

- **Criterios de aceptación (EARS):**
  - El sistema debe exponer cada tarjeta de servicio como un único control interactivo accesible mediante puntero, tacto y teclado (Enter o Espacio), tratando el botón circular como un indicador visual sincronizado y decorativo para lectores de pantalla, sin controles interactivos anidados ni paradas duplicadas en el orden de tabulación.
  - DONDE el dispositivo cuente con puntero fino y la preferencia de movimiento reducido esté inactiva, CUANDO el usuario coloca el puntero sobre una tarjeta de servicio, el sistema debe ejecutar una microinteracción de entre 200ms y 350ms con desaceleración suave que aplique una escala sutil a la imagen o tarjeta y un acento visual en el botón circular.
  - DONDE el dispositivo sea táctil sin puntero fino, el sistema debe evitar estados hover persistentes tras el toque, comunicando la interactividad mediante el botón circular visible en reposo y un estado de pulsación breve (`active`).
  - CUANDO el usuario enfoca una tarjeta de servicio mediante teclado, el sistema debe mostrar un estado `focus-visible` con anillo de foco de alto contraste.
  - CUANDO el usuario pulsa una tarjeta de servicio, el sistema debe mostrar una compresión visual breve (`active`); y MIENTRAS el detalle de esa tarjeta permanezca abierto, el sistema debe mantener un estado visual activo diferenciador en la tarjeta correspondiente.

### RF-6: Sección 4 — Detalle breve del servicio en modal o panel lateral superpuesto (drawer)
Al activar una tarjeta de servicio se despliega su detalle ampliado de prueba en una superficie superpuesta (modal o panel lateral), preservando intactas las alturas de las tarjetas y la posición de lectura.

- **Criterios de aceptación (EARS):**
  - CUANDO el usuario activa una tarjeta de servicio (clic, toque, Enter o Espacio), el sistema debe abrir el detalle breve en un modal o panel lateral superpuesto (drawer) —nunca mediante expansión inline sobre la tarjeta— mostrando el título del servicio, una descripción ampliada, de 3 a 4 puntos clave de valor y un botón de llamado a la acción (CTA) simulado sin envío real ni navegación externa.
  - MIENTRAS el modal o panel lateral está abierto, el sistema debe bloquear el scroll del fondo de la página, mantener atrapado el foco de teclado dentro del contenedor superpuesto y proveer scroll interno cuando el contenido exceda el alto disponible de la ventana.
  - CUANDO el usuario activa el botón de cierre explícito (con etiqueta accesible clara), presiona la tecla Escape o hace clic/toca fuera del panel sobre el fondo atenuado, el sistema debe cerrar el detalle de forma fluida, restaurar el scroll del fondo y devolver el foco de teclado exactamente a la tarjeta de servicio que inició la apertura.
  - MIENTRAS un detalle de servicio esté abierto, el sistema debe garantizar que la altura y posición de las 3 tarjetas de la Sección 4 no sufran modificaciones ni saltos de layout.

### RF-7: Contenido B2B genérico de prueba desacoplado y extensible
Ambas secciones se validan con textos B2B realistas en español, separados de la interfaz para facilitar iteraciones de marketing y crecimiento futuro.

- **Criterios de aceptación (EARS):**
  - El sistema debe poblar el manifiesto, los 3 dolores operativos, los 3 pilares de servicio y los detalles del modal/panel con copy B2B genérico coherente en español, sin textos de relleno ininteligibles.
  - El sistema debe mantener todos los textos, etiquetas, numeraciones, puntos clave, CTAs simulados y referencias visuales desacoplados de la capa de presentación, permitiendo modificar el contenido o agregar más dolores operativos sin alterar el diseño ni la mecánica de interacción.

### RF-8: Estrategia de carga de medios y respaldo visual
Los recursos visuales de prueba deben cargarse de forma responsable según el contexto de ejecución, reservando espacio explícito y manteniendo sincronización inmediata con el contenido activo.

- **Criterios de aceptación (EARS):**
  - El sistema debe reservar dimensiones explícitas y mantener un encuadre consistente en todos los recursos visuales (manifiesto, dolores y tarjetas de servicio) antes y después de su descarga para evitar desplazamientos de layout.
  - DONDE ambas secciones operen integradas debajo del primer pantallazo de la landing completa, el sistema debe gestionar la carga de sus visuales de forma diferida; DONDE operen en esta entrega de validación aislada, el sistema debe cargar con prioridad normal los visuales visibles en el primer pantallazo y de forma diferida los visuales inferiores.
  - SI un recurso visual tarda en cargar o falla en cualquier sección, ENTONCES el sistema debe mostrar un respaldo visual basado en tokens globales que preserve las dimensiones reservadas y garantice el contraste del texto superpuesto.
  - SI el usuario cambia a un dolor operativo en el bloque dividido de escritorio cuya imagen aún está cargando, ENTONCES el sistema debe mostrar inmediatamente el respaldo visual (placeholder) con dimensiones fijas del nuevo dolor —nunca manteniendo congelada la imagen del dolor anterior— y reemplazarlo con una transición suave al completarse la carga.

### RF-9: Preferencia de movimiento reducido (`prefers-reduced-motion`) y precedencia con viewport
El sistema adapta automáticamente el movimiento respetando la preferencia del usuario y la jerarquía de reglas según el tamaño de pantalla.

- **Criterios de aceptación (EARS):**
  - DONDE coincidan un viewport móvil o tablet (`< 1024px`) y la preferencia de movimiento reducido activa, la regla de viewport tiene precedencia: el sistema no debe mostrar tarjetas visuales flotantes en el manifiesto.
  - MIENTRAS la preferencia de movimiento reducido esté activa en escritorio (`>= 1024px`), el sistema debe mostrar las tarjetas visuales del manifiesto en su composición estática fija, desactivar por completo el parallax, eliminar escalados y traslaciones en hover o apertura del detalle, y suprimir cualquier desplazamiento suave programático (smooth-scroll).
  - MIENTRAS la preferencia de movimiento reducido esté activa, CUANDO cambie el dolor activo o se abra/cierre el detalle de un servicio, el sistema debe aplicar únicamente un cambio instantáneo o un fundido mínimo de opacidad/contraste (≤ 150ms) sin movimiento espacial.
  - CUANDO el usuario modifique la preferencia de movimiento reducido en su sistema operativo durante una sesión activa, el sistema debe aplicar o retirar dinámicamente estas reglas sin requerir recargar la página ni perder el estado actual.

---

## 5. Requisitos No Funcionales

### Rendimiento y Core Web Vitals
- **Estabilidad visual (CLS):** El desplazamiento acumulativo de diseño debe mantenerse estrictamente en `CLS < 0.1`, garantizado mediante dimensiones explícitas reservadas en todos los medios y el uso exclusivo de modal/panel superpuesto para el detalle de servicios.
- **Respuesta a interacciones (INP):** La activación de tarjetas, el cierre del modal/panel, la gestión de foco y el scroll continuo deben responder de forma fluida sin bloqueos perceptibles, manteniendo la latencia de respuesta dentro del rango óptimo de interacción.
- **Carga inicial (LCP) y consumo de datos:** En la entrega de validación aislada, los elementos visibles en el primer pantallazo cargan con prioridad normal para no penalizar la pintura principal, mientras que los medios inferiores cargan de forma diferida para optimizar el consumo en redes móviles.
- **Animaciones responsables:** Las animaciones de parallax, transiciones de visual y microinteracciones deben sostener una cadencia fluida sin degradar el desplazamiento ni generar saltos de cuadro perceptibles.

### Responsive
- **Rango completo (320px a ultrawide):** La experiencia debe funcionar sin desbordamiento horizontal desde 320px de ancho hasta monitores ultrawide, siguiendo progresión mobile-first (`< 768px` móvil, `768px–1023px` tablet, `>= 1024px` escritorio).
- **Ancho máximo editorial:** En viewports ultrawide, el contenido principal (manifiesto con sus tarjetas flotantes, bloque dividido y fila de tarjetas de servicios) debe acotarse a un ancho máximo editorial centrado preservando sus proporciones y relaciones de aspecto, mientras las superficies de fondo se extienden de forma coherente.
- **Barras dinámicas en navegadores móviles:** El dimensionamiento vertical en móvil debe tolerar la aparición y ocultamiento de las barras del navegador sin provocar saltos bruscos de altura en las secciones ni en las tarjetas.
- **Pantallas de baja altura:** En portátiles o ventanas de escritorio de poca altura vertical, el visual fijo del bloque dividido y el modal/panel de servicio deben adaptarse proporcionalmente (y habilitar scroll interno en el panel) para evitar recortes.

### Accesibilidad
- **Jerarquía semántica de encabezados:** Dado que el encabezado principal (H1) pertenece a la portada (Sección 1), el manifiesto (Sección 3) y el título de la Sección 4 deben usar nivel 2 (H2), mientras cada dolor operativo y cada tarjeta de servicio deben usar nivel 3 (H3).
- **Teclado y gestión de foco:** Cada tarjeta de servicio (como control único) y el botón de cierre del modal/panel deben ser plenamente operables por teclado, con indicador `focus-visible` de alto contraste, foco atrapado mientras el detalle está abierto y retorno del foco a la tarjeta origen al cerrar.
- **Lectores de pantalla:** El botón circular dentro de cada tarjeta es decorativo para tecnologías asistivas; el botón de cierre del modal/panel cuenta con etiqueta accesible explícita; y los cambios automáticos del visual fijo al desplazarse en la Sección 3 deben ser silenciosos para lectores de pantalla para evitar interrupciones auditivas.
- **Contraste, zoom y Forced Colors:** Todo texto (incluyendo etiquetas y títulos sobre visuales de fondo) debe cumplir como mínimo contraste WCAG AA, soportar ampliación de texto al 200% sin solapamientos y preservar legibilidad, bordes, indicador de dolor activo, anillo de foco y botón circular en modo de alto contraste del sistema (Forced Colors) o con imágenes deshabilitadas.
- **Objetivos táctiles:** Todos los controles accionables (tarjetas y cierre del detalle) deben ofrecer áreas táctiles amplias y cómodas.

### Movimiento reducido
- **Ritmo verificable por defecto:** Microinteracciones y hover entre 200ms y 350ms con desaceleración suave; transición del visual fijo entre 300ms y 500ms; parallax continuo acotado y reversible.
- **Adaptación automática y dinámica:** El respeto a `prefers-reduced-motion` (RF-9) opera automáticamente sin controles manuales y responde en vivo ante cambios de preferencia durante la sesión.

### Aislamiento y tokens de diseño
- **Independencia de secciones:** La Sección 3 y la Sección 4 no deben depender entre sí en estado, eventos ni estilos compartidos fuera de los tokens globales definidos para la landing page, conforme a `docs/Constitucion.md` y `docs/AGENTS.md`.

---

## 6. Casos Límite

1. **Carga lenta o fallida de un visual:** SI una imagen de prueba tarda en cargar o no está disponible, ENTONCES el sistema debe mostrar un respaldo visual basado en tokens globales con las dimensiones exactas reservadas, manteniendo contraste legible sobre cualquier texto o indicador superpuesto.
2. **Carga lenta durante cambio de dolor en el bloque sticky:** SI el usuario avanza a un dolor cuyo visual todavía está descargando, ENTONCES el sistema debe mostrar inmediatamente el respaldo visual del nuevo dolor (nunca retener el visual del dolor anterior) y sustituirlo con transición suave al completar la carga, sin parpadeo brusco y respetando el encuadre del contenedor aunque la imagen tenga una relación de aspecto diferente.
3. **Scroll muy rápido o saltos directos de posición:** SI el usuario scrollea velozmente o salta de forma directa a cualquier punto de la Sección 3 (hacia abajo o regresando desde la Sección 4), ENTONCES el sistema debe evaluar inmediatamente qué bloque se encuentra más cerca de la banda central (40%–60%) y sincronizar el visual fijo sin acumular colas de transiciones atrasadas.
4. **Barras dinámicas en navegadores móviles:** SI la barra de direcciones o herramientas de un navegador móvil aparece o se oculta durante el desplazamiento, ENTONCES el sistema debe mantener estables las alturas del manifiesto, los bloques de dolor y las tarjetas de servicio sin provocar saltos visuales abruptos.
5. **Pantallas estrechas (320px) y zoom de texto al 200%:** SI el usuario visualiza ambas secciones en un ancho de 320px o aplica un zoom de texto del 200%, ENTONCES el sistema debe evitar desbordamiento horizontal y evitar colisiones entre la etiqueta superior, el título y el botón circular de las tarjetas, habilitando scroll interno en el modal/panel si su contenido supera la altura visible.
6. **Textos largos, palabras sin espacios y dolores desbalanceados:** SI un título, etiqueta o descripción contiene texto más extenso de lo esperado o palabras técnicas largas sin espacios, ENTONCES el sistema debe aplicar cortes de línea seguros sin desbordamiento horizontal, sin invadir el botón circular, manteniendo la altura uniforme entre tarjetas y conservando una activación estable por banda central aunque un dolor sea significativamente más largo que los demás.
7. **Dispositivos táctiles y prevención de hover pegajoso:** SI un usuario toca una tarjeta de servicio en un dispositivo táctil sin puntero fino y luego cierra el detalle, ENTONCES la tarjeta debe volver limpiamente a su estado de reposo sin quedar atascada en un estado visual de hover.
8. **Viewports ultrawide y pantallas de poca altura:** SI el usuario accede desde un monitor ultrawide, ENTONCES el contenido se mantiene acotado al ancho máximo editorial centrado preservando proporciones de tarjetas, visual fijo y tarjetas flotantes; SI accede desde una pantalla de escritorio muy baja, ENTONCES el visual fijo ajusta su altura sin recortarse y el modal/panel de servicio habilita scroll interno manteniendo accesible el botón de cierre.
9. **Cambio de tamaño de ventana u orientación del dispositivo:** SI el usuario redimensiona el navegador cruzando los umbrales de 768px o 1024px o rota su dispositivo en medio del recorrido (incluso con un detalle abierto), ENTONCES el sistema debe reorganizar la disposición de forma limpia sin bloquear el scroll, sin perder el estado coherente del modal/panel ni dejar visuales desalineados.
10. **Cambio dinámico de `prefers-reduced-motion` en sesión:** SI el usuario activa o desactiva la preferencia de movimiento reducido mientras navega o tiene un detalle abierto, ENTONCES el sistema debe adaptar inmediatamente el parallax, el smooth-scroll programático y las transiciones sin requerir recarga.
11. **Activaciones consecutivas rápidas sobre las tarjetas de servicio:** SI el usuario realiza clics o toques repetidos muy rápidos sobre una tarjeta o sobre el cierre del modal/panel, ENTONCES el sistema debe resolver la interacción de forma determinista sin abrir múltiples paneles superpuestos, sin perder el bloqueo/desbloqueo correcto del scroll de fondo y sin extraviar el retorno del foco.
12. **Modo de alto contraste (Forced Colors) e imágenes deshabilitadas:** SI el usuario navega con modo de alto contraste del sistema o con las imágenes bloqueadas, ENTONCES el sistema debe preservar la visibilidad de los bordes de tarjetas, el indicador del dolor activo, el botón circular, el anillo de foco y el contraste de todos los textos.

---

## 7. Fuera de Alcance

Quedan explícitamente fuera de esta entrega de la **Opción A**:
- Copy comercial definitivo de marketing y producción o curaduría de fotografías/ilustraciones finales de marca.
- El resto de las secciones de la landing page (secciones 1, 2 y 5 a 9), encabezado de navegación global y pie de página.
- Formularios funcionales de contacto, envío real de leads desde el CTA simulado del modal/panel, integraciones con CRM/backend y páginas dedicadas por servicio.
- Implementación de analítica, seguimiento de eventos, pruebas A/B, soporte multi-idioma y selector manual de modo claro/oscuro.
- Variantes visuales alternativas distintas a la Opción A (como opciones B o C en paralelo).

---

## 8. Criterios de Finalización

Esta entrega de la Opción A se considerará completa únicamente cuando se verifiquen todos los puntos siguientes:
1. **Aislamiento modular y tokens globales:** La Sección 3 y la Sección 4 operan como módulos independientes y autocontenidos, consumiendo exclusivamente tokens globales de diseño sin estilos acoplados ni efectos colaterales entre sí.
2. **Integridad funcional y ritmo editorial:** Se verifican el manifiesto con 4–6 tarjetas en parallax reversible en escritorio (ausentes en móvil/tablet), el bloque dividido sticky con activación por banda central (40%–60%), actualización del visual en 300–500ms y desanclaje natural, y las 3 tarjetas de servicios con microinteracciones de 200–350ms y detalle en modal/panel superpuesto.
3. **Desacoplamiento de datos y extensibilidad (RF-3 y RF-7):** Todo el contenido B2B de prueba está desacoplado de la presentación y se comprueba que añadir un cuarto dolor operativo o modificar textos no rompe el diseño ni requiere cambios en la mecánica visual.
4. **Calidad técnica verificable:** El entregable supera la validación de tipado estricto y compilación limpia sin errores, cumpliendo con los estándares de calidad de `docs/Constitucion.md`.
5. **Revisión responsive completa (320px a ultrawide):** Se valida el comportamiento mobile-first sin desbordamiento horizontal ni saltos por barras móviles en móvil (`320px–767px`), tablet (`768px–1023px`), escritorio (`>= 1024px`), pantallas de baja altura y monitores ultrawide.
6. **Rendimiento y medios:** Se comprueba `CLS < 0.1`, respuesta fluida a interacciones (INP), dimensiones explícitas en medios, carga priorizada en primer pantallazo de validación y reemplazo inmediato por placeholder al cambiar a un dolor con imagen en carga.
7. **Accesibilidad integral y teclado:** Se verifica jerarquía correcta de encabezados (H2/H3), control interactivo único por tarjeta, foco visible de alto contraste, foco atrapado y retorno al cerrar el modal/panel con botón/Escape/clic fuera, lectura silenciosa del cambio visual en scroll, zoom al 200% y legibilidad en modo de alto contraste o sin imágenes.
8. **Movimiento reducido (`prefers-reduced-motion`):** Se verifica la precedencia de móvil/tablet, la composición estática en escritorio sin parallax ni smooth-scroll programático, las transiciones instantáneas o de fundido mínimo (≤ 150ms) y la reacción dinámica al cambiar la preferencia durante la sesión.
9. **Validación de stakeholders:** El equipo revisa la Opción A en móvil y escritorio y confirma la aprobación de la dirección visual y de experiencia de usuario.

---

## 9. Dudas Abiertas

No existen dudas abiertas pendientes para esta especificación. Todas las decisiones funcionales, de interacción, de ritmo editorial, responsive, de accesibilidad y de alineación con `docs/Constitucion.md` y `docs/AGENTS.md` han quedado definidas para avanzar a la fase de Plan.
