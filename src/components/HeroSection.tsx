import React from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';
import { DevOrbitLogo } from './DevOrbitLogo';
import { OrbitalGraphic } from './OrbitalGraphic';

interface HeroSectionProps {
  onJumpToWaitlist: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onJumpToWaitlist }) => {
  return (
    <section
      id="top"
      className="relative border-b border-[#0A0B09]/12 overflow-hidden"
      aria-labelledby="hero-heading"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 pt-7 pb-10 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Primary editorial typography and call to action */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mb-6 sm:mb-8 flex items-center gap-4 w-full max-w-[420px]"
            >
              <DevOrbitLogo size="lg" />
              <span className="h-px flex-1 bg-[#0A0B09]/15" aria-hidden="true" />
            </motion.div>

            <motion.h1
              id="hero-heading"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="font-display font-extrabold text-[#0A0B09] text-[clamp(3rem,6.6vw,5.4rem)] leading-[0.94] tracking-[-0.015em]"
            >
              <span className="block">AI is moving fast.</span>
              <span className="inline-block bg-[#75FF00] text-[#0A0B09] px-2.5 pt-0.5 pb-1 mt-1.5">
                Find your people.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 sm:mt-6 text-base sm:text-lg leading-[1.6] text-neutral-800 max-w-[54ch]"
            >
              Dev Orbit is a student-led community across Pakistan to explore AI and technology,
              share what we’re learning, and discover what we can build together.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.13, ease: [0.16, 1, 0.3, 1] }}
              className="mt-2.5 text-sm sm:text-base leading-[1.55] text-neutral-600 max-w-[52ch]"
            >
              Whether you’re already in university or preparing for entrance tests—learning moves
              faster when curious students compare notes in the same room.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 sm:mt-8 flex flex-col items-start gap-3.5 w-full sm:w-auto"
            >
              <button
                type="button"
                onClick={onJumpToWaitlist}
                className="inline-flex items-center justify-center gap-2.5 w-full sm:w-auto min-h-[48px] px-7 py-3 bg-[#75FF00] text-[#0A0B09] text-base font-semibold tracking-[-0.01em] hover:bg-[#64E000] active:scale-[0.98] transition-[background-color,transform] duration-150 cursor-pointer whitespace-nowrap"
              >
                <span>Join the waitlist</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <p className="text-sm text-neutral-600 tracking-[0.01em]">
                All majors. University &amp; entrance students welcome. Curiosity required.
              </p>
            </motion.div>
          </div>

          {/* Restrained interactive orbit-and-lightning visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex items-center justify-center pt-1 lg:pt-0"
          >
            <OrbitalGraphic className="w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[390px]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
