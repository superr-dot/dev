import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';

interface ThemeItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  whatItLooksLike: string[];
}

const THEMES: ThemeItem[] = [
  {
    id: 'explore',
    index: '01',
    title: 'Explore',
    subtitle: 'AI and emerging tech',
    description:
      'Break down how new models, tools, and systems actually work—what they do well, where they fail, and what’s worth paying attention to beyond headlines.',
    whatItLooksLike: [
      'Live tool teardowns: testing new releases together instead of skimming hype threads',
      'Plain-English paper read-throughs anyone can follow',
      'Honest discussions about limits, bias, and where AI actually helps',
    ],
  },
  {
    id: 'connect',
    index: '02',
    title: 'Connect',
    subtitle: 'Students across majors and experience levels',
    description:
      'Meet undergrads from computer science, design, biology, economics, policy, and the arts. Good technical conversations get sharper when different backgrounds are in the room.',
    whatItLooksLike: [
      'Cross-major curiosity mixers with zero resume flexing',
      'Study and build partners matched by what you want to learn next',
      'A place to ask basic questions without feeling behind',
    ],
  },
  {
    id: 'create',
    index: '03',
    title: 'Create',
    subtitle: 'Ideas, experiments, and projects',
    description:
      'Turn questions into small prototypes, weekend builds, and shared studies. You don’t need a startup pitch—just something you want to test with other people.',
    whatItLooksLike: [
      'Low-pressure weekend micro-builds focused on shipping one real idea',
      'Open demo nights where half-finished experiments are celebrated',
      'Small student teams collaborating across code, design, and research',
    ],
  },
];

export const ThemesSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>('explore');

  return (
    <section
      id="themes"
      aria-labelledby="themes-heading"
      className="relative z-10 border-b border-white/12 bg-[#080808]/92 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-white/14">
            <div>
              <p className="font-mono text-xs text-[#75FF00] tracking-[0.06em] mb-3">
                03. How we spend our time
              </p>
              <h2
                id="themes-heading"
                className="font-display font-bold text-white text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] tracking-[-0.01em]"
              >
                Three simple ways in.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-400 max-w-[40ch]">
              Select any pillar to see what sessions and builds look like inside Dev Orbit.
            </p>
          </div>

          <ol className="divide-y divide-white/12">
            {THEMES.map((theme) => {
              const isExpanded = expandedId === theme.id;
              return (
                <li key={theme.id} className="py-7 sm:py-9">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={`theme-panel-${theme.id}`}
                    onClick={() => setExpandedId(isExpanded ? '' : theme.id)}
                    className="w-full text-left grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline group cursor-pointer"
                  >
                    <div className="md:col-span-2 flex items-center justify-between md:justify-start gap-3">
                      <span className="font-mono text-sm text-[#75FF00] tabular-nums">
                        {theme.index}.
                      </span>
                      <span className="md:hidden inline-flex items-center justify-center w-8 h-8 border border-white/15 text-neutral-300">
                        {isExpanded ? (
                          <Minus className="w-4 h-4 text-[#75FF00]" aria-hidden="true" />
                        ) : (
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                    </div>

                    <div className="md:col-span-4 space-y-1.5">
                      <h3
                        className={`font-display font-extrabold text-4xl sm:text-5xl leading-[0.95] tracking-[-0.01em] transition-colors ${
                          isExpanded ? 'text-[#75FF00]' : 'text-white group-hover:text-[#75FF00]'
                        }`}
                      >
                        {theme.title}
                      </h3>
                      <p className="text-sm font-medium text-neutral-400">{theme.subtitle}</p>
                    </div>

                    <div className="md:col-span-5">
                      <p className="text-base leading-[1.65] text-neutral-300 max-w-[54ch]">
                        {theme.description}
                      </p>
                    </div>

                    <div className="hidden md:flex md:col-span-1 justify-end self-center">
                      <span
                        className={`inline-flex items-center justify-center w-9 h-9 border transition-colors ${
                          isExpanded
                            ? 'border-[#75FF00] text-[#75FF00]'
                            : 'border-white/15 text-neutral-400 group-hover:border-white/40 group-hover:text-white'
                        }`}
                        aria-hidden="true"
                      >
                        {isExpanded ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        id={`theme-panel-${theme.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pt-6 md:grid md:grid-cols-12 md:gap-8">
                          <div className="md:col-start-3 md:col-span-10 border-t border-white/10 pt-5">
                            <p className="font-mono text-xs text-neutral-400 mb-3.5">
                              What this looks like in practice
                            </p>
                            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                              {theme.whatItLooksLike.map((point) => (
                                <li
                                  key={point}
                                  className="border border-white/10 bg-[#050505] p-4 text-sm leading-[1.55] text-neutral-200"
                                >
                                  {point}
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ol>
        </motion.div>
      </div>
    </section>
  );
};
