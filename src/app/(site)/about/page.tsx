import type { Metadata } from "next";
import Image from "next/image";
import { Target, Eye, ShieldCheck } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CtaSection } from "@/components/site/CtaSection";
import { Reveal } from "@/components/motion/Reveal";
import { IMG } from "@/lib/images";

export const metadata: Metadata = {
  title: "About Us — Built on Relationships. Guided by Trust.",
  description:
    "Krion International is an India-based chemical and ingredient solutions company focused on dependable relationships, transparent communication and responsible commitments.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Built on Relationships. Guided by Trust."
        subtitle="An India-based chemical and ingredient solutions company focused on dependability and responsibility."
        image={IMG.banner}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      <section className="bg-white">
        <div className="container-page grid items-center gap-12 py-20 md:py-24 lg:grid-cols-2 lg:gap-16">
          <Reveal direction="right">
            <p className="eyebrow">ABOUT KRION INTERNATIONAL</p>
            <h2 className="section-title mt-3">A Dependable Connection for Your Requirements.</h2>
            <p className="mt-5 text-[#4a5a68]">
              Krion International is an India-based chemical and ingredient solutions company focused on dependable
              relationships, transparent communication and responsible commitments.
            </p>
            <p className="mt-4 text-[#4a5a68]">
              We work with established manufacturing partners and qualified suppliers to support customer requirements
              across diverse product categories.
            </p>
          </Reveal>
          <Reveal direction="left">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-soft">
              <Image src={IMG.partnership} alt="Business partnership" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-offwhite">
        <div className="container-page grid gap-6 py-16 md:grid-cols-3">
          {[
            { icon: Eye, title: "Our Vision", body: "To become a trusted name in chemical and ingredient supply by creating lasting value for customers and partners." },
            { icon: Target, title: "Our Mission", body: "To deliver responsive, quality-focused and commercially responsible solutions." },
            { icon: ShieldCheck, title: "Our Promise", body: "Guided by Trust — dependable relationships and transparent commitments in every engagement." },
          ].map((c) => (
            <div key={c.title} className="rounded-xl border border-[#dbe5e8] bg-white p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-teal/10 text-teal">
                <c.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-navy-deep">{c.title}</h3>
              <p className="mt-2 text-sm text-[#4a5a68]">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaSection
        heading="Have a Product Requirement?"
        body="Tell us what you need. We'll help you identify the right sourcing solution."
      />
    </>
  );
}
