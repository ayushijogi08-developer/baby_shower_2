import { motion } from 'framer-motion';
import { Art } from './Art';

export function CloudArt({ src, className = '' }: { src: string; className?: string }) {
  return (
    <div className={`pointer-events-none ${className}`} aria-hidden="true">
      <Art
        src={src}
        className="h-full w-full"
        fallback={
          <svg viewBox="0 0 260 110" fill="none" className="h-full w-full opacity-35">
            <path
              d="M12 96C12 72 32 56 56 58C64 32 90 18 118 24C132 10 158 8 176 22C196 18 218 32 222 54C240 56 252 72 250 96H12Z"
              fill="#F7F1E3"
              stroke="#B8944F"
              strokeWidth="1"
            />
          </svg>
        }
      />
    </div>
  );
}

const STARS = [
  { top: '8%', left: '12%', delay: 0 },
  { top: '16%', left: '84%', delay: 0.7 },
  { top: '34%', left: '7%', delay: 1.3 },
  { top: '44%', left: '91%', delay: 0.4 },
  { top: '76%', left: '10%', delay: 1.6 },
  { top: '82%', left: '88%', delay: 0.9 },
];

export function Twinkles() {
  return (
    <>
      {STARS.map((s, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="pointer-events-none absolute h-3 w-3 text-goldLight"
          style={{ top: s.top, left: s.left }}
          animate={{ opacity: [0.25, 0.95, 0.25], scale: [0.85, 1.15, 0.85] }}
          transition={{ duration: 3.2, delay: s.delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10Z" fill="currentColor" />
        </motion.svg>
      ))}
    </>
  );
}

export function KiteFallback({ color, className = '' }: { color: string; className?: string }) {
  return (
    <svg viewBox="0 0 60 100" fill="none" className={className} aria-hidden="true">
      <path d="M30 4L54 34L30 68L6 34Z" fill={color} fillOpacity="0.85" stroke="#B8944F" strokeWidth="1.5" />
      <path d="M30 4V68M6 34H54" stroke="#B8944F" strokeWidth="1" strokeOpacity="0.7" />
      <path d="M30 68C26 78 34 86 28 96" stroke="#B8944F" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function Footprints({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <ellipse cx="16" cy="28" rx="5.5" ry="9" transform="rotate(-12 16 28)" fill="#D98C7A" fillOpacity="0.35" stroke="#B8944F" strokeWidth="1.2" />
      <circle cx="11" cy="16" r="1.6" fill="#B8944F" />
      <circle cx="15" cy="14" r="1.7" fill="#B8944F" />
      <circle cx="19" cy="15" r="1.5" fill="#B8944F" />
      <ellipse cx="32" cy="24" rx="5.5" ry="9" transform="rotate(12 32 24)" fill="#AFC6D9" fillOpacity="0.45" stroke="#B8944F" strokeWidth="1.2" />
      <circle cx="29" cy="11" r="1.5" fill="#B8944F" />
      <circle cx="33" cy="10" r="1.7" fill="#B8944F" />
      <circle cx="37" cy="12" r="1.6" fill="#B8944F" />
    </svg>
  );
}
