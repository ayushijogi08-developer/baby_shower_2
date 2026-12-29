import { motion, useReducedMotion } from 'framer-motion';
import { Clock, Hand } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useInvite } from '../../context/LanguageProvider';
import { ASSET } from '../../data/assets';
import { Art, BG_CLASS, BG_IMG } from '../ui/Art';
import { Countdown } from '../ui/Countdown';
import { CloudArt } from '../ui/Decor';
import { GoldDivider } from '../ui/GoldDivider';

interface RevealProps {
  onShower: () => void;
  onSpark: (x: number, y: number) => void;
}

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.16, delayChildren: 0.3 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 12, scale: 0.92 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};
const dayVariants = {
  hidden: { opacity: 0, scale: 0.4 },
  show: { opacity: 1, scale: 1, transition: { type: 'spring' as const, stiffness: 140, damping: 11 } },
};
const HEART_D =
  'M0.5,0.95 C0.1,0.65 0.02,0.45 0.02,0.28 C0.02,0.12 0.14,0.03 0.27,0.03 C0.38,0.03 0.46,0.09 0.5,0.18 C0.54,0.09 0.62,0.03 0.73,0.03 C0.86,0.03 0.98,0.12 0.98,0.28 C0.98,0.45 0.9,0.65 0.5,0.95 Z';
const SPARKLES = [
  { top: '-2%', left: '14%', d: 0 },
  { top: '6%', left: '90%', d: 0.5 },
  { top: '46%', left: '-4%', d: 1 },
  { top: '56%', left: '96%', d: 0.3 },
  { top: '86%', left: '24%', d: 0.8 },
  { top: '82%', left: '76%', d: 1.3 },
];

const BRUSH = 28;
const GRID = 24;
const THRESHOLD = 0.5;

function heartPath(w: number, h: number): Path2D {
  const p = new Path2D();
  p.moveTo(0.5 * w, 0.95 * h);
  p.bezierCurveTo(0.1 * w, 0.65 * h, 0.02 * w, 0.45 * h, 0.02 * w, 0.28 * h);
  p.bezierCurveTo(0.02 * w, 0.12 * h, 0.14 * w, 0.03 * h, 0.27 * w, 0.03 * h);
  p.bezierCurveTo(0.38 * w, 0.03 * h, 0.46 * w, 0.09 * h, 0.5 * w, 0.18 * h);
  p.bezierCurveTo(0.54 * w, 0.09 * h, 0.62 * w, 0.03 * h, 0.73 * w, 0.03 * h);
  p.bezierCurveTo(0.86 * w, 0.03 * h, 0.98 * w, 0.12 * h, 0.98 * w, 0.28 * h);
  p.bezierCurveTo(0.98 * w, 0.45 * h, 0.9 * w, 0.65 * h, 0.5 * w, 0.95 * h);
  p.closePath();
  return p;
}

