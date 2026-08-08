import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { ProcessTimeline } from "@/components/site/ProcessTimeline";
import { CtaSection } from "@/components/site/CtaSection";
import { Reveal } from "@/components/motion/Reveal";
import { IMG } from "@/lib/images";

export const metadata: Metadata = {
  title: "Sourcing & Supply — The Right Source for Every Requirement",
  description:
    "Our sourcing process combines requirement analysis, source identification, technical and commercial evaluation, documentation coordination and supply support.",
  alternates: { canonical: "/sourcing" },
};

const steps = [
  { num: "01", title: "Requirement Review", description: "Product, CAS, grade and quantity." },
  { num: "02", title: "Source Identification", description: "Suitable partner options." },
  { num: "03", title: "Evaluation", description: "Quality, price and lead time." },
  { num: "04", title: "Order Support", description: "Packaging and dispatch planning." },
  { num: "05", title: "Supply", description: "Logistics and delivery coordination." },
];

export default function SourcingPage() {
  return (
    <>
      <PageHero
        title="Sourcing & Supply"
        subtitle="The Right Source for Every Requirement."
        image={IMG.banner}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Sourcing & Supply" }]}
      />

      <section className="bg-white">
        <div className="container-page py-20 md:py-24">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow">HOW WE WORK</p>
              <h2 className="section-title mt-3">The Right Source for Every Requirement.</h2>
              <p className="mt-5 text-[#4a5a68]">
                Our sourcing process combines requirement analysis, source identification, technical and commercial
                evaluation, documentation coordination and supply support.
              </p>
            </div>
          </Reveal>
          <div className="mt-16">
            <ProcessTimeline steps={steps} />
          </div>
        </div>
      </section>

      <CtaSection heading="Ready to Source Your Requirement?" body="Share product, CAS, grade and quantity and our team will identify suitable options." />
    </>
  );
}
