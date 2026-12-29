import { motion, useReducedMotion } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useInvite } from '../../context/LanguageProvider';
import { ASSET, type BalloonColor } from '../../data/assets';
import { Art, BG_CLASS, BG_IMG } from '../ui/Art';
import { CornerOrnaments } from '../ui/CornerOrnaments';
import { CloudArt, KiteFallback, Twinkles } from '../ui/Decor';

type Phase = 'idle' | 'wiggle' | 'lid' | 'pop' | 'enter' | 'done';
const ORDER: Phase[] = ['idle', 'wiggle', 'lid', 'pop', 'enter', 'done'];
const EASE = [0.22, 1, 0.36, 1] as const;

const FLOATING_KITES: { color: BalloonColor; fill: string; x: number; sway: number; delay: number }[] = [
  { color: 'pink', fill: '#D98C7A', x: -70, sway: 18, delay: 0 },
  { color: 'blue', fill: '#AFC6D9', x: 60, sway: -16, delay: 0.1 },
  { color: 'yellow', fill: '#D5B87A', x: -20, sway: 14, delay: 0.2 },
  { color: 'mint', fill: '#9DB09A', x: 90, sway: -12, delay: 0.3 },
  { color: 'lilac', fill: '#AFC6D9', x: -100, sway: 12, delay: 0.4 },
];

interface CoverProps {
  onOpenStart: () => void;
  onBurst: () => void;
  onEnter: () => void;
  onComplete: () => void;
}

