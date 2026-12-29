import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useInvite } from '../../context/LanguageProvider';
import { ASSET } from '../../data/assets';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { Art, BG_CLASS, BG_IMG } from '../ui/Art';
import { GoldDivider } from '../ui/GoldDivider';

function NameColumn({ title, names }: { title: string; names: string[] }) {
  return (
    <div className="min-w-0 flex-1 px-2">
      <h3 className="font-heading text-[clamp(0.6rem,1.35svh,0.72rem)] font-semibold uppercase tracking-[0.14em] text-goldDark">
        {title}
      </h3>
      <ul className="mt-2 space-y-2">
        {names.map((name) => (
          <li
            key={name}
            className="text-balance text-[clamp(0.8rem,1.8svh,0.96rem)] leading-snug text-midnight"
          >
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function FamilySection() {
  const { t } = useInvite();
  const f = t.family;
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  useScrollReveal(ref);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const contentY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [6, -6]);

  return (
    <section ref={ref} id="family" className="screen-section bg-ivory !px-[16%] !py-[14svh]">
      <Art src={ASSET.bgFamily} className={BG_CLASS} imgClassName={BG_IMG} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_62%_60%_at_50%_50%,rgba(247,241,227,0.76)_0%,rgba(247,241,227,0.36)_58%,transparent_84%)]"
      />

      <div className="pointer-events-none absolute bottom-[3%] left-[3%] z-20 aspect-square w-[18%] max-w-[96px]">
        <Art src={ASSET.teddySit} className="h-full w-full" />
      </div>
      <div className="pointer-events-none absolute bottom-[3%] right-[3%] z-20 aspect-square w-[18%] max-w-[96px]">
        <Art src={ASSET.bunnySit} className="h-full w-full" />
      </div>

      <motion.div
        style={{ y: contentY }}
        className="relative z-10 w-full max-w-[330px] text-center"
      >
        <h2
          data-reveal
          className="font-heading text-[clamp(1.1rem,2.5svh,1.35rem)] font-semibold uppercase tracking-[0.14em] text-midnight"
          style={{ visibility: 'hidden' }}
        >
          {f.heading}
        </h2>
        <div data-reveal style={{ visibility: 'hidden' }}>
          <GoldDivider className="my-[clamp(8px,1.6svh,14px)]" />
        </div>
        <p
          data-reveal
          className="font-body text-[clamp(0.92rem,2.05svh,1.12rem)] italic leading-relaxed text-midnight/90"
          style={{ visibility: 'hidden' }}
        >
          {f.note}
        </p>

        <div className="relative mt-[clamp(14px,2.8svh,24px)] flex text-center">
          <span
            data-reveal
            className="absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-transparent via-gold to-transparent"
            style={{ visibility: 'hidden' }}
          />
          <div data-reveal-x="-1" className="flex min-w-0 flex-1" style={{ visibility: 'hidden' }}>
            <NameColumn title={f.maternalTitle} names={f.maternalNames} />
          </div>
          <div data-reveal-x="1" className="flex min-w-0 flex-1" style={{ visibility: 'hidden' }}>
            <NameColumn title={f.paternalTitle} names={f.paternalNames} />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
