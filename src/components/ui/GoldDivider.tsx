import { ASSET } from '../../data/assets';
import { Art } from './Art';

export function GoldDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex w-full items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/75" />
      <Art
        src={ASSET.divider}
        className="h-4 w-16 shrink-0"
        imgClassName="h-full w-full object-contain"
        fallback={
          <svg viewBox="0 0 24 12" fill="none" className="h-3 w-6 text-gold">
            <path d="M12 1L16 6L12 11L8 6Z" fill="currentColor" fillOpacity="0.85" />
            <circle cx="3" cy="6" r="1.2" fill="currentColor" />
            <circle cx="21" cy="6" r="1.2" fill="currentColor" />
          </svg>
        }
      />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/75" />
    </div>
  );
}
