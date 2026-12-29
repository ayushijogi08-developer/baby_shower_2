import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, Heart } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { useInvite } from '../../context/LanguageProvider';
import { ASSET } from '../../data/assets';
import { useInView } from '../../hooks/useInView';
import { Art, BG_CLASS, BG_IMG } from '../ui/Art';
import { KiteFallback, Twinkles } from '../ui/Decor';
import { GoldDivider } from '../ui/GoldDivider';

interface HeroProps {
  active: boolean;
  onAmbient: (on: boolean) => void;
}

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export function HeroSection({ active, onAmbient }: HeroProps) {
  const { t, lang } = useInvite();
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const inView = useInView(ref);
  const live = inView && active;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [5, -5]);

  useEffect(() => {
    onAmbient(live);
  }, [live, onAmbient]);

  const state = (delay: number) =>
    active ? rise(delay) : { initial: { opacity: 0, y: 16 }, animate: { opacity: 0, y: 16 } };

  const scrollUnveilHint = lang === 'mr' ? 'तारीख पाहण्यासाठी खाली स्क्रोल करा' : 'Scroll to unveil the date';

  return (
    <section
      ref={ref}
      id="hero"
      className="screen-section bg-ivory !justify-start !px-[12%] !pb-[20svh] !pt-[7svh]"
      aria-label={t.tagline}
    >
      <Art src={ASSET.bgHero} className={BG_CLASS} imgClassName={BG_IMG} eager />

      {/* Fully soft feathered ivory glow (closest-side ensures zero visible straight edges) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_closest-side_at_50%_44%,rgba(247,241,227,0.72)_0%,rgba(247,241,227,0.28)_58%,transparent_100%)]"
      />

      {/* Outer-margin stars, moon & floating kites */}
      <div className="pointer-events-none absolute inset-0 z-10" aria-hidden="true">
        <Twinkles />
        <motion.div
          className="absolute left-[4%] top-[7%] aspect-square w-[13%] max-w-[64px]"
          animate={reduced ? undefined : { y: [0, -6, 0], rotate: [-2, 2, -2] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Art src={ASSET.moonSoft} className="h-full w-full" eager />
        </motion.div>

        {live &&
          (
            [
              { key: 'pink', fill: '#D98C7A', side: { left: '2%' }, top: '40%' },
              { key: 'blue', fill: '#AFC6D9', side: { right: '2%' }, top: '32%' },
            ] as const
          ).map((b, i) => (
            <motion.div
              key={b.key}
              className="absolute aspect-[6/11] w-[10%] max-w-[50px]"
              style={{ ...b.side, top: b.top }}
              animate={reduced ? undefined : { y: [0, -14, 0], rotate: [-3, 3, -3] }}
              transition={{ duration: 6 + i * 1.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.8 }}
            >
              <Art
                src={ASSET.balloons[b.key]}
                className="absolute inset-0"
                fallback={<KiteFallback color={b.fill} className="h-full w-full" />}
              />
            </motion.div>
          ))}
      </div>

      {/* Evenly distributed flex stack spanning ~7svh to ~80svh */}
      <motion.div
        style={{ y: contentY }}
        className="relative z-20 flex h-full w-full max-w-[348px] flex-col items-center justify-between text-center text-midnight"
      >
        {/* Monogram logo (~34% of screen width) */}
        <motion.div
          {...state(0.1)}
          className="relative flex h-[clamp(56px,10svh,88px)] w-[34vw] max-w-[165px] shrink-0 items-center justify-center"
        >
          <Art
            src={ASSET.monogram}
            className="h-full w-full"
            imgClassName="h-full w-full object-contain"
            eager
          />
        </motion.div>

        <motion.p
          {...state(0.4)}
          className="font-heading text-[max(13px,1.7svh)] font-bold uppercase tracking-[0.16em] text-[#6F5420]"
        >
          {t.eyebrow}
        </motion.p>

        {/* Couple (~34% of screen height) with fully soft radial halo */}
        <motion.div
          {...state(0.65)}
          className="relative mx-auto flex h-[34svh] min-h-[160px] max-h-[300px] w-full shrink-0 items-center justify-center"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[min(72vw,310px)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle_closest-side,rgba(213,184,122,0.34)_0%,rgba(184,148,79,0.12)_52%,transparent_100%)]"
          />

          <div className="relative z-10 h-full w-[82%]">
            <Art
              src={ASSET.couple}
              className="h-full w-full"
              imgClassName="h-full w-full object-contain object-center"
              fallback={
                <div className="flex h-full w-full items-center justify-center">
                  <Heart size={56} className="fill-coral/40 text-coral" />
                </div>
              }
              eager
            />
          </div>
        </motion.div>

        <motion.h1 {...state(0.95)} className="relative z-20 w-full leading-none">
          <span className="script-name block whitespace-nowrap text-[clamp(1.85rem,5svh,2.8rem)] text-goldDark">
            {t.father} &amp; {t.mother}
          </span>
          <span className="sr-only"> {t.surname}</span>
        </motion.h1>

        <motion.p
          {...state(1.15)}
          className="font-body text-[clamp(0.84rem,1.85svh,1.05rem)] italic text-midnight/90"
        >
          {t.expecting}
        </motion.p>

        <motion.div {...state(1.3)} className="w-full px-6">
          <GoldDivider />
        </motion.div>

        <motion.p
          {...state(1.4)}
          className="font-heading text-[clamp(0.75rem,1.6svh,0.88rem)] font-semibold uppercase tracking-[0.16em] text-midnight"
        >
          {t.tagline}
        </motion.p>

        <motion.div
          className="flex flex-col items-center text-[#6F5420]"
          animate={reduced ? { opacity: active ? 0.95 : 0 } : { y: [0, 4, 0], opacity: active ? 1 : 0 }}
          transition={{ y: { duration: 1.8, repeat: Infinity }, opacity: { duration: 0.6, delay: 1.7 } }}
          aria-hidden="true"
        >
          <span className="font-heading text-[max(13px,1.55svh)] font-bold uppercase tracking-[0.14em]">
            {scrollUnveilHint}
          </span>
          <ChevronDown size={15} className="mt-0.5" />
        </motion.div>
      </motion.div>

      <div
        className="pointer-events-none absolute bottom-[3%] left-[4%] z-20 aspect-square w-12 sm:w-16"
        aria-hidden="true"
      >
        <Art src={ASSET.teddySit} className="h-full w-full" />
      </div>
      <div
        className="pointer-events-none absolute bottom-[3%] right-[4%] z-20 aspect-[4/3] w-14 sm:w-18"
        aria-hidden="true"
      >
        <Art src={ASSET.stork} className="h-full w-full" />
      </div>
    </section>
  );
}
