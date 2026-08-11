"use client";

import { motion } from "framer-motion";

// Original, code-drawn scene: colourful children running across a green field on
// a bright day. Fully original artwork (not a copy of any video/photo).

const SKIN = "#e7b48b";
const HAIR = "#5b3b2a";
const LEGS = "#41506a";

function Runner({
  x,
  y,
  s,
  d,
  shirt,
}: {
  x: number;
  y: number;
  s: number;
  d: number;
  shirt: string;
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${s})`}>
      <motion.g
        animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 0.55, repeat: Infinity, ease: "easeInOut", delay: d }}
        style={{ transformOrigin: "18px 40px" }}
      >
        {/* back leg + back arm (behind) */}
        <g fill="none" stroke={LEGS} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 40 L6 56 L2 70" />
        </g>
        <g fill="none" stroke={SKIN} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 22 L10 20 L6 30" />
        </g>

        {/* torso (shirt) */}
        <path d="M25 15 L15 41" fill="none" stroke={shirt} strokeWidth={13} strokeLinecap="round" />

        {/* front leg + front arm (in front) */}
        <g fill="none" stroke={LEGS} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 41 L27 54 L30 72" />
        </g>
        <g fill="none" stroke={SKIN} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 21 L35 18 L39 28" />
        </g>

        {/* head + hair */}
        <circle cx="27" cy="9" r="8" fill={SKIN} />
        <path d="M20 8 A8 8 0 0 1 34 6 L33 9 A6 6 0 0 0 21 10 Z" fill={HAIR} />
      </motion.g>
    </g>
  );
}

const runners = [
  { x: 210, y: 300, s: 2.4, d: 0.0, shirt: "#f4c542" },
  { x: 460, y: 322, s: 2.1, d: 0.18, shirt: "#3fb6ac" },
  { x: 700, y: 288, s: 2.6, d: 0.33, shirt: "#5b8def" },
  { x: 980, y: 326, s: 2.0, d: 0.1, shirt: "#ef8b5b" },
  { x: 1180, y: 312, s: 2.2, d: 0.26, shirt: "#7bc86c" },
];

const trees = [90, 250, 430, 640, 830, 1010, 1200];

export function HeroScene() {
  return (
    <svg
      viewBox="0 0 1280 560"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9ed8f2" />
          <stop offset="100%" stopColor="#e9f7fb" />
        </linearGradient>
        <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8fc45a" />
          <stop offset="100%" stopColor="#5c9e3f" />
        </linearGradient>
        <radialGradient id="sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff7df" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#fff7df" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* sky */}
      <rect width="1280" height="340" fill="url(#sky)" />
      <motion.circle
        cx="1080"
        cy="90"
        r="150"
        fill="url(#sun)"
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <circle cx="1080" cy="90" r="46" fill="#fff3c9" opacity="0.9" />

      {/* tree line */}
      <g>
        {trees.map((tx, i) => (
          <g key={i}>
            <ellipse cx={tx} cy={250} rx={130} ry={95} fill={i % 2 ? "#4f8f3e" : "#5aa049"} opacity="0.95" />
            <ellipse cx={tx + 70} cy={270} rx={110} ry={80} fill="#498a3a" opacity="0.95" />
          </g>
        ))}
      </g>

      {/* grass */}
      <rect y="300" width="1280" height="260" fill="url(#grass)" />
      <path d="M0 315 Q 640 285 1280 315 L1280 340 L0 340 Z" fill="#79ba54" opacity="0.7" />

      {/* runners */}
      {runners.map((r, i) => (
        <Runner key={i} {...r} />
      ))}
    </svg>
  );
}
