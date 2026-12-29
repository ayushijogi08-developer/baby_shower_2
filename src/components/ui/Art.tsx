import { useState, type CSSProperties, type ReactNode } from 'react';

interface ArtProps {
  src: string;
  className?: string;
  imgClassName?: string;
  style?: CSSProperties;
  fallback?: ReactNode;
  eager?: boolean;
}

/**
 * Renders artwork from /assets/v3. For bg-*.webp backgrounds, serves the matching
 * -desktop.webp variant on landscape viewports and falls back gracefully if missing.
 */
export function Art({
  src,
  className = '',
  imgClassName = 'h-full w-full object-contain',
  style,
  fallback,
  eager = false,
}: ArtProps) {
  const [status, setStatus] = useState<'loading' | 'ok' | 'error'>('loading');
  const posClass = className.includes('absolute') || className.includes('relative') ? '' : 'relative ';

  return (
    <div className={`${posClass}${className}`} style={style} aria-hidden="true">
      {status !== 'ok' && fallback && (
        <div className="pointer-events-none absolute inset-0">{fallback}</div>
      )}
      {status !== 'error' && (
        <picture className="block h-full w-full">
          {src.includes('/bg-') && (
            <source
              media="(min-width: 768px) and (orientation: landscape)"
              srcSet={src.replace(/\.(webp|png)$/, '-desktop.webp')}
            />
          )}
          <img
            src={src}
            alt=""
            draggable={false}
            loading={eager ? 'eager' : 'lazy'}
            decoding="async"
            onLoad={() => setStatus('ok')}
            onError={() => setStatus('error')}
            className={`${imgClassName} transition-opacity duration-300 ${
              status === 'ok' ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </picture>
      )}
    </div>
  );
}

export const BG_CLASS = 'pointer-events-none absolute inset-0 z-0 h-full w-full';
export const BG_IMG = 'h-full w-full object-cover object-center';
