import { motion, useReducedMotion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { useRef, useState } from 'react';
import { useInvite } from '../../context/LanguageProvider';
import { ASSET } from '../../data/assets';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { Art, BG_CLASS, BG_IMG } from '../ui/Art';
import { GoldDivider } from '../ui/GoldDivider';

export function WishesSection() {
  const { t } = useInvite();
  const w = t.wishes;
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement | null>(null);
  const [burst, setBurst] = useState(0);
  useScrollReveal(ref);

  const href = `https://wa.me/${t.rsvp.phone}?text=${encodeURIComponent(w.message)}`;

  return (
    <section ref={ref} id="wishes" className="screen-section bg-ivory !px-[16%] !py-[14svh]">
      <Art src={ASSET.bgWishes} className={BG_CLASS} imgClassName={BG_IMG} />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_60%_56%_at_50%_50%,rgba(247,241,227,0.74)_0%,rgba(247,241,227,0.34)_56%,transparent_84%)]"
      />

      <div
        data-reveal
        className="relative z-10 w-full max-w-[310px] text-center text-midnight"
        style={{ visibility: 'hidden' }}
      >
        <div className="mx-auto mb-2 aspect-[4/3] w-[54%] max-w-[175px]">
          <Art
            src={ASSET.babySleeping}
            className="h-full w-full"
            fallback={<Heart className="mx-auto text-coral" size={34} aria-hidden="true" />}
          />
        </div>
        <h2 className="font-heading text-[clamp(1.25rem,3svh,1.55rem)] font-semibold leading-snug text-midnight">
          {w.heading}
        </h2>
        <GoldDivider className="my-3" />
        <p className="font-body text-[clamp(0.95rem,2.1svh,1.15rem)] italic leading-relaxed text-midnight/90">
          {w.text}
        </p>

        <div className="relative mt-6 flex justify-center">
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-btn luxury-btn-primary"
            onClick={() => setBurst((n) => n + 1)}
          >
            <Heart size={15} aria-hidden="true" />
            {w.button}
          </a>
          {burst > 0 &&
            !reduced &&
            [0, 1, 2, 3, 4].map((i) => (
              <motion.span
                key={`${burst}-${i}`}
                aria-hidden="true"
                className="pointer-events-none absolute top-0 text-coral"
                style={{ left: `${30 + i * 10}%` }}
                initial={{ opacity: 1, y: 0, scale: 0.7 }}
                animate={{ opacity: 0, y: -70 - i * 6, scale: 1.1 }}
                transition={{ duration: 1.1, delay: i * 0.12, ease: 'easeOut' }}
              >
                <Heart size={14} className="fill-coral" />
              </motion.span>
            ))}
        </div>
      </div>
    </section>
  );
}
