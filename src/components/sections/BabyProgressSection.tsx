import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useInvite } from '../../context/LanguageProvider';
import { ASSET } from '../../data/assets';
import { useInView } from '../../hooks/useInView';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { Art, BG_CLASS, BG_IMG } from '../ui/Art';
import { Footprints } from '../ui/Decor';
import { GoldDivider } from '../ui/GoldDivider';

export function BabyProgressSection() {
  const { t } = useInvite();
  const p = t.parents;
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);
  const barInView = useInView(barRef, true, 0.5);
  useScrollReveal(ref);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const contentY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [6, -6]);

  return (
    <section ref={ref} id="baby-progress" className="screen-section bg-ivory !px-[16%] !py-[14svh]">
      <Art src={ASSET.bgParents} className={BG_CLASS} imgClassName={BG_IMG} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_58%_54%_at_50%_50%,rgba(247,241,227,0.74)_0%,rgba(247,241,227,0.34)_56%,transparent_84%)]"
      />

      <motion.div
        className="pointer-events-none absolute right-[8%] top-[12%] z-10 aspect-[4/3] w-[24%] max-w-[120px]"
        animate={reduced ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Art src={ASSET.stork} className="h-full w-full" />
      </motion.div>

      <motion.div
        style={{ y: contentY }}
        data-reveal
        className="relative z-20 w-full max-w-[300px] text-center"
      >
        <div className="mx-auto mb-2 flex items-center justify-center">
          <Footprints className="h-10 w-10" />
        </div>
        <h2 className="font-heading text-[clamp(1.3rem,3.2svh,1.65rem)] font-semibold text-midnight">
          {p.babyTitle}
        </h2>
        <p className="mt-1 text-[clamp(0.88rem,1.95svh,1.02rem)] text-midnight/85">{p.babyStatus}</p>

        <GoldDivider className="my-[clamp(10px,2svh,16px)]" />

        <div ref={barRef} className="mx-auto h-2.5 w-full overflow-hidden border border-gold/80 bg-ivory/80">
          <motion.div
            className="h-full w-full origin-left bg-gradient-to-r from-coral via-goldLight to-gold"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: barInView ? p.progress / 100 : 0 }}
            transition={{ duration: 2, ease: 'easeOut' }}
          />
        </div>
        <p className="mt-2 font-heading text-xs font-semibold uppercase tracking-[0.2em] text-goldDark">
          {p.progress}%
        </p>

        <p className="mt-4 font-heading text-[clamp(0.95rem,2.2svh,1.12rem)] font-semibold text-midnight">
          {p.eta}
        </p>
        <p className="mt-1 font-body text-[clamp(0.9rem,2svh,1.05rem)] italic text-midnight/85">
          {p.surprise}
        </p>
      </motion.div>
    </section>
  );
}
