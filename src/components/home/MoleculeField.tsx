"use client";

import { motion } from "framer-motion";

// Abstract animated molecular network — atoms (nodes) joined by bonds (edges),
// with teal energy pulses travelling along the bonds for a lively, science feel.

const nodes = [
  { x: 120, y: 140 },
  { x: 300, y: 90 },
  { x: 260, y: 300 },
  { x: 470, y: 210 },
  { x: 430, y: 430 },
  { x: 650, y: 120 },
  { x: 660, y: 340 },
  { x: 850, y: 240 },
  { x: 1000, y: 130 },
  { x: 1050, y: 380 },
  { x: 1180, y: 250 },
  { x: 820, y: 470 },
];

const edges: [number, number][] = [
  [0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 5], [3, 6], [4, 6],
  [5, 7], [6, 7], [7, 8], [7, 9], [8, 10], [9, 10], [6, 11], [9, 11],
];

// Bonds that carry a travelling pulse.
const pulseEdges = [0, 3, 5, 8, 10, 12, 14];

export function MoleculeField() {
  return (
    <svg
      viewBox="0 0 1280 560"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden
    >
      <motion.g
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, x: [0, 20, 0], y: [0, -14, 0], rotate: [0, 0.6, 0] }}
        transition={{
          opacity: { duration: 1.2 },
          x: { duration: 16, repeat: Infinity, ease: "easeInOut" },
          y: { duration: 13, repeat: Infinity, ease: "easeInOut" },
          rotate: { duration: 20, repeat: Infinity, ease: "easeInOut" },
        }}
        style={{ transformOrigin: "640px 280px" }}
      >
        {/* bonds */}
        {edges.map(([a, b], i) => (
          <motion.line
            key={`e${i}`}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="#65D8D0"
            strokeWidth={1.1}
            initial={{ opacity: 0, pathLength: 0 }}
            animate={{ opacity: [0.18, 0.4, 0.18], pathLength: 1 }}
            transition={{
              pathLength: { duration: 1.6, delay: 0.3 + i * 0.06 },
              opacity: { duration: 4 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: i * 0.1 },
            }}
          />
        ))}

        {/* travelling energy pulses */}
        {pulseEdges.map((ei, k) => {
          const [a, b] = edges[ei];
          return (
            <motion.circle
              key={`p${k}`}
              r={3}
              fill="#ffffff"
              initial={{ opacity: 0 }}
              animate={{
                cx: [nodes[a].x, nodes[b].x],
                cy: [nodes[a].y, nodes[b].y],
                opacity: [0, 1, 1, 0],
              }}
              transition={{ duration: 2.6 + (k % 3) * 0.6, repeat: Infinity, ease: "easeInOut", delay: k * 0.5 }}
            />
          );
        })}

        {/* atoms */}
        {nodes.map((n, i) => (
          <g key={`n${i}`}>
            <motion.circle
              cx={n.x}
              cy={n.y}
              fill="#65D8D0"
              initial={{ r: 0, opacity: 0 }}
              animate={{ r: [3, 6, 3], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 3 + (i % 4), repeat: Infinity, ease: "easeInOut", delay: i * 0.2 }}
            />
            <motion.circle
              cx={n.x}
              cy={n.y}
              fill="none"
              stroke="#65D8D0"
              strokeWidth={1}
              initial={{ r: 4, opacity: 0 }}
              animate={{ r: [4, 16], opacity: [0.5, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeOut", delay: i * 0.35 }}
            />
          </g>
        ))}
      </motion.g>
    </svg>
  );
}