export function CoverSection({ onOpenStart, onBurst, onEnter, onComplete }: CoverProps) {
  const { t } = useInvite();
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<Phase>('idle');
  const timers = useRef<number[]>([]);
  const reached = (p: Phase) => ORDER.indexOf(phase) >= ORDER.indexOf(p);

  useEffect(
    () => () => {
      timers.current.forEach((id) => window.clearTimeout(id));
    },
    [],
  );

  const at = useCallback((ms: number, fn: () => void) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  const open = useCallback(() => {
    if (phase !== 'idle') return;
    onOpenStart();
    if (reduced) {
      setPhase('enter');
      onEnter();
      at(500, () => {
        setPhase('done');
        onComplete();
      });
      return;
    }
    setPhase('wiggle');
    at(500, () => setPhase('lid'));
    at(1100, () => setPhase('pop'));
    at(1300, onBurst);
    at(2700, () => {
      setPhase('enter');
      onEnter();
    });
    at(3800, () => {
      setPhase('done');
      onComplete();
    });
  }, [phase, reduced, onOpenStart, onBurst, onEnter, onComplete, at]);

  return (
    <motion.div
      className="fixed inset-0 z-40 overflow-hidden bg-midnight"
      animate={{ opacity: reached('enter') ? 0 : 1 }}
      transition={{ duration: 1, delay: reached('enter') ? 0.1 : 0 }}
      style={{ pointerEvents: reached('enter') ? 'none' : 'auto' }}
    >
      <Art src={ASSET.bgCover} className={BG_CLASS} imgClassName={BG_IMG} eager />
      <Twinkles />

      <div className="pointer-events-none absolute left-5 top-5 h-14 w-14 opacity-90 sm:left-10 sm:top-8 sm:h-16 sm:w-16">
        <Art src={ASSET.moonSoft} className="h-full w-full" />
      </div>
      <CloudArt src={ASSET.cloud1} className="absolute -left-8 bottom-[3%] aspect-[8/5] w-[50%] opacity-55 md:w-[18%]" />
      <CloudArt src={ASSET.cloud2} className="absolute -right-10 bottom-[1%] aspect-[8/5] w-[54%] opacity-50 md:w-[20%]" />

      <motion.div
        className="relative z-10 flex h-full w-full flex-col items-center justify-center px-4 pb-4 pt-12"
        animate={reached('enter') ? { scale: 1.55, opacity: 0 } : { scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
      >
        <button
          type="button"
          onClick={open}
          aria-label={t.ui.tapToOpen}
          className="relative focus:outline-none"
          style={{ perspective: '1400px' }}
        >
          {/* Upright 3:4 hardcover storybook */}
          <motion.div
            className="relative aspect-[3/4] w-[min(85vw,calc(72svh*0.75))] max-w-[400px] md:w-[min(80vw,calc(78svh*0.75))]"
            animate={
              phase === 'wiggle' && !reduced
                ? { rotate: [0, -2.2, 2, -1.2, 0] }
                : { rotate: 0 }
            }
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-3 -bottom-5 top-4 rounded-r-lg bg-[#050914]/75 blur-xl"
            />
            <div
              aria-hidden="true"
              className="gilded-edges-right absolute bottom-2 right-0 top-2 w-2.5 rounded-r-[3px]"
            />
            <div
              aria-hidden="true"
              className="gilded-edges-bottom absolute bottom-0 left-3 right-1 h-2.5 rounded-b-[3px]"
            />

            {/* Inside ivory pop-up page: solid opaque ivory, centered title + 90% cradle */}
            <div className="storybook-page absolute inset-y-1 left-2 right-2.5 flex flex-col items-center justify-center overflow-hidden rounded-r-[4px] !bg-[#F7F1E3] px-1.5 py-2">
              <CornerOrnaments inset="inset-2" />

              <div className="relative z-10 flex w-full flex-col items-center justify-center">
                <p className="mb-1.5 font-heading text-[clamp(22px,6.5vw,34px)] font-semibold leading-tight tracking-[0.06em] text-[#6F5420]">
                  {t.ui.youAreInvited}
                </p>

                <div
                  className="relative flex h-[min(56svh,356px)] max-h-[62svh] w-[90%] items-center justify-center"
                  style={{ perspective: '900px' }}
                >
                  <motion.div
                    className="relative h-full w-full"
                    style={{ transformOrigin: 'bottom center' }}
                    initial={{ rotateX: 86, opacity: 0, scale: 0.9 }}
                    animate={
                      reached('pop')
                        ? { rotateX: 0, opacity: 1, scale: 1 }
                        : { rotateX: 86, opacity: 0, scale: 0.9 }
                    }
                    transition={{ duration: 0.9, ease: [0.34, 1.35, 0.64, 1] }}
                  >
                    <Art
                      src={ASSET.teddyPeek}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-contain"
                      eager
                    />
                  </motion.div>
                </div>
              </div>

              {reached('pop') &&
                !reduced &&
                FLOATING_KITES.map((b, idx) => (
                  <motion.div
                    key={b.color}
                    className="pointer-events-none absolute top-[45%] z-30 aspect-[6/11] w-[16%]"
                    style={idx % 2 === 0 ? { left: '2%' } : { right: '2%' }}
                    initial={{ y: 0, x: 0, scale: 0.5, opacity: 0 }}
                    animate={{ y: '-115vh', x: [0, b.sway, -b.sway * 0.5, 0], scale: 1, opacity: 1 }}
                    transition={{ duration: 2.6, delay: b.delay, ease: 'easeOut' }}
                  >
                    <Art
                      src={ASSET.balloons[b.color]}
                      className="absolute inset-0"
                      fallback={<KiteFallback color={b.fill} className="h-full w-full" />}
                    />
                  </motion.div>
                ))}
            </div>

            {/* Swinging hardcover front */}
            <motion.div
              className="absolute inset-y-0 left-0 right-2 rounded-r-[6px] rounded-l-[3px]"
              style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
              animate={reached('lid') ? { rotateY: -150 } : { rotateY: 0 }}
              transition={{ duration: 1.0, ease: EASE }}
            >
              <div
                className="book-linen absolute inset-0 overflow-hidden rounded-r-[6px] rounded-l-[3px] shadow-[0_18px_36px_rgba(5,9,20,0.65)]"
                style={{ backfaceVisibility: 'hidden' }}
              >
                {/* Single soft diagonal gradient sweep */}
                <div aria-hidden="true" className="gold-sweep pointer-events-none absolute inset-0" />

                {/* Left spine with hinge crease and raised bands */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-[#0B1429]/85 via-[#1C305C]/45 to-transparent"
                >
                  <div className="absolute inset-y-0 right-0 w-px bg-black/45" />
                  {[18, 38, 62, 82].map((pct) => (
                    <div
                      key={pct}
                      style={{ top: `${pct}%` }}
                      className="absolute inset-x-0 h-[3px] bg-gradient-to-r from-goldDark/50 via-goldLight/60 to-transparent"
                    />
                  ))}
                </div>

                {/* Double gold border + corner ornaments */}
                <div className="pointer-events-none absolute inset-3 left-7 border border-gold/80" />
                <CornerOrnaments inset="inset-[18px] left-[34px]" />

                {/* Center cover typography */}
                <div className="relative flex h-full flex-col items-center justify-center pl-6 pr-3 text-center">
                  {/* Monogram artwork (already contains A & R) */}
                  <div className="relative flex h-[clamp(82px,14svh,112px)] w-[clamp(96px,18vw,132px)] items-center justify-center">
                    <Art src={ASSET.monogram} className="h-full w-full" imgClassName="h-full w-full object-contain" eager />
                  </div>

                  <h1 className="script-name mt-3 whitespace-nowrap text-[clamp(1.85rem,5.2svh,2.8rem)] text-goldLight drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]">
                    {t.father} &amp; {t.mother}
                  </h1>

                  <div className="my-2.5 h-px w-24 bg-gradient-to-r from-transparent via-gold/80 to-transparent" />

                  <p className="font-heading text-[clamp(0.65rem,1.5svh,0.8rem)] uppercase tracking-[0.18em] text-ivory/95">
                    {t.tagline}
                  </p>
                </div>
              </div>

              <div
                className="storybook-page absolute inset-0 rounded-l-[6px] rounded-r-[3px]"
                style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
              >
                <CornerOrnaments inset="inset-3" />
              </div>
            </motion.div>
          </motion.div>
        </button>

        <motion.p
          className="mt-4 font-heading text-[clamp(0.68rem,1.5svh,0.82rem)] uppercase tracking-[0.26em] text-goldLight"
          animate={
            phase !== 'idle'
              ? { opacity: 0 }
              : reduced
                ? { opacity: 0.9 }
                : { opacity: [0.55, 1, 0.55] }
          }
          transition={
            phase !== 'idle'
              ? { duration: 0.35 }
              : { duration: 2.2, repeat: Infinity, ease: 'easeInOut' }
          }
        >
          {t.ui.tapToOpen}
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
