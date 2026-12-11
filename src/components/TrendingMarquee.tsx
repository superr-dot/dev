import React from 'react';

const TRENDING_TOPICS = [
  'AI Agents & Tool Use',
  'Open-Weight Models',
  'Multimodal Systems',
  'Design × Engineering',
  'Weekend Micro-Builds',
  'Local Inference on Laptops',
  'AI Policy & Ethics',
  'Campus Problem Solving',
  'Reasoning & Evaluation',
  'Creative Coding',
];

/**
 * Continuous editorial ticker showcasing trending AI & tech topics students
 * are exploring together. Pauses cleanly on hover/focus and stops under reduced motion.
 */
export const TrendingMarquee: React.FC = () => {
  return (
    <div
      className="marquee-container relative z-10 border-b border-white/12 bg-[#080808]/90 overflow-hidden py-3.5"
      aria-label="Trending topics students explore in Dev Orbit"
    >
      <div className="marquee-track items-center">
        {[0, 1].map((loopIndex) => (
          <div
            key={loopIndex}
            aria-hidden={loopIndex === 1}
            className="flex items-center shrink-0"
          >
            {TRENDING_TOPICS.map((topic) => (
              <span
                key={`${loopIndex}-${topic}`}
                className="inline-flex items-center gap-6 px-3 text-xs sm:text-sm font-medium tracking-[0.02em] text-neutral-300 whitespace-nowrap"
              >
                <span>{topic}</span>
                <span className="text-[#75FF00]/65 font-mono text-xs" aria-hidden="true">
                  /
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
