import React from 'react';

/**
 * Pure GPU-composited ambient orbital backdrop rendered with crisp vector hairlines
 * and slow rotating orbital nodes. Uses zero JS animation loops so main-thread and
 * battery overhead stay effectively zero, and stops cleanly under prefers-reduced-motion.
 */
export const OrbitalBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      data-testid="orbital-background-layer"
      className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none"
    >
      {/* Upper-right sweeping orbital arc */}
      <svg
        viewBox="0 0 700 700"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -top-36 -right-40 w-[520px] h-[520px] sm:w-[700px] sm:h-[700px] opacity-80"
      >
        <g transform="rotate(-24 350 350)">
          <ellipse
            cx="350"
            cy="350"
            rx="310"
            ry="132"
            stroke="#2C7A00"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
          <ellipse
            cx="350"
            cy="350"
            rx="235"
            ry="96"
            stroke="#0A0B09"
            strokeOpacity="0.08"
            strokeWidth="1"
            strokeDasharray="4 14"
          />
        </g>
        <g className="orbit-ring-outer">
          <circle cx="350" cy="48" r="2.75" fill="#75FF00" stroke="#0A0B09" strokeWidth="1" />
          <circle cx="350" cy="48" r="7.5" stroke="#2C7A00" strokeOpacity="0.22" strokeWidth="1" />
        </g>
      </svg>

      {/* Mid-left architectural orbital ellipse */}
      <svg
        viewBox="0 0 640 640"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute top-[42%] -left-52 w-[460px] h-[460px] sm:w-[620px] sm:h-[620px] opacity-75"
      >
        <g transform="rotate(28 320 320)">
          <ellipse
            cx="320"
            cy="320"
            rx="280"
            ry="108"
            stroke="#0A0B09"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
          <ellipse
            cx="320"
            cy="320"
            rx="200"
            ry="76"
            stroke="#2C7A00"
            strokeOpacity="0.12"
            strokeWidth="1"
            strokeDasharray="3 12"
          />
        </g>
        <g className="orbit-ring-secondary">
          <circle cx="570" cy="320" r="2.5" fill="#0A0B09" fillOpacity="0.28" />
          <circle cx="70" cy="320" r="2.5" fill="#75FF00" stroke="#0A0B09" strokeWidth="0.9" />
        </g>
      </svg>

      {/* Lower-right subtle counter-orbit */}
      <svg
        viewBox="0 0 680 680"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="hidden sm:block absolute -bottom-48 -right-32 w-[660px] h-[660px] opacity-75"
      >
        <g transform="rotate(-18 340 340)">
          <ellipse
            cx="340"
            cy="340"
            rx="300"
            ry="120"
            stroke="#2C7A00"
            strokeOpacity="0.12"
            strokeWidth="1"
          />
        </g>
        <g className="orbit-ring-primary">
          <circle cx="340" cy="64" r="2.5" fill="#75FF00" stroke="#0A0B09" strokeWidth="0.9" />
        </g>
      </svg>
    </div>
  );
};
