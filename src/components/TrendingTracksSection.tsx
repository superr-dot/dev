import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';

interface TrendingTrack {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  exampleBuild: string;
  span: 'wide' | 'narrow';
}

const TRENDING_TRACKS: TrendingTrack[] = [
  {
    id: 'agents',
    index: '01',
    title: 'AI Agents & Tool Use',
    tagline: 'Move past single prompts into software that plans and acts.',
    description:
      'Break down how modern agents call APIs, inspect files, verify outputs, and fail in real environments—then build small, reliable workflows together.',
    exampleBuild: 'Example session: Live teardown of a multi-step research assistant',
    span: 'wide',
  },
  {
    id: 'open-models',
    index: '02',
    title: 'Open-Weight & Local Models',
    tagline: 'Understand what happens under the hood on your own laptop.',
    description:
      'Run quantized models locally, compare reasoning traces, and see how fine-tuning and retrieval actually behave without black-box mystery.',
    exampleBuild: 'Example session: Running fast local models on student hardware',
    span: 'narrow',
  },
  {
    id: 'interfaces',
    index: '03',
    title: 'Human-Centered AI Design',
    tagline: 'Not every product should be a chat window.',
    description:
      'Pair designers and engineers to rethink interfaces, latency, trust, and creative workflows—exploring how tools feel when real people use them.',
    exampleBuild: 'Example session: Redesigning a clunky prompt box into a tactile canvas',
    span: 'narrow',
  },
  {
    id: 'cross-major',
    index: '04',
    title: 'AI Across Every Discipline',
    tagline: 'Where technology meets biology, policy, media, and campus life.',
    description:
      'The most interesting problems live outside CS departments. Explore real applications and sharp ethical questions alongside students from every major.',
    exampleBuild: 'Example session: Cross-major roundtable on AI in science, law, and design',
    span: 'wide',
  },
];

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
      className="relative z-10 border-b border-white/12 scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-white/14">
            <div className="max-w-[54ch]">
              <p className="font-mono text-xs text-[#75FF00] tracking-[0.06em] mb-3">
                04. Coming to campus
              </p>
              <h2
                id="trending-heading"
                className="font-display font-bold text-white text-[clamp(2.1rem,3.8vw,3.2rem)] leading-[1.0] tracking-[-0.01em] [text-wrap:balance]"
              >
                What we’re exploring and building next.
              </h2>
            </div>

            <p className="text-sm sm:text-base text-neutral-300 leading-[1.6] max-w-[44ch]">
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
                className={`group relative border border-white/12 bg-[#0B0B0B]/95 p-6 sm:p-8 flex flex-col justify-between gap-6 hover:border-[#75FF00]/60 transition-colors duration-200 ${
                  track.span === 'wide' ? 'lg:col-span-7' : 'lg:col-span-5'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-[#75FF00] tabular-nums">
                      Track {track.index}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectTopicForWaitlist(track.title)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-neutral-400 hover:text-[#75FF00] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Add to my curiosity note</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-white leading-[0.98] tracking-[-0.01em] group-hover:text-[#75FF00] transition-colors">
                      {track.title}
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-neutral-200">
                      {track.tagline}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base leading-[1.65] text-neutral-400 max-w-[54ch]">
                    {track.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <p className="text-xs sm:text-sm text-neutral-300">{track.exampleBuild}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
