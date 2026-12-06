import type { ServicesSectionData } from '../types/services.types';

export const servicesData: ServicesSectionData = {
  sectionEyebrow: 'PILARES DE SERVICIO',
  sectionTitle:
    'Arquitectura y software diseñados para destrabar tu operación',
  sectionSubtitle:
    'Cada solución se construye de forma modular sobre los procesos reales de tu empresa, con foco en adopción y resultados medibles.',
  closeDrawerAriaLabel: 'Cerrar detalle del servicio',
  keyPointsHeading: 'Qué incluye este pilar',
  services: [
    {
      id: 'service-custom-platforms',
      categoryLabel: 'PLATAFORMAS A MEDIDA',
      title: 'Software Operativo Centralizado',
      openActionAriaLabel:
        'Abrir detalle del servicio Software Operativo Centralizado',
      media: {
        src: '/assets/option-a/service-1.webp',
        alt: 'Visual editorial abstracto de capas arquitectónicas modulares de software',
        width: 720,
        height: 960,
        objectPosition: 'center',
        fallbackTone: 'surface-contrast',
      },
      detail: {
        expandedDescription:
          'Diseñamos y desarrollamos plataformas internas a medida que reemplazan planillas dispersas por un núcleo operativo confiable, adaptado exactamente a las reglas de negocio de tu organización.',
        keyPoints: [
          'Flujos de trabajo unificados por área con trazabilidad extremo a extremo.',
          'Control granular de permisos por rol y auditoría automática de cambios.',
          'Arquitectura modular preparada para acompañar el crecimiento sin reescrituras.',
          'Interfaz clara orientada a la adopción rápida por equipos operativos.',
        ],
        simulatedCtaLabel: 'Solicitar diagnóstico de operación',
        simulatedCtaFeedback:
          'Acción de demostración: el flujo real de contacto se habilitará en la integración final de la landing.',
      },
    },
    {
      id: 'service-automation',
      categoryLabel: 'AUTOMATIZACIÓN E INTEGRACIÓN',
      title: 'Conexión de Sistemas y Procesos',
      openActionAriaLabel:
        'Abrir detalle del servicio Conexión de Sistemas y Procesos',
      media: {
        src: '/assets/option-a/service-2.webp',
        alt: 'Visual editorial de nodos y anillos conectados representando integración entre sistemas',
        width: 720,
        height: 960,
        objectPosition: 'center',
        fallbackTone: 'surface-contrast',
      },
      detail: {
        expandedDescription:
          'Conectamos tu ERP, CRM, facturación y herramientas actuales mediante integraciones seguras y automatizaciones supervisadas que eliminan la carga manual duplicada.',
        keyPoints: [
          'Sincronización bidireccional confiable entre sistemas comerciales y administrativos.',
          'Eliminación de tareas repetitivas de copiado, conciliación y validaciones manuales.',
          'Alertas automáticas ante desvíos operativos o incidencias en procesos críticos.',
        ],
        simulatedCtaLabel: 'Explorar integraciones posibles',
        simulatedCtaFeedback:
          'Acción de demostración: el flujo real de contacto se habilitará en la integración final de la landing.',
      },
    },
    {
      id: 'service-analytics',
      categoryLabel: 'DATOS Y PRODUCTO DIGITAL',
      title: 'Tableros y Experiencias B2B',
      openActionAriaLabel:
        'Abrir detalle del servicio Tableros y Experiencias B2B',
      media: {
        src: '/assets/option-a/service-3.webp',
        alt: 'Visual editorial de columnas de datos e indicadores de negocio en tiempo real',
        width: 720,
        height: 960,
        objectPosition: 'center',
        fallbackTone: 'surface-contrast',
      },
      detail: {
        expandedDescription:
          'Convertimos datos dispersos en tableros ejecutivos accionables y portales B2B de autogestión que elevan la transparencia tanto para la dirección como para tus clientes.',
        keyPoints: [
          'Indicadores operativos y financieros actualizados en tiempo real para dirección.',
          'Portales B2B de autogestión para clientes, distribuidores o proveedores.',
          'Diseño centrado en claridad visual, rendimiento y accesibilidad en cualquier pantalla.',
          'Evolución iterativa continua basada en uso real y objetivos de negocio.',
        ],
        simulatedCtaLabel: 'Ver alcance de implementación',
        simulatedCtaFeedback:
          'Acción de demostración: el flujo real de contacto se habilitará en la integración final de la landing.',
      },
    },
  ],
};
