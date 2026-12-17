import React, { useId } from 'react';
import { useReducedMotion } from 'motion/react';

interface DevOrbitLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  animated?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { icon: 30, text: 'text-[1.25rem]', gap: 'gap-2.5' },
  md: { icon: 38, text: 'text-[1.55rem]', gap: 'gap-3' },
  lg: { icon: 48, text: 'text-[1.95rem]', gap: 'gap-3.5' },
};

/**
 * Moving Dev Orbit orbit-and-lightning brand mark and condensed wordmark.
 * Features a live orbiting satellite and kinetic energy sweep along the tilted
 * elliptical ring around the lightning core, automatically paused when the
 * visitor enables prefers-reduced-motion.
 */
export const DevOrbitLogo: React.FC<DevOrbitLogoProps> = ({
  size = 'md',
  showWordmark = true,
  animated = true,
  className = '',
}) => {
  const dims = SIZE_MAP[size];
  const prefersReducedMotion = useReducedMotion();
  const shouldAnimate = animated && !prefersReducedMotion;
  const uid = useId().replace(/:/g, '');
  const orbitPathId = `dev-orbit-path-${uid}`;

  return (
    <span
      className={`group/logo inline-flex items-center ${dims.gap} whitespace-nowrap shrink-0 ${className}`}
    >
      <svg
        width={dims.icon}
        height={dims.icon}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 overflow-visible"
      >
        <defs>
          {/* Exact tilted elliptical orbit path for true orbital motion */}
          <path
            id={orbitPathId}
            d="M 44.5 24 A 20.5 10.2 0 1 1 3.5 24 A 20.5 10.2 0 1 1 44.5 24"
          />
        </defs>

        {/* Subtle inner structural compass ring */}
        <circle cx="24" cy="24" r="14" stroke="#0A0B09" strokeOpacity="0.18" strokeWidth="1.2" />

        {/* Back orbital half + animated lime trace */}
        <g transform="rotate(-28 24 24)">
          <ellipse
            cx="24"
            cy="24"
            rx="20.5"
            ry="10.2"
            stroke="#0A0B09"
            strokeOpacity="0.88"
            strokeWidth="2.2"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="20.5"
            ry="10.2"
            stroke="#46B800"
            strokeWidth="2.4"
            strokeDasharray="24 78"
            strokeLinecap="butt"
            className={shouldAnimate ? 'logo-orbit-trace' : undefined}
          />
        </g>

        {/* Crisp Dev Orbit lightning bolt intersecting the orbital core */}
        <path
          d="M27.6 7.5L14.8 25.4H23.2L19.9 40.5L33.4 21.8H24.9L27.6 7.5Z"
          fill="#75FF00"
          stroke="#0A0B09"
          strokeWidth="1.75"
          strokeLinejoin="miter"
          className="transition-transform duration-200 group-hover/logo:scale-105 origin-center"
        />

        {/* Front half of orbital ellipse passing cleanly across the lower bolt for true depth */}
        <g transform="rotate(-28 24 24)">
          <path
            d="M 3.5 24 A 20.5 10.2 0 0 0 44.5 24"
            stroke="#0A0B09"
            strokeOpacity="0.95"
            strokeWidth="2.2"
          />
          {/* Live orbiting satellite traveling continuously along the tilted ellipse */}
          {shouldAnimate ? (
            <circle r="3" fill="#75FF00" stroke="#0A0B09" strokeWidth="1.2">
              <animateMotion dur="4.2s" repeatCount="indefinite" rotate="auto">
                <mpath href={`#${orbitPathId}`} />
              </animateMotion>
            </circle>
          ) : (
            <circle cx="42" cy="24" r="3" fill="#75FF00" stroke="#0A0B09" strokeWidth="1.2" />
          )}
        </g>
      </svg>

      {showWordmark && (
        <span
          className={`font-display font-extrabold uppercase tracking-[0.04em] leading-none text-[#0A0B09] ${dims.text}`}
        >
          DEV <span className="text-[#2C7A00]">ORBIT</span>
        </span>
      )}
    </span>
  );
};
