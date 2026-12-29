import { MotionConfig } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import { GlobalControls } from './components/layout/GlobalControls';
import { MobileShell } from './components/layout/MobileShell';
import { BabyProgressSection } from './components/sections/BabyProgressSection';
import { ClosingSection } from './components/sections/ClosingSection';
import { CoverSection } from './components/sections/CoverSection';
import { EventsSection } from './components/sections/EventsSection';
import { FamilySection } from './components/sections/FamilySection';
import { HeroSection } from './components/sections/HeroSection';
import { ParentsSection } from './components/sections/ParentsSection';
import { RevealSection } from './components/sections/RevealSection';
import { WishesSection } from './components/sections/WishesSection';
import { ParticleCanvas, type ParticleHandle } from './components/ui/ParticleCanvas';
import { AudioProvider, useAudio } from './context/AudioProvider';
import { LanguageProvider } from './context/LanguageProvider';

function InviteExperience() {
  const { startMusic } = useAudio();
  const particles = useRef<ParticleHandle | null>(null);
  const [entered, setEntered] = useState(false);
  const [coverDone, setCoverDone] = useState(false);

  useEffect(() => {
    document.documentElement.style.overflow = coverDone ? '' : 'hidden';
    document.body.style.overflow = coverDone ? '' : 'hidden';
    if (!coverDone) window.scrollTo(0, 0);
    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [coverDone]);

  const coverBurst = useCallback(
    () => particles.current?.burst({ x: 0.5, y: 0.5, count: 50, kinds: ['petal', 'spark', 'star'] }),
    [],
  );
  const shower = useCallback(
    () => particles.current?.burst({ x: 0.5, y: 0, count: 90, kinds: ['petal', 'spark', 'star', 'heart'], shower: true }),
    [],
  );
  const finale = useCallback(
    () => particles.current?.burst({ x: 0.5, y: 0, count: 30, kinds: ['petal', 'spark'], shower: true }),
    [],
  );
  const spark = useCallback((x: number, y: number) => particles.current?.spark(x, y), []);
  const ambient = useCallback((on: boolean) => particles.current?.ambient(on, ['petal', 'spark'], 16), []);

  const onEnter = useCallback(() => {
    window.scrollTo(0, 0);
    setEntered(true);
  }, []);

  const onComplete = useCallback(() => {
    setCoverDone(true);
  }, []);

  return (
    <>
      <ParticleCanvas ref={particles} />
      <GlobalControls />
      {!coverDone && (
        <CoverSection
          onOpenStart={startMusic}
          onBurst={coverBurst}
          onEnter={onEnter}
          onComplete={onComplete}
        />
      )}

      <MobileShell>
        <HeroSection active={entered} onAmbient={ambient} />
        <ParentsSection />
        <BabyProgressSection />
        <FamilySection />
        <RevealSection onShower={shower} onSpark={spark} />
        <EventsSection />
        <WishesSection />
        <ClosingSection onShower={finale} />
      </MobileShell>
    </>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <AudioProvider>
          <InviteExperience />
        </AudioProvider>
      </LanguageProvider>
    </MotionConfig>
  );
}

export default App;
