import React from 'react';
import { motion } from 'motion/react';
import { DevOrbitLogo } from './DevOrbitLogo';

/**
 * High-impact editorial manifesto interlude anchoring Dev Orbit's bespoke
 * student-led identity and breaking up section rhythm with strong typographic contrast.
 */
export const ManifestoBand: React.FC = () => {
  return (
    <section
      aria-label="Dev Orbit manifesto"
      className="relative z-10 border-b border-[#0A0B09]/12 bg-[#F6F8F4] overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="border border-[#0A0B09]/14 bg-white p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="space-y-4 max-w-[56ch]">
            <DevOrbitLogo size="md" />
            <p className="font-display font-extrabold text-[#0A0B09] text-[clamp(2.1rem,4.6vw,3.75rem)] leading-[0.95] tracking-[-0.015em] [text-wrap:balance]">
              Not another passive newsletter.{' '}
              <span className="inline-block bg-[#75FF00] text-[#0A0B09] px-2 pt-0.5 pb-1">
                A living student orbit.
              </span>
            </p>
          </div>

          <div className="lg:max-w-[34ch] space-y-3 border-t lg:border-t-0 lg:border-l border-[#0A0B09]/12 pt-5 lg:pt-0 lg:pl-8">
            <p className="text-sm sm:text-base leading-[1.6] text-neutral-700">
              Built by Pakistani university and entrance students who got tired of watching
              technology move from the sidelines while everyone studied it in isolation.
            </p>
            <p className="font-mono text-xs font-medium text-[#2C7A00] tracking-[0.04em]">
              Explore · Connect · Create
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
