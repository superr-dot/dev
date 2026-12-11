import React from 'react';
import { motion } from 'motion/react';

const LEARNING_PRINCIPLES = [
  {
    index: '01',
    title: 'Drop the solo grind',
    body: 'Watching tutorials alone creates the illusion of progress. Explaining a rough idea to another student in five minutes is what makes it actually click.',
  },
  {
    index: '02',
    title: 'Borrow other majors’ lenses',
    body: 'A computer science major, a designer, and an economics student looking at the same AI model notice three completely different breakthroughs.',
  },
  {
    index: '03',
    title: 'Momentum beats perfection',
    body: 'Imposter syndrome thrives in silence. Low-stakes demos and weekly curiosity loops turn “I don’t know where to start” into real confidence.',
  },
];

export const WhatIsSection: React.FC = () => {
  return (
    <section
      id="what-is-dev-orbit"
      aria-labelledby="what-is-heading"
      className="relative z-10 border-b border-white/12 scroll-mt-16"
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
              <p className="font-mono text-xs text-[#75FF00] tracking-[0.06em] mb-3">
                02. What it is
              </p>
              <h2
                id="what-is-heading"
                className="font-display font-bold text-white text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] tracking-[-0.01em]"
              >
                What is Dev Orbit?
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <p className="text-xl sm:text-2xl lg:text-[1.75rem] font-medium leading-[1.38] tracking-[-0.015em] text-white max-w-[38ch]">
                A place to ask better questions, exchange ideas, explore new technology, and learn
                alongside other students.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/10">
                <p className="text-base leading-[1.65] text-neutral-300">
                  Most conversations about AI online swing between breathless hype and dense
                  research jargon. On campus, curious students are often figuring things out alone
                  in different departments.
                </p>
                <p className="text-base leading-[1.65] text-neutral-300">
                  Dev Orbit brings those people into the same room—student-led, open to every
                  major, and built around how students actually learn best: together, out loud, and
                  hands-on.
                </p>
              </div>
            </div>
          </div>

          {/* Student learning psychology strip */}
          <div className="pt-10 border-t border-white/12">
            <p className="text-sm font-semibold text-neutral-200 mb-6">
              Why learning in a real community changes everything
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {LEARNING_PRINCIPLES.map((item) => (
                <div
                  key={item.index}
                  className="border border-white/12 bg-[#0A0A0A]/90 p-6 space-y-3"
                >
                  <span className="font-mono text-xs text-[#75FF00] tabular-nums block">
                    {item.index}.
                  </span>
                  <h3 className="font-display font-bold text-2xl text-white leading-tight">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-[1.6] text-neutral-300">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
