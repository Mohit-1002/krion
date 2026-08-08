"use client";

import { motion } from "framer-motion";

/**
 * Stylized, abstract connectivity graphic (not a precise geographic map).
 * India is the origin node; routes animate outward to represent global reach.
 * No specific countries are claimed.
 */
export function WorldMap() {
  const india = { x: 660, y: 250 };
  const nodes = [
    { x: 240, y: 180 },
    { x: 360, y: 300 },
    { x: 520, y: 130 },
    { x: 820, y: 190 },
    { x: 880, y: 330 },
    { x: 540, y: 360 },
  ];

  return (
    <svg viewBox="0 0 1000 460" className="h-auto w-full" role="img" aria-label="Global connectivity from India">
      {/* dotted world grid */}
      <g fill="#65D8D0" opacity="0.18">
        {Array.from({ length: 22 }).map((_, r) =>
          Array.from({ length: 44 }).map((_, c) => {
            const x = 30 + c * 21;
            const y = 30 + r * 19;
            return <circle key={`${r}-${c}`} cx={x} cy={y} r={1.4} />;
          })
        )}
      </g>

      {nodes.map((n, i) => {
        const mx = (india.x + n.x) / 2;
        const my = Math.min(india.y, n.y) - 60;
        const d = `M ${india.x} ${india.y} Q ${mx} ${my} ${n.x} ${n.y}`;
        return (
          <g key={i}>
            <motion.path
              d={d}
              fill="none"
              stroke="#159B92"
              strokeWidth={1.6}
              strokeDasharray="4 5"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.6, delay: 0.2 + i * 0.25, ease: "easeInOut" }}
            />
            <motion.circle
              cx={n.x}
              cy={n.y}
              r={5}
              fill="#65D8D0"
              initial={{ scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + i * 0.25 }}
            />
          </g>
        );
      })}

      {/* India origin */}
      <circle cx={india.x} cy={india.y} r={11} fill="#159B92" opacity="0.3" />
      <circle cx={india.x} cy={india.y} r={6} fill="#159B92" />
      <text x={india.x + 14} y={india.y + 4} fill="#65D8D0" fontSize="15" fontWeight="700">
        India
      </text>
    </svg>
  );
}
