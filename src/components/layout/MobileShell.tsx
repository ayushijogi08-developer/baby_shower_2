import type { ReactNode } from 'react';
import { useInvite } from '../../context/LanguageProvider';

export function MobileShell({ children }: { children: ReactNode }) {
  const { fading } = useInvite();

  return (
    <div className="min-h-dvh w-full bg-midnight text-midnight">
      <main
        className={`w-full transition-opacity duration-200 ${
          fading ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {children}
      </main>
    </div>
  );
}
