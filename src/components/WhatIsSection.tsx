import React from 'react';
import { motion } from 'motion/react';
import { LEARNING_PRINCIPLES } from '../data';

export const WhatIsSection: React.FC = () => {
  return (
    <section
      id="what-is-dev-orbit"
      aria-labelledby="what-is-heading"
      className="relative z-10 border-b border-[#0A0B09]/12 bg-white scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs font-medium text-[#2C7A00] tracking-[0.06em] mb-3">
                02. What it is
              </p>
              <h2
                id="what-is-heading"
                className="font-display font-bold text-[#0A0B09] text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] tracking-[-0.01em]"
              >
                What is Dev Orbit?
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <p className="text-xl sm:text-2xl lg:text-[1.75rem] font-medium leading-[1.38] tracking-[-0.015em] text-[#0A0B09] max-w-[38ch]">
                A place to ask better questions, exchange ideas, explore new technology, and learn
                alongside other students.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#0A0B09]/12">
                <p className="text-base leading-[1.65] text-neutral-700">
                  Most conversations about AI online swing between breathless hype and dense
                  research jargon. Across Pakistan, curious university and entrance students are
                  often figuring things out alone on separate campuses.
                </p>
                <p className="text-base leading-[1.65] text-neutral-700">
                  Dev Orbit brings those people into the same room—student-led, open to every
                  major and pre-university track, and built around how students actually learn
                  best: together, out loud, and hands-on.
                </p>
              </div>
            </div>
          </div>

          {/* Student learning psychology strip */}
          <div className="pt-10 border-t border-[#0A0B09]/12">
            <p className="text-sm font-semibold text-neutral-800 mb-6">
              Why learning in a real community changes everything
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {LEARNING_PRINCIPLES.map((item) => (
                <div
                  key={item.index}
                  className="border border-[#0A0B09]/12 bg-[#F6F8F4] p-6 space-y-3"
                >
                  <span className="font-mono text-xs font-medium text-[#2C7A00] tabular-nums block">
                    {item.index}.
                  </span>
                  <h3 className="font-display font-bold text-2xl text-[#0A0B09] leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-[1.6] text-neutral-700">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
