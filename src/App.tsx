import { useCallback, useEffect, useRef, useState } from 'react';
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
import { AdminDashboard } from './components/AdminDashboard';

function isAdminRouteActive(): boolean {
  if (typeof window === 'undefined') return false;
  const hash = window.location.hash.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  return hash === '#admin' || hash.startsWith('#admin/') || params.get('admin') === '1';
}

export default function App() {
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const [signedUpEmail, setSignedUpEmail] = useState<string | null>(null);
  const [externalTopic, setExternalTopic] = useState<{ topic: string; nonce: number } | null>(null);
  const [showAdmin, setShowAdmin] = useState<boolean>(() => isAdminRouteActive());

  useEffect(() => {
    const syncRoute = () => setShowAdmin(isAdminRouteActive());
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const handleOpenAdmin = useCallback(() => {
    if (window.location.hash !== '#admin') {
      window.history.pushState(null, '', '#admin');
    }
    setShowAdmin(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleExitAdmin = useCallback(() => {
    const url = new URL(window.location.href);
    url.searchParams.delete('admin');
    url.hash = '';
    window.history.pushState(null, '', url.pathname + url.search);
    setShowAdmin(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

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
        {showAdmin ? (
          <AdminDashboard onExitAdmin={handleExitAdmin} />
        ) : (
          <div className="relative min-h-screen bg-white bg-orbital-grid text-[#0A0B09] flex flex-col">
            <OrbitalBackground />

            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#75FF00] focus:text-[#0A0B09] focus:font-semibold"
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
                onOpenAdmin={handleOpenAdmin}
                signedUpEmail={signedUpEmail}
              />
            </main>
          </div>
        )}
      </MotionConfig>
    </ErrorBoundary>
  );
}

