import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { NAV_LINKS } from '../data';
import { DevOrbitLogo } from './DevOrbitLogo';

interface NavbarProps {
  onJumpToWaitlist: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onJumpToWaitlist }) => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 h-16 bg-white/92 backdrop-blur-sm border-b border-[#0A0B09]/10">
      <div className="max-w-[1200px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#top"
          aria-label="Dev Orbit home"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-[#0A0B09]"
        >
          <DevOrbitLogo size="sm" />
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-neutral-600 hover:text-[#0A0B09] underline-offset-8 hover:underline decoration-[#75FF00] decoration-2 transition-colors whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="shrink-0">
          <button
            type="button"
            onClick={onJumpToWaitlist}
            className="inline-flex items-center justify-center min-h-[40px] px-4 sm:px-5 py-2 bg-[#75FF00] text-[#0A0B09] text-sm font-semibold tracking-[-0.01em] hover:bg-[#64E000] active:scale-[0.98] transition-[background-color,transform] duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            Join the waitlist
          </button>
        </div>
      </div>

      {/* Subtle GPU-composited scroll progress indicator along bottom border */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="h-[2px] w-full bg-[#75FF00] origin-left"
      />
    </header>
  );
};
