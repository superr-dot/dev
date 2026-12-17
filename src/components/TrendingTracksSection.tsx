import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { TRENDING_TRACKS } from '../data';

interface TrendingTracksSectionProps {
  onSelectTopicForWaitlist: (topic: string) => void;
}

export const TrendingTracksSection: React.FC<TrendingTracksSectionProps> = ({
  onSelectTopicForWaitlist,
}) => {
  return (
    <section
      id="whats-trending"
      aria-labelledby="trending-heading"
      className="relative z-10 border-b border-[#0A0B09]/12 bg-[#F6F8F4]/90 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#0A0B09]/14">
            <div className="max-w-[54ch]">
              <p className="font-mono text-xs font-medium text-[#2C7A00] tracking-[0.06em] mb-3">
                04. Coming to campus
              </p>
              <h2
                id="trending-heading"
                className="font-display font-bold text-[#0A0B09] text-[clamp(2.1rem,3.8vw,3.2rem)] leading-[1.0] tracking-[-0.01em] [text-wrap:balance]"
              >
                What we’re exploring and building next.
              </h2>
            </div>

            <p className="text-sm sm:text-base text-neutral-700 leading-[1.6] max-w-[44ch]">
              Classrooms move in semesters. AI moves in weeks. Once doors open, Dev Orbit will
              host hands-on tracks built around what is actually happening right now.
            </p>
          </div>

          {/* Asymmetric 12-column editorial bento grid */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5">
            {TRENDING_TRACKS.map((track, idx) => (
              <motion.article
                key={track.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={`group relative border border-[#0A0B09]/12 bg-white p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-[#0A0B09] transition-colors duration-200 ${
                  track.span === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-medium text-[#2C7A00] tabular-nums">
                      Track {track.index}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectTopicForWaitlist(track.title)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-neutral-600 hover:text-[#0A0B09] hover:bg-[#75FF00] px-1.5 py-0.5 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Add to my curiosity note</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-[#0A0B09] leading-[0.98] tracking-[-0.01em] group-hover:text-[#2C7A00] transition-colors">
                      {track.title}
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-neutral-800">
                      {track.tagline}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base leading-[1.65] text-neutral-600 max-w-[54ch]">
                    {track.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#0A0B09]/10">
                  <p className="text-xs sm:text-sm text-neutral-700">{track.exampleBuild}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
