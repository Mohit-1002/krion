"use client";

import { motion } from "framer-motion";

export type Step = { num: string; title: string; description: string };

export function ProcessTimeline({ steps }: { steps: Step[] }) {
  return (
    <div className="relative">
      {/* Desktop horizontal line */}
      <div className="absolute left-0 right-0 top-7 hidden h-px bg-[#dbe5e8] lg:block" aria-hidden />
      <motion.div
        className="absolute left-0 top-7 hidden h-px bg-teal lg:block"
        initial={{ width: 0 }}
        whileInView={{ width: "100%" }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: "easeInOut" }}
        aria-hidden
      />
      <ol className="grid gap-8 lg:grid-cols-5 lg:gap-4">
        {steps.map((s, i) => (
          <motion.li
            key={s.num}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="relative"
          >
            <div className="relative z-10 mb-4 flex h-14 w-14 items-center justify-center rounded-full border-2 border-teal bg-white text-lg font-extrabold text-navy-deep shadow-sm">
              {s.num}
            </div>
            <h3 className="text-lg font-semibold text-navy-deep">{s.title}</h3>
            <p className="mt-1.5 text-sm text-[#4a5a68]">{s.description}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
