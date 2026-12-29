export function CornerOrnaments({ inset = 'inset-2' }: { inset?: string }) {
  return (
    <div className={`pointer-events-none absolute ${inset} z-10`} aria-hidden="true">
      {/* Inner thin gold border */}
      <div className="absolute inset-0 border border-gold/40" />
      {/* Four ornate corner flourishes */}
      {[
        'left-0 top-0',
        'right-0 top-0 rotate-90',
        'bottom-0 right-0 rotate-180',
        'bottom-0 left-0 -rotate-90',
      ].map((pos, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          fill="none"
          className={`absolute h-4 w-4 text-gold/85 ${pos}`}
        >
          <path d="M1 23V6C1 3.24 3.24 1 6 1H23" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="5.5" cy="5.5" r="1.2" fill="currentColor" />
        </svg>
      ))}
    </div>
  );
}
