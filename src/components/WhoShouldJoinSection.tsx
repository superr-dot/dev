import React from 'react';
import { motion } from 'motion/react';
import { AUDIENCE_GROUPS } from '../data';

export const WhoShouldJoinSection: React.FC = () => {
  return (
    <section
      id="who-should-join"
      aria-labelledby="who-heading"
      className="relative z-10 border-b border-white/12 bg-[#080808]/92 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          {/* Left column framing */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
            <p className="font-mono text-xs text-[#75FF00] tracking-[0.06em]">
              05. Open by design
            </p>
            <h2
              id="who-heading"
              className="font-display font-bold text-white text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] tracking-[-0.01em]"
            >
              Who should join?
            </h2>
            <p className="text-base leading-[1.65] text-neutral-300">
              You don’t need a computer science degree, a GitHub portfolio, or even to have started
              semester one yet. Whether you are already at a Pakistani university or preparing for
              entrance tests, you belong in the room.
            </p>
          </div>

          {/* Right column structured editorial roster */}
          <div className="lg:col-span-8">
            <ul className="border-t border-white/14 divide-y divide-white/12">
              {AUDIENCE_GROUPS.map((group) => (
                <li
                  key={group.role}
                  className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-6 items-baseline"
                >
                  <h3 className="sm:col-span-4 font-display font-bold text-2xl sm:text-[1.75rem] leading-tight text-white">
                    {group.role}
                  </h3>
                  <p className="sm:col-span-8 text-base leading-[1.6] text-neutral-300">
                    {group.note}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
