import type { Metadata } from "next";
import Image from "next/image";
import { FileCheck2 } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CtaSection } from "@/components/site/CtaSection";
import { Reveal } from "@/components/motion/Reveal";
import { IMG } from "@/lib/images";

export const metadata: Metadata = {
  title: "Quality & Compliance",
  description:
    "Quality creates confidence and consistency builds trust. Krion International considers specifications, quality systems and documentation availability while evaluating supply options.",
  alternates: { canonical: "/quality-compliance" },
};

const docs = [
  "Certificate of Analysis",
  "Technical Data Sheet",
  "Safety Data Sheet",
  "Product Specifications",
  "Certificate of Origin",
  "Applicable Manufacturer Documents",
];

export default function QualityPage() {
  return (
    <>
      <PageHero
        title="Quality & Compliance"
        subtitle="Quality Creates Confidence. Consistency Builds Trust."
        image={IMG.banner}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Quality & Compliance" }]}
      />

      <section className="bg-white">
        <div className="container-page grid items-center gap-12 py-20 md:py-24 lg:grid-cols-2 lg:gap-16">
          <Reveal direction="right">
            <p className="eyebrow">DOCUMENTATION & QUALITY</p>
            <h2 className="section-title mt-3">Quality Creates Confidence. Consistency Builds Trust.</h2>
            <p className="mt-5 text-[#4a5a68]">
              We consider product specifications, technical suitability, quality systems, documentation availability and
              customer requirements while evaluating supply options.
            </p>
            <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {docs.map((d) => (
                <li key={d} className="flex items-center gap-2.5 rounded-lg border border-[#e2ecef] bg-offwhite px-4 py-3 text-sm font-medium text-navy-deep">
                  <FileCheck2 className="h-4 w-4 shrink-0 text-teal" /> {d}
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              Documentation is subject to product availability, manufacturer capability and customer requirements. Not every
              product will have every document.
            </div>
          </Reveal>
          <Reveal direction="left">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-soft">
              <Image src={IMG.quality} alt="Quality and compliance documentation" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      <CtaSection heading="Need Specific Documentation?" body="Share your product and documentation requirements and our team will confirm availability." />
    </>
  );
}
