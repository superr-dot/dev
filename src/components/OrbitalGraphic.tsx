import React, { useId, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react';

type PillarKey = 'explore' | 'connect' | 'create';

const PILLAR_NOTES: Record<
  PillarKey,
  { label: string; summary: string; primaryTilt: number; secondaryTilt: number }
> = {
  explore: {
    label: 'Explore',
    summary: 'Live model teardowns & honest tech conversations',
    primaryTilt: -28,
    secondaryTilt: 32,
  },
  connect: {
    label: 'Connect',
    summary: 'Every major in one room—zero gatekeeping',
    primaryTilt: -14,
    secondaryTilt: 46,
  },
  create: {
    label: 'Create',
    summary: 'Weekend builds, prototypes & open demos',
    primaryTilt: -38,
    secondaryTilt: 22,
  },
};

/**
 * Sculptural Moving Dev Orbit Logo Monument.
 * Layers back orbital arcs behind the Dev Orbit lightning bolt and front orbital
 * arcs in front of it, with live orbiting satellites, energy traces, and a subtle
 * scoped hover perspective tilt (disabled under prefers-reduced-motion).
 */
export const OrbitalGraphic: React.FC<{ className?: string }> = ({ className = '' }) => {
  const [activePillar, setActivePillar] = useState<PillarKey>('explore');
  const prefersReducedMotion = useReducedMotion();
  const uid = useId().replace(/:/g, '');
  const primaryPathId = `monument-primary-${uid}`;
  const secondaryPathId = `monument-secondary-${uid}`;

  // Scoped pointer perspective strictly inside the emblem stage
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [8, -8]), {
    stiffness: 180,
    damping: 22,
  });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const activeConfig = PILLAR_NOTES[activePillar];

  return (
    <div
      className={`relative flex flex-col items-center justify-center ${className}`}
      data-testid="hero-orbital-graphic"
    >
      {/* Architectural emblem stage with corner registration hairlines */}
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative w-full max-w-[380px] sm:max-w-[420px] p-3 sm:p-4 [perspective:900px]"
      >
        {/* Minimalist architectural registration corners */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 w-3.5 h-3.5 border-t border-l border-white/30"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 w-3.5 h-3.5 border-t border-r border-white/30"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 w-3.5 h-3.5 border-b border-l border-white/30"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 w-3.5 h-3.5 border-b border-r border-white/30"
        />

        <motion.div
          style={prefersReducedMotion ? undefined : { rotateX, rotateY }}
          className="will-change-transform"
        >
          <svg
            viewBox="0 0 420 420"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="w-full h-auto select-none pointer-events-none overflow-visible"
          >
            <defs>
              <path
                id={primaryPathId}
                d="M 386 210 A 176 74 0 1 1 34 210 A 176 74 0 1 1 386 210"
              />
              <path
                id={secondaryPathId}
                d="M 358 210 A 148 52 0 1 1 62 210 A 148 52 0 1 1 358 210"
              />
            </defs>

            {/* Precision crosshair axes */}
            <line
              x1="210"
              y1="16"
              x2="210"
              y2="404"
              stroke="#FFFFFF"
              strokeOpacity="0.09"
              strokeWidth="1"
            />
            <line
              x1="16"
              y1="210"
              x2="404"
              y2="210"
              stroke="#FFFFFF"
              strokeOpacity="0.09"
              strokeWidth="1"
            />

            {/* Outer rotating degree compass ring */}
            <g className="orbit-ring-outer">
              <circle
                cx="210"
                cy="210"
                r="194"
                stroke="#FFFFFF"
                strokeOpacity="0.1"
                strokeWidth="1"
                strokeDasharray="2 10"
              />
              <line
                x1="210"
                y1="10"
                x2="210"
                y2="22"
                stroke="#75FF00"
                strokeOpacity="0.7"
                strokeWidth="1.5"
              />
              <line
                x1="210"
                y1="398"
                x2="210"
                y2="410"
                stroke="#FFFFFF"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
              <line
                x1="10"
                y1="210"
                x2="22"
                y2="210"
                stroke="#FFFFFF"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
              <line
                x1="398"
                y1="210"
                x2="410"
                y2="210"
                stroke="#75FF00"
                strokeOpacity="0.55"
                strokeWidth="1.2"
              />
            </g>

            {/* Static structural rings */}
            <circle cx="210" cy="210" r="168" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1" />
            <circle
              cx="210"
              cy="210"
              r="116"
              stroke="#FFFFFF"
              strokeOpacity="0.12"
              strokeWidth="1"
              strokeDasharray="3 8"
            />

            {/* BACK LAYER: Secondary & primary back orbital halves (pass BEHIND the lightning core) */}
            <g
              style={{
                transform: `rotate(${activeConfig.secondaryTilt}deg)`,
                transformOrigin: '210px 210px',
                transition: prefersReducedMotion ? 'none' : 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <ellipse
                cx="210"
                cy="210"
                rx="148"
                ry="52"
                stroke="#FFFFFF"
                strokeOpacity="0.24"
                strokeWidth="1.2"
              />
              {!prefersReducedMotion && (
                <circle r="3.5" fill="#FFFFFF" fillOpacity="0.9">
                  <animateMotion dur="9.5s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1">
                    <mpath href={`#${secondaryPathId}`} />
                  </animateMotion>
                </circle>
              )}
            </g>

            <g
              style={{
                transform: `rotate(${activeConfig.primaryTilt}deg)`,
                transformOrigin: '210px 210px',
                transition: prefersReducedMotion ? 'none' : 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {/* Back half of primary tilted orbit */}
              <path
                d="M 386 210 A 176 74 0 0 0 34 210"
                stroke="#FFFFFF"
                strokeOpacity="0.45"
                strokeWidth="2"
              />
              <ellipse
                cx="210"
                cy="210"
                rx="176"
                ry="74"
                stroke="#75FF00"
                strokeOpacity="0.7"
                strokeWidth="2.2"
                strokeDasharray="150 770"
                className={prefersReducedMotion ? undefined : 'monument-orbit-trace'}
              />
            </g>

            {/* MIDDLE LAYER: Sculptural Dev Orbit lightning core */}
            <g className="emblem-bolt-float">
              <circle
                cx="210"
                cy="210"
                r="60"
                fill="#050505"
                stroke="#FFFFFF"
                strokeOpacity="0.22"
                strokeWidth="1.25"
              />
              <circle
                cx="210"
                cy="210"
                r="69"
                stroke="#75FF00"
                strokeOpacity="0.26"
                strokeWidth="1"
                strokeDasharray="8 8"
                className="orbit-ring-secondary"
              />
              {/* Crisp iconic lightning bolt */}
              <path
                d="M225 144L174 217H208L194 276L247 201H213L225 144Z"
                fill="#75FF00"
                stroke="#050505"
                strokeWidth="3"
                strokeLinejoin="miter"
              />
            </g>

            {/* FRONT LAYER: Foreground arc + live neon satellite crossing IN FRONT of the core */}
            <g
              style={{
                transform: `rotate(${activeConfig.primaryTilt}deg)`,
                transformOrigin: '210px 210px',
                transition: prefersReducedMotion ? 'none' : 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <path
                d="M 34 210 A 176 74 0 0 0 386 210"
                stroke="#FFFFFF"
                strokeOpacity="0.92"
                strokeWidth="2.2"
              />
              {prefersReducedMotion ? (
                <g transform="translate(362 246)">
                  <circle r="11" stroke="#75FF00" strokeOpacity="0.45" strokeWidth="1.2" />
                  <circle r="5.5" fill="#75FF00" stroke="#050505" strokeWidth="1.5" />
                </g>
              ) : (
                <g>
                  <circle r="12" stroke="#75FF00" strokeOpacity="0.42" strokeWidth="1.2" />
                  <circle r="5.5" fill="#75FF00" stroke="#050505" strokeWidth="1.5" />
                  <animateMotion dur="7.5s" repeatCount="indefinite">
                    <mpath href={`#${primaryPathId}`} />
                  </animateMotion>
                </g>
              )}
            </g>

            {/* Subtle cardinal coordinate labels */}
            <text
              x="210"
              y="33"
              textAnchor="middle"
              fill="#FFFFFF"
              fillOpacity="0.38"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              000°
            </text>
            <text
              x="210"
              y="394"
              textAnchor="middle"
              fill="#FFFFFF"
              fillOpacity="0.38"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
            >
              180°
            </text>
          </svg>
        </motion.div>
      </div>

      {/* Interactive pillar readout synced to orbital plane inclination */}
      <div className="mt-2 w-full max-w-[360px] border border-white/14 bg-[#0A0A0A]/95 p-3">
        <div className="grid grid-cols-3 gap-1" role="tablist" aria-label="Dev Orbit pillars">
          {(Object.keys(PILLAR_NOTES) as PillarKey[]).map((key) => {
            const selected = activePillar === key;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActivePillar(key)}
                className={`min-h-[36px] px-2 py-1 text-xs font-semibold tracking-[0.02em] transition-colors cursor-pointer whitespace-nowrap ${
                  selected
                    ? 'bg-[#75FF00] text-[#050505]'
                    : 'bg-transparent text-neutral-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {PILLAR_NOTES[key].label}
              </button>
            );
          })}
        </div>
        <p className="mt-2.5 text-xs text-neutral-300 text-center leading-relaxed">
          {activeConfig.summary}
        </p>
      </div>
    </div>
  );
};
