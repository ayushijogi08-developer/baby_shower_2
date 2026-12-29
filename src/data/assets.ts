/**
 * Single source of truth for every asset path in /assets/v3.
 */
const base = '/assets/v3';

export const ASSET = {
  // full-screen backgrounds
  bgCover: `${base}/bg-cover.webp`,
  bgHero: `${base}/bg-hero.webp`,
  bgParents: `${base}/bg-parents.webp`,
  bgFamily: `${base}/bg-family.webp`,
  bgReveal: `${base}/bg-reveal.webp`,
  bgEvents: `${base}/bg-events.webp`,
  bgWishes: `${base}/bg-wishes.webp`,
  bgClosing: `${base}/bg-closing.webp`,

  // cover & pop-up book
  giftBox: `${base}/gift-box.webp`,
  giftLid: `${base}/gift-lid.webp`,
  teddyPeek: `${base}/teddy-peek.webp`,

  // characters & illustrations
  monogram: `${base}/monogram.webp`,
  couple: `${base}/couple.webp`,
  momPortrait: `${base}/mom-portrait.webp`,
  dadPortrait: `${base}/dad-portrait.webp`,
  babySleeping: `${base}/baby-sleeping.webp`,
  teddySit: `${base}/teddy-sit.webp`,
  bunnySit: `${base}/bunny-sit.webp`,
  stork: `${base}/stork.webp`,

  // sky & decoration
  moonSoft: `${base}/moon-soft.webp`,
  cloud1: `${base}/cloud-1.webp`,
  cloud2: `${base}/cloud-2.webp`,
  heartFoil: `${base}/heart-foil.webp`,
  divider: `${base}/divider.webp`,

  balloons: {
    pink: `${base}/balloon-pink.webp`,
    blue: `${base}/balloon-blue.webp`,
    yellow: `${base}/balloon-yellow.webp`,
    mint: `${base}/balloon-mint.webp`,
    lilac: `${base}/balloon-lilac.webp`,
  },

  // audio & sharing
  lullaby: `${base}/lullaby.mp3`,
  ogImage: `${base}/og-image.jpg`,
} as const;

export type BalloonColor = keyof typeof ASSET.balloons;

export const CRITICAL_IMAGES: string[] = [
  ASSET.bgCover,
  ASSET.giftBox,
  ASSET.giftLid,
  ASSET.teddyPeek,
  ASSET.bgHero,
  ASSET.couple,
];
