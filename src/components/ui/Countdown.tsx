import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface CountdownProps {
  targetISO: string;
  labels: { days: string; hours: string; minutes: string; seconds: string };
  doneText: string;
  dark?: boolean;
}

const diff = (target: number) => Math.max(0, target - Date.now());

function Tile({ value, label, dark = false }: { value: number; label: string; dark?: boolean }) {
  const text = String(value).padStart(2, '0');
  return (
    <div className="flex flex-col items-center" style={{ perspective: 500 }}>
      <div
        className={`relative flex h-[clamp(42px,8.5svh,56px)] w-[clamp(42px,8.5svh,56px)] items-center justify-center overflow-hidden border shadow-sm ${
          dark
            ? 'border-goldLight/65 bg-midnight/75 text-ivory'
            : 'border-gold/75 bg-midnight text-ivory'
        }`}
      >
        <div className="pointer-events-none absolute inset-1 border border-gold/30" />
        <motion.span
          key={text}
          initial={{ rotateX: -80, opacity: 0 }}
          animate={{ rotateX: 0, opacity: 1 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="font-heading text-[clamp(1.05rem,3svh,1.45rem)] font-semibold text-goldLight"
        >
          {text}
        </motion.span>
      </div>
      <span
        className={`mt-1 font-heading text-[clamp(0.52rem,1.15svh,0.62rem)] uppercase tracking-[0.14em] ${
          dark ? 'text-ivory/85' : 'text-midnight/75'
        }`}
      >
        {label}
      </span>
    </div>
  );
}

export function Countdown({ targetISO, labels, doneText, dark = false }: CountdownProps) {
  const target = new Date(targetISO).getTime();
  const [remaining, setRemaining] = useState(() => diff(target));

  useEffect(() => {
    let id = 0;
    const run = () => {
      window.clearInterval(id);
      setRemaining(diff(target));
      id = window.setInterval(() => setRemaining(diff(target)), 1000);
    };
    const onVisibility = () => {
      if (document.hidden) window.clearInterval(id);
      else run();
    };
    run();
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [target]);

  if (remaining === 0) {
    return <p className="script-name text-3xl text-goldLight">{doneText}</p>;
  }

  const s = Math.floor(remaining / 1000);
  return (
    <div className="flex justify-center gap-2.5" role="timer">
      <Tile value={Math.floor(s / 86400)} label={labels.days} dark={dark} />
      <Tile value={Math.floor((s % 86400) / 3600)} label={labels.hours} dark={dark} />
      <Tile value={Math.floor((s % 3600) / 60)} label={labels.minutes} dark={dark} />
      <Tile value={s % 60} label={labels.seconds} dark={dark} />
    </div>
  );
}
