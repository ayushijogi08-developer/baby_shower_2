import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useInvite } from '../../context/LanguageProvider';
import { ASSET } from '../../data/assets';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { Art, BG_CLASS, BG_IMG } from '../ui/Art';
import { GoldDivider } from '../ui/GoldDivider';

interface PortraitProps {
  src: string;
  initial: string;
  name: string;
  role: string;
  facts: string[];
}

function Portrait({ src, initial, name, role, facts }: PortraitProps) {
  return (
    <div className="flex min-w-0 flex-1 flex-col items-center text-center">
      <div
        className="relative h-[clamp(140px,27svh,215px)] w-full max-w-[140px]"
        style={{
          WebkitMaskImage: 'linear-gradient(to bottom, #000 72%, transparent 100%)',
          maskImage: 'linear-gradient(to bottom, #000 72%, transparent 100%)',
        }}
      >
        <Art
          src={src}
          eager
          className="relative h-full w-full"
          imgClassName="h-full w-full object-contain object-bottom"
          fallback={
            <div className="flex h-full w-full items-center justify-center">
              <span className="script-name text-5xl text-goldDark">{initial}</span>
            </div>
          }
        />
      </div>
      <h3 className="script-name mt-1 text-[clamp(1.45rem,3.6svh,1.9rem)] text-goldDark">{name}</h3>
      <p className="font-heading text-[clamp(0.56rem,1.2svh,0.66rem)] font-semibold uppercase tracking-[0.16em] text-midnight/85">
        {role}
      </p>
      <ul className="mt-1.5 w-full space-y-1 px-1">
        {facts.map((f) => (
          <li key={f} className="text-balance text-[clamp(0.72rem,1.55svh,0.85rem)] leading-snug text-midnight">
            {f}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ParentsSection() {
  const { t } = useInvite();
  const p = t.parents;
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  useScrollReveal(ref);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const contentY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [6, -6]);

  return (
    <section ref={ref} id="parents" className="screen-section bg-ivory !px-[18%] !py-[14svh]">
      <Art src={ASSET.bgParents} className={BG_CLASS} imgClassName={BG_IMG} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_60%_62%_at_50%_52%,rgba(247,241,227,0.74)_0%,rgba(247,241,227,0.34)_56%,transparent_84%)]"
      />

      <motion.div style={{ y: contentY }} className="relative z-20 w-full max-w-[300px] text-center">
        <div data-reveal style={{ visibility: 'hidden' }}>
          <h2 className="font-heading text-[clamp(1.2rem,2.9svh,1.55rem)] font-semibold tracking-wide text-midnight">
            {p.heading}
          </h2>
          <p className="mt-0.5 font-body text-[clamp(0.84rem,1.85svh,1rem)] italic text-midnight/80">
            {p.subheading}
          </p>
          <GoldDivider className="my-[clamp(8px,1.5svh,12px)]" />
        </div>

        <div className="mt-2 flex gap-2.5">
          <div data-reveal-x="-1" className="flex min-w-0 flex-1" style={{ visibility: 'hidden' }}>
            <Portrait
              src={ASSET.momPortrait}
              initial={t.mother.charAt(0)}
              name={t.mother}
              role={p.momRole}
              facts={p.momFacts}
            />
          </div>
          <div data-reveal-x="1" className="flex min-w-0 flex-1" style={{ visibility: 'hidden' }}>
            <Portrait
              src={ASSET.dadPortrait}
              initial={t.father.charAt(0)}
              name={t.father}
              role={p.dadRole}
              facts={p.dadFacts}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
