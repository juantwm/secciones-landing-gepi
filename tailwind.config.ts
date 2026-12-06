import type { Config } from 'tailwindcss';
import plugin from 'tailwindcss/plugin';

const config: Config = {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          primary: 'rgb(var(--color-surface-primary) / <alpha-value>)',
          secondary: 'rgb(var(--color-surface-secondary) / <alpha-value>)',
          elevated: 'rgb(var(--color-surface-elevated) / <alpha-value>)',
          scrim: 'rgb(var(--color-surface-scrim) / <alpha-value>)',
          blueprint: 'rgb(var(--color-surface-blueprint) / <alpha-value>)',
          deep: 'rgb(var(--color-surface-deep) / <alpha-value>)',
          carbon: 'rgb(var(--color-surface-carbon) / <alpha-value>)',
        },
        fallback: {
          muted: 'rgb(var(--color-fallback-muted) / <alpha-value>)',
          accent: 'rgb(var(--color-fallback-accent) / <alpha-value>)',
          contrast: 'rgb(var(--color-fallback-contrast) / <alpha-value>)',
        },
        ink: {
          primary: 'rgb(var(--color-ink-primary) / <alpha-value>)',
          secondary: 'rgb(var(--color-ink-secondary) / <alpha-value>)',
          muted: 'rgb(var(--color-ink-muted) / <alpha-value>)',
          inverse: 'rgb(var(--color-ink-inverse) / <alpha-value>)',
          'on-blueprint':
            'rgb(var(--color-ink-on-blueprint) / <alpha-value>)',
          'on-blueprint-muted':
            'rgb(var(--color-ink-on-blueprint-muted) / <alpha-value>)',
        },
        line: {
          subtle: 'rgb(var(--color-line-subtle) / <alpha-value>)',
          strong: 'rgb(var(--color-line-strong) / <alpha-value>)',
        },
        accent: {
          primary: 'rgb(var(--color-accent-primary) / <alpha-value>)',
          'on-primary': 'rgb(var(--color-accent-on-primary) / <alpha-value>)',
          cyan: 'rgb(var(--color-accent-cyan) / <alpha-value>)',
        },
        'focus-visible': 'rgb(var(--color-focus-visible) / <alpha-value>)',
        'focus-on-blueprint':
          'rgb(var(--color-focus-on-blueprint) / <alpha-value>)',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        sans: ['var(--font-sans)'],
        mono: ['var(--font-mono)'],
      },
      maxWidth: {
        editorial: 'var(--max-w-editorial)',
        'editorial-wide': 'var(--max-w-editorial-wide)',
      },
      borderRadius: {
        card: 'var(--radius-card)',
        pill: 'var(--radius-pill)',
        'tech-sm': 'var(--radius-tech-sm)',
        'tech-md': 'var(--radius-tech-md)',
      },
      boxShadow: {
        editorial: 'var(--shadow-editorial)',
        drawer: 'var(--shadow-drawer)',
      },
      transitionDuration: {
        micro: 'var(--duration-micro)',
        exit: 'var(--duration-exit)',
        stage: 'var(--duration-stage)',
        reduced: 'var(--duration-reduced)',
      },
      transitionTimingFunction: {
        editorial: 'var(--ease-editorial)',
        mechanical: 'var(--ease-mechanical)',
      },
    },
  },
  plugins: [
    plugin(({ addVariant }) => {
      addVariant('pointer-fine', '@media (hover: hover) and (pointer: fine)');
    }),
  ],
};

export default config;
