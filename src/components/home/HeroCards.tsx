"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Layers } from "lucide-react";

const cards = [
  {
    icon: ShieldCheck,
    title: "Committed to Quality, Focused on Your Needs",
    body: "We offer carefully sourced products with a focus on quality, consistency and dependable service, supporting diverse requirements across pharmaceutical, chemical, nutraceutical and specialty applications.",
  },
  {
    icon: Layers,
    title: "A Portfolio Built for Diverse Applications",
    body: "Our portfolio spans Intermediates, Fine Chemicals, Excipients, Feed Products, Herbal & Phytoextracts, Essential Oils & Aroma Chemicals, and Specialty Chemicals.",
  },
];

export function HeroCards() {
  return (
    <div className="relative z-20">
      <div className="container-page">
        <div className="-mt-16 grid gap-6 pb-2 md:-mt-24 md:grid-cols-2">
          {cards.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-start gap-4 rounded-2xl border border-[#e6eef0] bg-white p-6 shadow-[0_24px_60px_-24px_rgba(6,45,71,0.35)] md:p-7"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-teal/10 text-teal">
                <c.icon className="h-7 w-7" strokeWidth={1.6} />
              </span>
              <div>
                <h3 className="text-lg font-semibold leading-snug text-navy-deep">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4a5a68]">{c.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
