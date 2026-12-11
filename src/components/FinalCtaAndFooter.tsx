import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { DevOrbitLogo } from './DevOrbitLogo';

interface FinalCtaAndFooterProps {
  onJumpToWaitlist: () => void;
  signedUpEmail: string | null;
}

export const FinalCtaAndFooter: React.FC<FinalCtaAndFooterProps> = ({
  onJumpToWaitlist,
  signedUpEmail,
}) => {
  return (
    <>
      <section aria-labelledby="final-cta-heading" className="relative z-10 overflow-hidden bg-[#050505]/95">
        {/* Subtle top orbital arc geometry */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="pointer-events-none select-none w-full h-auto max-h-[140px] opacity-45"
          preserveAspectRatio="none"
        >
          <ellipse
            cx="600"
            cy="220"
            rx="640"
            ry="190"
            stroke="#FFFFFF"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
          <ellipse
            cx="600"
            cy="220"
            rx="480"
            ry="145"
            stroke="#75FF00"
            strokeOpacity="0.38"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
        </svg>

        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-4 pb-20 sm:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-8"
          >
            <div className="max-w-[58ch] space-y-4">
              <p className="font-mono text-xs text-[#75FF00] tracking-[0.06em]">
                06. Next step
              </p>
              <h2
                id="final-cta-heading"
                className="font-display font-extrabold text-white text-[clamp(2.4rem,5vw,4.15rem)] leading-[0.96] tracking-[-0.015em]"
              >
                <span className="block">Curious where this goes?</span>
                <span className="block text-[#75FF00]">Come figure it out together.</span>
              </h2>
              <p className="text-base sm:text-lg text-neutral-300 leading-[1.6]">
                The best time to find your crew is before everyone else catches up. Join the
                waitlist and we’ll reach out when Dev Orbit opens for the first student cohort.
              </p>
            </div>

            <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
              {signedUpEmail ? (
                <div className="flex flex-col items-start lg:items-end gap-3">
                  <p className="inline-flex items-center gap-2 text-sm text-[#75FF00]">
                    <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Signed up as {signedUpEmail}</span>
                  </p>
                  <button
                    type="button"
                    onClick={onJumpToWaitlist}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 border border-white/25 text-white text-base font-semibold hover:border-[#75FF00] hover:text-[#75FF00] active:scale-[0.98] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Return to waitlist form</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={onJumpToWaitlist}
                    className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[48px] px-7 py-3 bg-[#75FF00] text-[#050505] text-base font-semibold tracking-[-0.01em] hover:bg-[#8BFF26] active:scale-[0.98] transition-[background-color,transform] duration-150 cursor-pointer whitespace-nowrap"
                  >
                    <span>Join the waitlist</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                  <p className="text-xs sm:text-sm text-neutral-400">
                    All majors. All skill levels. Curiosity required.
                  </p>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/12 bg-[#050505]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
            <DevOrbitLogo size="sm" />
            <span className="hidden sm:inline text-white/20" aria-hidden="true">
              /
            </span>
            <p className="text-sm text-neutral-400">
              Student-led university AI &amp; technology community
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="#what-is-dev-orbit"
              className="text-sm text-neutral-400 hover:text-white transition-colors whitespace-nowrap"
            >
              What is it
            </a>
            <a
              href="#themes"
              className="text-sm text-neutral-400 hover:text-white transition-colors whitespace-nowrap"
            >
              Themes
            </a>
            <a
              href="#whats-trending"
              className="text-sm text-neutral-400 hover:text-white transition-colors whitespace-nowrap"
            >
              Tracks
            </a>
            <a
              href="#who-should-join"
              className="text-sm text-neutral-400 hover:text-white transition-colors whitespace-nowrap"
            >
              Who joins
            </a>
            <a
              href="#waitlist"
              className="text-sm text-neutral-400 hover:text-white transition-colors whitespace-nowrap"
            >
              Waitlist
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
};
