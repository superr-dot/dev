import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { THEMES } from '../data';

export const ThemesSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string>('explore');

  return (
    <section
      id="themes"
      aria-labelledby="themes-heading"
      className="relative z-10 border-b border-[#0A0B09]/12 bg-white scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 border-b border-[#0A0B09]/14">
            <div>
              <p className="font-mono text-xs font-medium text-[#2C7A00] tracking-[0.06em] mb-3">
                03. How we spend our time
              </p>
              <h2
                id="themes-heading"
                className="font-display font-bold text-[#0A0B09] text-[clamp(2rem,3.6vw,3rem)] leading-[1.02] tracking-[-0.01em]"
              >
                Three simple ways in.
              </h2>
            </div>
            <p className="text-sm sm:text-base text-neutral-600 max-w-[40ch]">
              Select any pillar to see what sessions and builds look like inside Dev Orbit.
            </p>
          </div>

          <ol className="divide-y divide-[#0A0B09]/12">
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
                      <span className="font-mono text-sm font-medium text-[#2C7A00] tabular-nums">
                        {theme.index}.
                      </span>
                      <span className="md:hidden inline-flex items-center justify-center w-8 h-8 border border-[#0A0B09]/15 text-neutral-700">
                        {isExpanded ? (
                          <Minus className="w-4 h-4 text-[#0A0B09]" aria-hidden="true" />
                        ) : (
                          <Plus className="w-4 h-4" aria-hidden="true" />
                        )}
                      </span>
                    </div>

                    <div className="md:col-span-4 space-y-1.5">
                      <h3
                        className={`inline-block font-display font-extrabold text-4xl sm:text-5xl leading-[0.95] tracking-[-0.01em] transition-colors ${
                          isExpanded
                            ? 'bg-[#75FF00] text-[#0A0B09] px-2 py-0.5'
                            : 'text-[#0A0B09] group-hover:text-[#2C7A00]'
                        }`}
                      >
                        {theme.title}
                      </h3>
                      <p className="text-sm font-medium text-neutral-600">{theme.subtitle}</p>
                    </div>

                    <div className="md:col-span-5">
                      <p className="text-base leading-[1.65] text-neutral-700 max-w-[54ch]">
                        {theme.description}
                      </p>
                    </div>

                    <div className="hidden md:flex md:col-span-1 justify-end self-center">
                      <span
                        className={`inline-flex items-center justify-center w-9 h-9 border transition-colors ${
                          isExpanded
                            ? 'border-[#0A0B09] bg-[#75FF00] text-[#0A0B09]'
                            : 'border-[#0A0B09]/18 text-neutral-600 group-hover:border-[#0A0B09] group-hover:text-[#0A0B09]'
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
                          <div className="md:col-start-3 md:col-span-10 border-t border-[#0A0B09]/12 pt-5">
                            <p className="font-mono text-xs text-neutral-600 mb-3.5">
                              What this looks like in practice
                            </p>
                            <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                              {theme.whatItLooksLike.map((point) => (
                                <li
                                  key={point}
                                  className="border border-[#0A0B09]/12 bg-[#F6F8F4] p-4 text-sm leading-[1.55] text-neutral-800"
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
