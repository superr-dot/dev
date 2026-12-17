import React from 'react';
import { TRENDING_TOPICS } from '../data';

/**
 * Continuous editorial ticker showcasing trending AI & tech topics students
 * are exploring together. Pauses cleanly on hover/focus and stops under reduced motion.
 */
export const TrendingMarquee: React.FC = () => {
  return (
    <div
      className="marquee-container relative z-10 border-b border-[#0A0B09]/12 bg-[#F6F8F4] overflow-hidden py-3.5"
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
                className="inline-flex items-center gap-6 px-3 text-xs sm:text-sm font-medium tracking-[0.02em] text-neutral-700 whitespace-nowrap"
              >
                <span>{topic}</span>
                <span className="text-[#2C7A00] font-mono text-xs" aria-hidden="true">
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
