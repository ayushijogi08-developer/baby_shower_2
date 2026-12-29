import { Volume2, VolumeX } from 'lucide-react';
import { useAudio } from '../../context/AudioProvider';
import { useInvite } from '../../context/LanguageProvider';

export function GlobalControls() {
  const { muted, toggleMute } = useAudio();
  const { lang, setLang, t } = useInvite();

  return (
    <div
      className="fixed z-50 flex items-center gap-1.5"
      style={{
        top: 'max(14px, env(safe-area-inset-top))',
        right: 'max(14px, env(safe-area-inset-right))',
      }}
    >
      <button
        type="button"
        onClick={() => setLang(lang === 'en' ? 'mr' : 'en')}
        aria-label={t.ui.language}
        className="flex min-h-[28px] items-center justify-center border border-gold/45 bg-ivory/60 px-2.5 py-1 text-[10px] font-semibold leading-none tracking-widest text-midnight backdrop-blur-sm transition-colors hover:bg-ivory/85"
      >
        {lang === 'en' ? 'मराठी' : 'EN'}
      </button>
      <button
        type="button"
        onClick={toggleMute}
        aria-label={muted ? t.ui.unmute : t.ui.mute}
        className="flex h-7 w-7 items-center justify-center border border-gold/45 bg-ivory/60 text-midnight backdrop-blur-sm transition-colors hover:bg-ivory/85"
      >
        {muted ? <VolumeX className="h-3.5 w-3.5 text-goldDark" /> : <Volume2 className="h-3.5 w-3.5 text-goldDark" />}
      </button>
    </div>
  );
}