export function RevealSection({ onShower, onSpark }: RevealProps) {
  const { t } = useInvite();
  const r = t.reveal;
  const reduced = useReducedMotion();
  const boxRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);
  const lastPoint = useRef<{ x: number; y: number } | null>(null);
  const totalOpaque = useRef(1);
  const lastSpark = useRef(0);
  const [revealed, setRevealed] = useState(false);

  const countOpaque = useCallback((): number => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return 0;
    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    let count = 0;
    for (let gy = 0; gy < GRID; gy += 1) {
      for (let gx = 0; gx < GRID; gx += 1) {
        const px = Math.floor(((gx + 0.5) / GRID) * width);
        const py = Math.floor(((gy + 0.5) / GRID) * height);
        if ((data[(py * width + px) * 4 + 3] ?? 0) > 20) count += 1;
      }
    }
    return count;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = boxRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !box || !ctx) return undefined;
    const size = box.clientWidth;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const paint = (img: HTMLImageElement | null) => {
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, size, size);
      ctx.save();
      ctx.clip(heartPath(size, size));
      if (img) {
        ctx.drawImage(img, 0, 0, size, size);
      } else {
        const g = ctx.createLinearGradient(0, 0, size, size);
        g.addColorStop(0, '#B8944F');
        g.addColorStop(0.5, '#D5B87A');
        g.addColorStop(1, '#8F6F33');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, size, size);
      }
      ctx.restore();
      totalOpaque.current = Math.max(1, countOpaque());
    };

    paint(null);
    const img = new Image();
    img.onload = () => {
      if (!drawing.current) paint(img);
    };
    img.src = ASSET.heartFoil;
    return undefined;
  }, [countOpaque]);

  const reveal = useCallback(() => {
    setRevealed((already) => {
      if (!already) onShower();
      return true;
    });
  }, [onShower]);

  const point = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const k = e.currentTarget.clientWidth / rect.width;
    return { x: (e.clientX - rect.left) * k, y: (e.clientY - rect.top) * k };
  };

  const scratch = (x: number, y: number) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = BRUSH;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    const from = lastPoint.current ?? { x, y };
    ctx.moveTo(from.x, from.y);
    ctx.lineTo(x + 0.01, y);
    ctx.stroke();
    lastPoint.current = { x, y };
  };

  const onDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drawing.current = true;
    lastPoint.current = null;
    const p = point(e);
    scratch(p.x, p.y);
  };

  const onMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawing.current || revealed) return;
    const p = point(e);
    scratch(p.x, p.y);
    const now = performance.now();
    if (now - lastSpark.current > 90) {
      lastSpark.current = now;
      onSpark(e.clientX / window.innerWidth, e.clientY / window.innerHeight);
    }
  };

  const onUp = () => {
    if (!drawing.current) return;
    drawing.current = false;
    lastPoint.current = null;
    const cleared = 1 - countOpaque() / totalOpaque.current;
    if (cleared >= THRESHOLD) reveal();
  };

  return (
    <section id="reveal" className="screen-section bg-midnight !px-[14%] !py-[12svh]">
      <Art src={ASSET.bgReveal} className={BG_CLASS} imgClassName={BG_IMG} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_62%_60%_at_50%_50%,rgba(22,38,74,0.68)_0%,rgba(22,38,74,0.3)_58%,transparent_84%)]"
      />

      <CloudArt src={ASSET.cloud1} className="absolute -left-10 bottom-[3%] aspect-[8/5] w-[46%] opacity-55 md:w-[17%]" />
      <CloudArt src={ASSET.cloud2} className="absolute -right-10 top-[4%] aspect-[8/5] w-[46%] opacity-55 md:w-[17%]" />

      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="heartClip" clipPathUnits="objectBoundingBox">
            <path d={HEART_D} />
          </clipPath>
        </defs>
      </svg>

      <div className="relative z-10 flex w-full max-w-[330px] flex-col items-center text-center text-ivory">
        <h2 className="font-heading text-[clamp(1.25rem,3svh,1.6rem)] font-semibold tracking-wide text-goldLight">
          {r.heading}
        </h2>
        <GoldDivider className="my-[clamp(6px,1.4svh,12px)]" />

        <div ref={boxRef} className="relative mt-1 aspect-square w-[min(62vw,215px,27svh)]">
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-[16%]"
            style={{
              background:
                'conic-gradient(rgba(213,184,122,0) 0deg, rgba(213,184,122,0.5) 45deg, rgba(213,184,122,0) 90deg, rgba(217,140,122,0.35) 150deg, rgba(213,184,122,0) 210deg, rgba(213,184,122,0.5) 270deg, rgba(213,184,122,0) 360deg)',
              WebkitMaskImage: 'radial-gradient(circle, #000 42%, transparent 68%)',
              maskImage: 'radial-gradient(circle, #000 42%, transparent 68%)',
            }}
            initial={false}
            animate={
              revealed
                ? reduced
                  ? { opacity: 0.9, scale: 1 }
                  : { opacity: 1, scale: 1, rotate: 360 }
                : { opacity: 0, scale: 0.6, rotate: 0 }
            }
            transition={{
              opacity: { duration: 1 },
              scale: { duration: 1, ease: [0.22, 1, 0.36, 1] },
              rotate: { duration: 40, repeat: Infinity, ease: 'linear' },
            }}
          />

          <div
            className="absolute inset-0 bg-gradient-to-b from-ivory via-ivoryDeep to-ivory"
            style={{ clipPath: 'url(#heartClip)', opacity: revealed ? 1 : 0, transition: 'opacity 0.6s ease' }}
          />

          <svg
            viewBox="0 0 1 1"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            style={{ opacity: revealed ? 1 : 0, transition: 'opacity 0.8s ease 0.2s' }}
            aria-hidden="true"
          >
            <path d={HEART_D} fill="none" stroke="#B8944F" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 2 }} />
            <path
              d={HEART_D}
              fill="none"
              stroke="#B8944F"
              strokeDasharray="0.012 0.02"
              transform="translate(0.5 0.5) scale(0.9) translate(-0.5 -0.5)"
              style={{ strokeWidth: 1, vectorEffect: 'non-scaling-stroke' }}
            />
          </svg>

          <motion.div
            className="absolute inset-0 flex flex-col items-center justify-center px-6 pb-[14%] pt-[12%] text-center"
            variants={listVariants}
            initial="hidden"
            animate={revealed ? 'show' : 'hidden'}
          >
            <motion.span
              variants={itemVariants}
              className="flex items-center gap-1 font-heading text-[clamp(0.52rem,1.15svh,0.62rem)] font-semibold uppercase tracking-[0.14em] text-goldDark"
            >
              <span className="h-px w-3 bg-gold" />
              {r.weekday}
              <span className="h-px w-3 bg-gold" />
            </motion.span>
            <motion.span
              variants={dayVariants}
              className="font-heading text-[clamp(2.4rem,8svh,3.6rem)] font-semibold leading-none text-midnight"
            >
              {r.day}
            </motion.span>
            <motion.span
              variants={itemVariants}
              className="mt-0.5 font-heading text-[clamp(0.54rem,1.2svh,0.66rem)] font-semibold uppercase tracking-[0.12em] text-goldDark"
            >
              {r.monthYear}
            </motion.span>
          </motion.div>

          {revealed &&
            !reduced &&
            SPARKLES.map((sp, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                className="pointer-events-none absolute text-sm text-goldLight"
                style={{ top: sp.top, left: sp.left }}
                animate={{ opacity: [0.25, 1, 0.25], scale: [0.7, 1.2, 0.7] }}
                transition={{ duration: 2.6, repeat: Infinity, delay: sp.d }}
              >
                ✦
              </motion.span>
            ))}

          <motion.canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full"
            style={{
              touchAction: 'none',
              clipPath: 'url(#heartClip)',
              pointerEvents: revealed ? 'none' : 'auto',
            }}
            animate={{ opacity: revealed ? 0 : 1 }}
            transition={{ duration: 0.6 }}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            aria-label={r.hint}
          />

          {!revealed && (
            <motion.div
              className="pointer-events-none absolute inset-x-0 top-[40%] flex flex-col items-center text-ivory drop-shadow"
              animate={reduced ? { opacity: 0.85 } : { opacity: [0.55, 1, 0.55] }}
              transition={{ duration: 2, repeat: Infinity }}
              aria-hidden="true"
            >
              <Hand size={20} />
            </motion.div>
          )}
        </div>

        <p className="sr-only" aria-live="polite">
          {revealed ? `${r.weekday}, ${r.day} ${r.monthYear}` : ''}
        </p>

        {!revealed && (
          <div className="mt-2 flex flex-col items-center">
            <p className="font-body text-[clamp(0.88rem,1.95svh,1.04rem)] italic text-ivory/90">{r.hint}</p>
            <button type="button" className="luxury-btn mt-3" onClick={reveal}>
              {r.tapToReveal}
            </button>
          </div>
        )}

        {revealed && (
          <motion.div
            className="mt-3 flex w-full flex-col items-center"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: reduced ? 0 : 0.7 }}
          >
            <div className="flex w-full items-center gap-2 px-1">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-goldLight/75" />
              <p className="max-w-[210px] text-center font-heading text-[clamp(0.56rem,1.2svh,0.65rem)] font-semibold uppercase tracking-[0.12em] text-goldLight">
                {r.countdownIntro}
              </p>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-goldLight/75" />
            </div>
            <div className="mt-2">
              <Countdown targetISO={r.dateISO} labels={r.labels} doneText={r.todayIsTheDay} dark />
            </div>
            <p className="mt-2.5 inline-flex items-center gap-1.5 font-heading text-[clamp(0.7rem,1.5svh,0.8rem)] font-semibold tracking-[0.1em] text-goldLight">
              <Clock size={13} aria-hidden="true" />
              {r.time}
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
