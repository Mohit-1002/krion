import type { Metadata } from "next";
import { Factory, BadgeCheck, ClipboardCheck, Truck, HeartHandshake } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CtaSection } from "@/components/site/CtaSection";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { IMG } from "@/lib/images";

export const metadata: Metadata = {
  title: "Manufacturing — Quality Through Trusted Manufacturing Partnerships",
  description:
    "Krion International collaborates with experienced manufacturing partners across product categories, selecting sources based on product-specific requirements, quality expectations, technical capabilities and supply reliability.",
  alternates: { canonical: "/manufacturing" },
};

const cards = [
  {
    icon: Factory,
    title: "Trusted Manufacturing Network",
    body: "Access to established manufacturing partners across diverse product categories.",
  },
  {
    icon: BadgeCheck,
    title: "Quality-Focused Sourcing",
    body: "Products are sourced with careful consideration of specifications, consistency and quality requirements.",
  },
  {
    icon: ClipboardCheck,
    title: "Product-Specific Evaluation",
    body: "Manufacturing capabilities and documentation are evaluated according to the nature and requirements of each product.",
  },
  {
    icon: Truck,
    title: "Reliable Supply",
    body: "We work to maintain dependable supply channels and responsive coordination from source to customer.",
  },
  {
    icon: HeartHandshake,
    title: "Customer-Centric Approach",
    body: "We understand individual requirements and work to provide suitable product and supply solutions.",
  },
];

export default function ManufacturingPage() {
  return (
    <>
      <PageHero
        title="Quality Through Trusted Manufacturing Partnerships"
        subtitle="Established Partners. Evaluated Capabilities. Consistent Supply."
        image={IMG.manufacturing}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Manufacturing" }]}
      />

      <section className="bg-white">
        <div className="container-page py-14 md:py-20">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="eyebrow">MANUFACTURING</p>
              <h2 className="section-title mt-3">Established Partners. Evaluated Capabilities. Consistent Supply.</h2>
              <p className="mt-5 text-[#4a5a68]">
                We collaborate with experienced manufacturing partners across our product categories, selecting sources
                based on product-specific requirements, quality expectations, technical capabilities and supply reliability.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-offwhite">
        <div className="container-page py-14 md:py-20">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow">WHY KRION</p>
              <h2 className="section-title mt-3">Why Choose Krion International</h2>
            </div>
          </Reveal>

          <RevealGroup className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.09}>
            {cards.map((c) => (
              <RevealItem key={c.title}>
                <div className="h-full rounded-xl border border-[#dbe5e8] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-card">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-navy-deep text-teal-light">
                    <c.icon className="h-6 w-6" strokeWidth={1.6} />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-navy-deep">{c.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4a5a68]">{c.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <CtaSection
        heading="Have a Manufacturing-Backed Requirement?"
        body="Share your product and specification and our team will evaluate suitable partner capabilities."
      />
    </>
  );
}
