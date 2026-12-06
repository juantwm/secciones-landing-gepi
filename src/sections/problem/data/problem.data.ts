import type { ProblemSectionData } from '../types/problem.types';

export const problemData: ProblemSectionData = {
  sectionAriaLabel: 'Desafíos operativos de crecimiento B2B',
  manifestoEyebrow: 'EL COSTO DE OPERAR SIN INTEGRACIÓN',
  manifestoHeadline:
    'Crecer no debería significar multiplicar procesos manuales ni perder visibilidad sobre tu operación.',
  manifestoSubcopy:
    'Cuando las herramientas no acompañan la evolución del negocio, cada nuevo cliente o sucursal suma fricción en lugar de eficiencia.',
  floatingCards: [
    {
      id: 'manifesto-card-1',
      anchor: 'top-left',
      parallaxFactor: -0.6,
      optionalLabel: 'Procesos fragmentados',
      media: {
        src: '/assets/option-a/manifesto-1.webp',
        alt: 'Ilustración editorial de módulos operativos desconectados entre sí',
        width: 480,
        height: 360,
        objectPosition: 'center',
        fallbackTone: 'surface-contrast',
      },
    },
    {
      id: 'manifesto-card-2',
      anchor: 'top-right',
      parallaxFactor: 0.8,
      optionalLabel: 'Planillas paralelas',
      media: {
        src: '/assets/option-a/manifesto-2.webp',
        alt: 'Ilustración editorial de registros en planillas paralelas sin sincronización',
        width: 480,
        height: 360,
        objectPosition: 'center',
        fallbackTone: 'surface-contrast',
      },
    },
    {
      id: 'manifesto-card-3',
      anchor: 'bottom-left',
      parallaxFactor: 0.5,
      optionalLabel: 'Demoras en reportes',
      media: {
        src: '/assets/option-a/manifesto-3.webp',
        alt: 'Ilustración editorial de métricas con desfase temporal en reportes operativos',
        width: 480,
        height: 360,
        objectPosition: 'center',
        fallbackTone: 'surface-contrast',
      },
    },
    {
      id: 'manifesto-card-4',
      anchor: 'bottom-right',
      parallaxFactor: -0.75,
      optionalLabel: 'Sistemas desconectados',
      media: {
        src: '/assets/option-a/manifesto-4.webp',
        alt: 'Ilustración editorial de nodos de sistemas empresariales sin integración directa',
        width: 480,
        height: 360,
        objectPosition: 'center',
        fallbackTone: 'surface-contrast',
      },
    },
  ],
  painPoints: [
    {
      id: 'pain-fragmented-ops',
      title: 'Información dispersa en múltiples herramientas',
      description:
        'Los equipos pierden horas consolidando planillas, correos y sistemas heredados que no conversan entre sí, generando duplicidad de carga y errores evitables en cada cierre.',
      media: {
        src: '/assets/option-a/pain-1.webp',
        alt: 'Panel editorial que representa información operativa fragmentada en silos independientes',
        width: 960,
        height: 720,
        objectPosition: 'center',
        fallbackTone: 'surface-contrast',
      },
    },
    {
      id: 'pain-bottlenecks',
      title: 'Cuellos de botella que frenan la escala comercial',
      description:
        'Cuando cada pedido, aprobación o seguimiento depende de tareas manuales, el crecimiento operativo eleva los costos más rápido que los ingresos y retrasa la respuesta al cliente.',
      media: {
        src: '/assets/option-a/pain-2.webp',
        alt: 'Visual editorial de un flujo operativo con un cuello de botella en aprobaciones manuales',
        width: 960,
        height: 720,
        objectPosition: 'center',
        fallbackTone: 'surface-contrast',
      },
    },
    {
      id: 'pain-blind-decisions',
      title: 'Decisiones críticas sin visibilidad en tiempo real',
      description:
        'Sin métricas confiables ni trazabilidad unificada, los líderes reaccionan tarde ante desvíos de inventario, tiempos de entrega o márgenes por proyecto.',
      media: {
        src: '/assets/option-a/pain-3.webp',
        alt: 'Visual editorial de indicadores operativos y tendencias de desempeño en tiempo real',
        width: 960,
        height: 720,
        objectPosition: 'center',
        fallbackTone: 'surface-contrast',
      },
    },
  ],
};
