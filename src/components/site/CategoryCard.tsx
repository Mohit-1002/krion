"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  FlaskConical,
  TestTubes,
  Beaker,
  Pill,
  HeartPulse,
  Leaf,
  Droplets,
  Wheat,
  type LucideIcon,
} from "lucide-react";

export type CategoryCardData = {
  name: string;
  slug: string;
  shortDescription?: string | null;
  count?: number;
};

const ICONS: Record<string, LucideIcon> = {
  "pharmaceutical-intermediates": FlaskConical,
  "fine-chemicals": TestTubes,
  "specialty-chemicals": Beaker,
  "pharmaceutical-excipients": Pill,
  "nutraceutical-ingredients": HeartPulse,
  "herbal-extracts-phytoextracts": Leaf,
  "essential-oils-aroma-chemicals": Droplets,
  "feed-ingredients": Wheat,
};

export function CategoryCard({ category, index = 0 }: { category: CategoryCardData; index?: number }) {
  const Icon = ICONS[category.slug] ?? FlaskConical;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08 }}
    >
      <Link
        href={`/products/${category.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#dbe5e8] bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-teal/40 hover:shadow-card"
      >
        {/* Cover */}
        <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-br from-navy to-navy-deep">
          {/* dotted pattern */}
          <svg className="absolute inset-0 h-full w-full opacity-[0.15]" aria-hidden>
            <defs>
              <pattern id={`dots-${category.slug}`} width="22" height="22" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.5" fill="#65D8D0" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#dots-${category.slug})`} />
          </svg>
          <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-teal/20 blur-2xl transition-opacity duration-300 group-hover:opacity-80" />
          <Icon
            className="relative h-16 w-16 text-teal-light transition-transform duration-500 group-hover:scale-110"
            strokeWidth={1.4}
          />
          {typeof category.count === "number" && category.count > 0 && (
            <span className="absolute right-3 top-3 rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur">
              {category.count} items
            </span>
          )}
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-lg font-semibold leading-tight text-navy-deep group-hover:text-teal">{category.name}</h3>
          <p className="mt-2 flex-1 text-sm text-[#4a5a68] line-clamp-2">{category.shortDescription}</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal">
            View Products
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </motion.div>
  );
}
