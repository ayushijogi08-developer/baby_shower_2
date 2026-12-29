import { motion, useReducedMotion } from 'framer-motion';
import { Share2 } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useInvite } from '../../context/LanguageProvider';
import { ASSET } from '../../data/assets';
import { useInView } from '../../hooks/useInView';
import { Art, BG_CLASS, BG_IMG } from '../ui/Art';
import { CloudArt, KiteFallback, Twinkles } from '../ui/Decor';
import { GoldDivider } from '../ui/GoldDivider';

export function ClosingSection({ onShower }: { onShower: () => void }) {
  const { t } = useInvite();
  const c = t.closing;
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const fired = useRef(false);
  const inView = useInView(ref, false, 0.35);

  useEffect(() => {
    if (inView && !fired.current) {
      fired.current = true;
      onShower();
    }
  }, [inView, onShower]);

  const words = c.line.split(' ');
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(
    `${c.shareMessage}\n${typeof window !== 'undefined' ? window.location.href : ''}`,
  )}`;

  return (
    <section ref={ref} id="closing" className="screen-section bg-midnight !px-[16%] !py-[14svh]">
      <Art src={ASSET.bgClosing} className={BG_CLASS} imgClassName={BG_IMG} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_62%_58%_at_50%_50%,rgba(22,38,74,0.68)_0%,rgba(22,38,74,0.28)_58%,transparent_84%)]"
      />

      <CloudArt src={ASSET.cloud1} className="absolute -left-10 bottom-[3%] aspect-[8/5] w-[48%] opacity-55 md:w-[18%]" />
      <CloudArt src={ASSET.cloud2} className="absolute -right-10 bottom-[8%] aspect-[8/5] w-[46%] opacity-55 md:w-[17%]" />

      {inView && (
        <div className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
          <Twinkles />
          <motion.div
            className="absolute top-[5%] z-20 aspect-[4/3] w-[26%] md:w-[11%]"
            initial={{ x: '-130%' }}
            animate={reduced ? { x: '12%' } : { x: ['-130%', '380%'], y: [0, -8, 0, 8, 0] }}
            transition={{
              x: { duration: 18, repeat: Infinity, repeatDelay: 3, ease: 'linear' },
              y: { duration: 4, repeat: Infinity, ease: 'easeInOut' },
            }}
          >
            <Art src={ASSET.stork} className="absolute inset-0" />
          </motion.div>

          <motion.div
            className="absolute right-[7%] top-[7%] aspect-square w-[16%] md:w-[8%]"
            animate={reduced ? undefined : { opacity: [0.85, 1, 0.85], rotate: [-3, 3, -3] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Art src={ASSET.moonSoft} className="absolute inset-0" />
          </motion.div>

          <motion.div
            className="absolute bottom-[10%] left-[4%] aspect-[6/11] w-[11%] md:w-[5%]"
            animate={reduced ? undefined : { y: [0, -16, 0], rotate: [-3, 3, -3] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <Art
              src={ASSET.balloons.mint}
              className="absolute inset-0"
              fallback={<KiteFallback color="#9DB09A" className="h-full w-full" />}
            />
          </motion.div>

          <motion.div
            className="absolute bottom-[14%] right-[4%] aspect-[6/11] w-[11%] md:w-[5%]"
            animate={reduced ? undefined : { y: [0, -18, 0], rotate: [3, -3, 3] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          >
            <Art
              src={ASSET.balloons.lilac}
              className="absolute inset-0"
              fallback={<KiteFallback color="#AFC6D9" className="h-full w-full" />}
            />
          </motion.div>
        </div>
      )}

      <div className="relative z-20 flex w-full max-w-[310px] flex-col items-center text-center text-ivory">
        <motion.h2
          className="script-name text-[clamp(2.5rem,7svh,3.4rem)] text-goldLight"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        >
          {c.thankYou}
        </motion.h2>

        <GoldDivider className="my-3" />

        <p className="font-body text-[clamp(1rem,2.3svh,1.25rem)] italic leading-snug text-ivory/95">
          {words.map((word, i) => (
            <motion.span
              key={`${word}-${i}`}
              className="mr-[0.3em] inline-block"
              initial={{ opacity: 0, y: 10 }}
              animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.6, delay: reduced ? 0 : 0.6 + i * 0.15 }}
            >
              {word}
            </motion.span>
          ))}
        </p>

        <svg viewBox="0 0 200 40" className="mt-3 h-8 w-40" aria-hidden="true">
          <motion.path
            d="M6 28 C 30 6, 44 38, 62 18 S 92 4, 104 24 S 140 36, 160 14 S 184 18, 194 22"
            fill="none"
            stroke="#D5B87A"
            strokeWidth="1.6"
            strokeLinecap="round"
            pathLength={1}
            strokeDasharray={1}
            initial={{ strokeDashoffset: 1 }}
            animate={{ strokeDashoffset: inView ? 0 : 1 }}
            transition={{ duration: reduced ? 0.2 : 2, delay: reduced ? 0 : 1.4, ease: 'easeInOut' }}
          />
        </svg>

        <motion.p
          className="script-name text-[clamp(1.6rem,3.8svh,2rem)] text-goldLight"
          initial={{ opacity: 0 }}
          animate={{ opacity: inView ? 1 : 0 }}
          transition={{ duration: 0.8, delay: reduced ? 0 : 2.1 }}
        >
          {c.signature}
        </motion.p>

        <a
          href={shareUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="luxury-btn mt-5"
        >
          <Share2 size={15} aria-hidden="true" />
          {c.share}
        </a>

        <p className="mt-4 font-heading text-[0.62rem] uppercase tracking-[0.22em] text-ivory/75">
          {c.madeWithLove}
        </p>
      </div>
    </section>
  );
}
