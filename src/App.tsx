import { useCallback, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { OrbitalBackground } from './components/OrbitalBackground';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { TrendingMarquee } from './components/TrendingMarquee';
import { WaitlistSection } from './components/WaitlistSection';
import { WhatIsSection } from './components/WhatIsSection';
import { ManifestoBand } from './components/ManifestoBand';
import { ThemesSection } from './components/ThemesSection';
import { TrendingTracksSection } from './components/TrendingTracksSection';
import { WhoShouldJoinSection } from './components/WhoShouldJoinSection';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';

export default function App() {
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const [signedUpEmail, setSignedUpEmail] = useState<string | null>(null);
  const [externalTopic, setExternalTopic] = useState<{ topic: string; nonce: number } | null>(null);

  const handleJumpToWaitlist = useCallback(() => {
    const waitlistEl = document.getElementById('waitlist');
    if (waitlistEl) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      waitlistEl.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
    window.setTimeout(() => {
      nameInputRef.current?.focus({ preventScroll: true });
    }, 350);
  }, []);

  const handleSelectTopicForWaitlist = useCallback(
    (topic: string) => {
      setExternalTopic({ topic, nonce: Date.now() });
      handleJumpToWaitlist();
    },
    [handleJumpToWaitlist]
  );

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen bg-[#050505] bg-orbital-grid text-white flex flex-col">
          <OrbitalBackground />

          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#75FF00] focus:text-[#050505] focus:font-semibold"
          >
            Skip to main content
          </a>

          <Navbar onJumpToWaitlist={handleJumpToWaitlist} />

          <main id="main-content" className="relative z-10 flex-1">
            <HeroSection onJumpToWaitlist={handleJumpToWaitlist} />
            <TrendingMarquee />
            <WaitlistSection
              nameInputRef={nameInputRef}
              externalCuriosityTopic={externalTopic}
              onSignupComplete={(email) => setSignedUpEmail(email)}
            />
            <WhatIsSection />
            <ManifestoBand />
            <ThemesSection />
            <TrendingTracksSection onSelectTopicForWaitlist={handleSelectTopicForWaitlist} />
            <WhoShouldJoinSection />
            <FinalCtaAndFooter
              onJumpToWaitlist={handleJumpToWaitlist}
              signedUpEmail={signedUpEmail}
            />
          </main>
        </div>
      </MotionConfig>
    </ErrorBoundary>
  );
}
