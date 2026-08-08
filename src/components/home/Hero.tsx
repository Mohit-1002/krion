"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ChevronDown } from "lucide-react";
import { IMG } from "@/lib/images";
import { MoleculeField } from "./MoleculeField";

export function Hero({
  tag,
  heading,
  subheading,
  primaryCta,
  secondaryCta,
}: {
  tag: string;
  heading: string;
  subheading: string;
  primaryCta: string;
  secondaryCta: string;
}) {
  const words = heading.split(" ");
  return (
    <section className="relative flex min-h-[calc(100vh-104px)] items-center overflow-hidden bg-navy-deep">
      {/* Chemistry background image with slow zoom motion */}
      <div className="absolute inset-0">
        <Image src={IMG.hero} alt="" fill priority sizes="100vw" className="animate-slow-zoom object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/90 to-navy/55" />
      </div>

      {/* Animated molecular network */}
      <MoleculeField />

      {/* Animated glow + particles */}
      <div className="pointer-events-none absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-teal/25 blur-3xl animate-gradient-glow" />
      <div className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-teal-light/10 blur-3xl animate-gradient-glow [animation-delay:2s]" />
      <div className="pointer-events-none absolute right-10 top-16 h-2 w-2 rounded-full bg-teal-light/70 animate-float" />
      <div className="pointer-events-none absolute right-1/3 bottom-24 h-1.5 w-1.5 rounded-full bg-teal-light/50 animate-float [animation-delay:1.5s]" />
      <div className="pointer-events-none absolute left-1/2 top-24 h-1 w-1 rounded-full bg-white/40 animate-float [animation-delay:0.8s]" />
      <div className="pointer-events-none absolute left-1/3 bottom-16 h-1.5 w-1.5 rounded-full bg-teal-light/60 animate-float [animation-delay:2.2s]" />
      <div className="pointer-events-none absolute right-1/4 top-1/2 h-1 w-1 rounded-full bg-white/30 animate-float [animation-delay:3s]" />
      <div className="pointer-events-none absolute left-20 top-1/2 h-1.5 w-1.5 rounded-full bg-teal-light/40 animate-float [animation-delay:1.1s]" />

      <div className="container-page relative z-10 py-24">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow text-teal-light"
        >
          {tag}
        </motion.p>

        <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.08] text-white sm:text-5xl md:text-6xl">
          {words.map((w, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.06 }}
              className="mr-[0.25em] inline-block"
            >
              {w}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-6 max-w-2xl text-lg text-[#c9d8df]"
        >
          {subheading}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-9 flex flex-col gap-3 sm:flex-row"
        >
          <Link href="/products" className="btn-primary">
            {primaryCta} <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/contact" className="btn-ghost-light">{secondaryCta}</Link>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-white/60"
        aria-hidden
      >
        <ChevronDown className="h-6 w-6 animate-bounce" />
      </motion.div>
    </section>
  );
}
