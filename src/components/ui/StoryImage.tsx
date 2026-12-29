import { useState, type ImgHTMLAttributes } from 'react';

interface StoryImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  label?: string;
}

/**
 * Renders an asset from /assets/v3 with a clean ivory/gold placeholder if missing.
 */
export function StoryImage({ src, alt, label, className = '', ...rest }: StoryImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center border border-gold/40 bg-ivoryDeep/80 px-3 py-2 text-center text-xs tracking-wide text-midnight/70 ${className}`}
      >
        {label ?? alt}
      </div>
    );
  }

  return <img src={src} alt={alt} onError={() => setFailed(true)} className={className} {...rest} />;
}
