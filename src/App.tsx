import { useEffect, useState } from 'react';
import { OptionAPreviewPage } from './pages/OptionAPreviewPage';
import { OptionBPreviewPage } from './pages/OptionBPreviewPage';

type PreviewVariant = 'a' | 'b';

function readVariantFromUrl(): PreviewVariant {
  if (typeof window === 'undefined') {
    return 'b';
  }

  const params = new URLSearchParams(window.location.search);
  const value = params.get('variant')?.toLowerCase();
  return value === 'a' ? 'a' : 'b';
}

export function App() {
  const [variant, setVariant] = useState<PreviewVariant>(readVariantFromUrl);

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const handlePopState = () => {
      setVariant(readVariantFromUrl());
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  const selectVariant = (nextVariant: PreviewVariant) => {
    if (nextVariant === variant) {
      return;
    }

    setVariant(nextVariant);

    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      url.searchParams.set('variant', nextVariant);
      window.history.replaceState(null, '', url.toString());
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  return (
    <div className="min-h-svh bg-surface-primary text-ink-primary">
      <nav
        aria-label="Selector de variante de vista previa"
        className="sticky top-0 z-40 border-b border-line-subtle bg-surface-elevated/95 backdrop-blur-sm forced-colors:border-[CanvasText] forced-colors:bg-[Canvas]"
      >
        <div className="mx-auto flex w-full max-w-editorial flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink-muted">
            GEPI Software · Comparativa
          </span>

          <div
            role="group"
            aria-label="Variantes disponibles"
            className="flex items-center gap-2"
          >
            <button
              type="button"
              aria-pressed={variant === 'a'}
              onClick={() => selectVariant('a')}
              className={[
                'inline-flex min-h-[36px] items-center justify-center rounded-pill border px-3.5 py-1.5 font-sans text-xs font-semibold transition-colors duration-micro ease-editorial',
                'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-visible forced-colors:border-[ButtonText]',
                variant === 'a'
                  ? 'border-accent-primary bg-accent-primary text-accent-on-primary'
                  : 'border-line-subtle bg-surface-primary text-ink-primary pointer-fine:hover:bg-surface-secondary',
              ].join(' ')}
            >
              Opción A
            </button>

            <button
              type="button"
              aria-pressed={variant === 'b'}
              onClick={() => selectVariant('b')}
              className={[
                'inline-flex min-h-[36px] items-center justify-center rounded-pill border px-3.5 py-1.5 font-sans text-xs font-semibold transition-colors duration-micro ease-editorial',
                'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-visible forced-colors:border-[ButtonText]',
                variant === 'b'
                  ? 'border-accent-primary bg-accent-primary text-accent-on-primary'
                  : 'border-line-subtle bg-surface-primary text-ink-primary pointer-fine:hover:bg-surface-secondary',
              ].join(' ')}
            >
              Opción B
            </button>
          </div>
        </div>
      </nav>

      {variant === 'a' ? (
        <OptionAPreviewPage key="option-a" />
      ) : (
        <OptionBPreviewPage key="option-b" />
      )}
    </div>
  );
}
