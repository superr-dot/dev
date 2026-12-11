import React from 'react';
import { motion } from 'motion/react';

interface AudienceGroup {
  role: string;
  note: string;
}

const AUDIENCE_GROUPS: AudienceGroup[] = [
  {
    role: 'Beginners',
    note: 'You’ve tried a few AI tools or read a few articles and want a clear, welcoming place to learn the fundamentals—no coding background required.',
  },
  {
    role: 'Builders',
    note: 'You like shipping side projects, testing APIs, or writing code, and want peers to trade feedback and build experiments with.',
  },
  {
    role: 'Designers',
    note: 'You think about interfaces, workflows, and how people actually interact with new technology—not just what runs under the hood.',
  },
  {
    role: 'Researchers',
    note: 'You want to dig into papers, evaluation, ethics, policy, or the deeper technical and social questions shaping AI.',
  },
  {
    role: 'Curious students',
    note: 'You’re studying humanities, business, medicine, law, or anything else—and you’re curious how fast-moving tech touches your world.',
  },
];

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
              You don’t need a computer science major, a GitHub portfolio, or prior experience with
              AI. Every person who builds something impressive started by asking a “basic” question
              with people who didn’t make them feel small.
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
