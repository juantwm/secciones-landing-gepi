import type { CanonicalB2BContent } from './b2bContent.types';

export const b2bContent: CanonicalB2BContent = {
  problem: {
    sectionAriaLabel: 'Desafíos operativos de crecimiento B2B',
    eyebrow: 'EL COSTO DE OPERAR SIN INTEGRACIÓN',
    headline:
      'Crecer no debería significar multiplicar procesos manuales ni perder visibilidad sobre tu operación.',
    subcopy:
      'Cuando las herramientas no acompañan la evolución del negocio, cada nuevo cliente o sucursal suma fricción en lugar de eficiencia.',
    painPoints: [
      {
        id: 'pain-fragmented-ops',
        shortLabel: 'Información dispersa',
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
        shortLabel: 'Cuellos de botella',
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
        shortLabel: 'Sin visibilidad real',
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
    operationalSymptoms: [
      {
        id: 'symptom-fragmented-processes',
        shortLabel: 'Procesos fragmentados',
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
        id: 'symptom-parallel-spreadsheets',
        shortLabel: 'Planillas paralelas',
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
        id: 'symptom-disconnected-systems',
        shortLabel: 'Sistemas desconectados',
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
  },
  services: {
    eyebrow: 'PILARES DE SERVICIO',
    title: 'Arquitectura y software diseñados para destrabar tu operación',
    subtitle:
      'Cada solución se construye de forma modular sobre los procesos reales de tu empresa, con foco en adopción y resultados medibles.',
    keyPointsHeading: 'Qué incluye este pilar',
    pillars: [
      {
        id: 'service-custom-platforms',
        categoryLabel: 'PLATAFORMAS A MEDIDA',
        title: 'Software Operativo Centralizado',
        expandedDescription:
          'Diseñamos y desarrollamos plataformas internas a medida que reemplazan planillas dispersas por un núcleo operativo confiable, adaptado exactamente a las reglas de negocio de tu organización.',
        keyPoints: [
          'Flujos de trabajo unificados por área con trazabilidad extremo a extremo.',
          'Control granular de permisos por rol y auditoría automática de cambios.',
          'Arquitectura modular preparada para acompañar el crecimiento sin reescrituras.',
          'Interfaz clara orientada a la adopción rápida por equipos operativos.',
        ],
        simulatedCtaLabel: 'Solicitar diagnóstico de operación',
        media: {
          src: '/assets/option-a/service-1.webp',
          alt: 'Visual editorial abstracto de capas arquitectónicas modulares de software',
          width: 720,
          height: 960,
          objectPosition: 'center',
          fallbackTone: 'surface-contrast',
        },
      },
      {
        id: 'service-automation',
        categoryLabel: 'AUTOMATIZACIÓN E INTEGRACIÓN',
        title: 'Conexión de Sistemas y Procesos',
        expandedDescription:
          'Conectamos tu ERP, CRM, facturación y herramientas actuales mediante integraciones seguras y automatizaciones supervisadas que eliminan la carga manual duplicada.',
        keyPoints: [
          'Sincronización bidireccional confiable entre sistemas comerciales y administrativos.',
          'Eliminación de tareas repetitivas de copiado, conciliación y validaciones manuales.',
          'Alertas automáticas ante desvíos operativos o incidencias en procesos críticos.',
        ],
        simulatedCtaLabel: 'Explorar integraciones posibles',
        media: {
          src: '/assets/option-a/service-2.webp',
          alt: 'Visual editorial de nodos y anillos conectados representando integración entre sistemas',
          width: 720,
          height: 960,
          objectPosition: 'center',
          fallbackTone: 'surface-contrast',
        },
      },
      {
        id: 'service-analytics',
        categoryLabel: 'DATOS Y PRODUCTO DIGITAL',
        title: 'Tableros y Experiencias B2B',
        expandedDescription:
          'Convertimos datos dispersos en tableros ejecutivos accionables y portales B2B de autogestión que elevan la transparencia tanto para la dirección como para tus clientes.',
        keyPoints: [
          'Indicadores operativos y financieros actualizados en tiempo real para dirección.',
          'Portales B2B de autogestión para clientes, distribuidores o proveedores.',
          'Diseño centrado en claridad visual, rendimiento y accesibilidad en cualquier pantalla.',
          'Evolución iterativa continua basada en uso real y objetivos de negocio.',
        ],
        simulatedCtaLabel: 'Ver alcance de implementación',
        media: {
          src: '/assets/option-a/service-3.webp',
          alt: 'Visual editorial de columnas de datos e indicadores de negocio en tiempo real',
          width: 720,
          height: 960,
          objectPosition: 'center',
          fallbackTone: 'surface-contrast',
        },
      },
    ],
  },
};
