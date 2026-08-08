"use client";

import { motion } from "framer-motion";
import { Counter } from "@/components/motion/Counter";

export type StatData = { number: string; title: string; description?: string | null };

export function StatsSection({ stats }: { stats: StatData[] }) {
  if (!stats.length) return null;
  return (
    <section className="bg-navy-deep">
      <div className="container-page py-14 md:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-teal-light">OUR COMMITMENT</p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Building Value Through Trusted Connections.
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="border-l border-white/15 pl-5"
            >
              <div className="text-4xl font-extrabold text-teal-light sm:text-5xl">
                <Counter value={s.number} />
              </div>
              <p className="mt-2 font-semibold text-white">{s.title}</p>
              {s.description && <p className="mt-1 text-sm text-[#a9bdc7]">{s.description}</p>}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
