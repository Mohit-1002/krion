"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { IMG } from "@/lib/images";
import { HERO } from "@/lib/content";
import { MoleculeField } from "./MoleculeField";

/**
 * Hero band — chemistry image + animated molecular network + headline copy.
 * Optional override: drop /public/hero-video.mp4 and it plays on top (muted, looping).
 */
export function Hero() {
  const words = HERO.heading.split(" ");

  return (
    <section className="relative flex min-h-[560px] items-center overflow-hidden bg-navy-deep md:min-h-[640px]">
      <div className="absolute inset-0">
        <Image src={IMG.hero} alt="" fill priority sizes="100vw" className="animate-slow-zoom object-cover opacity-45" />
        <video autoPlay muted loop playsInline preload="auto" className="absolute inset-0 h-full w-full object-cover" aria-hidden>
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy/40" />
      </div>

      {/* Animated molecular network */}
      <MoleculeField />

      {/* Glow + floating particles */}
      <div className="pointer-events-none absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-teal/25 blur-3xl animate-gradient-glow" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-teal-light/10 blur-3xl animate-gradient-glow [animation-delay:2s]" />
      <div className="pointer-events-none absolute right-10 top-16 h-2 w-2 rounded-full bg-teal-light/70 animate-float" />
      <div className="pointer-events-none absolute left-1/2 top-24 h-1 w-1 rounded-full bg-white/40 animate-float [animation-delay:0.8s]" />
      <div className="pointer-events-none absolute right-1/4 top-1/2 h-1 w-1 rounded-full bg-white/30 animate-float [animation-delay:3s]" />

      {/* Copy */}
      <div className="container-page relative z-10 pb-24 pt-14 md:pb-28 md:pt-16">
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow text-teal-light"
        >
          {HERO.tag}
        </motion.p>

        <h1 className="mt-3 max-w-3xl text-3xl font-bold leading-[1.12] text-white sm:text-4xl md:text-[2.9rem]">
          {words.map((w, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 22, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.5, delay: 0.12 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="mr-[0.25em] inline-block"
            >
              {w}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-5 max-w-xl text-sm leading-relaxed text-[#c9d8df] sm:text-base"
        >
          {HERO.subheading}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-7 flex flex-col gap-3 sm:flex-row"
        >
          <Link href="/products" className="btn-primary group">
            {HERO.primaryCta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href="/contact" className="btn-ghost-light">{HERO.secondaryCta}</Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 text-white/40"
        aria-hidden
      >
        <ChevronDown className="h-6 w-6 animate-bounce" />
      </motion.div>
    </section>
  );
}
