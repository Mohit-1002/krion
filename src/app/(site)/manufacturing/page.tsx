import type { Metadata } from "next";
import Image from "next/image";
import { Gauge, ShieldCheck, Layers, Wrench } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { CtaSection } from "@/components/site/CtaSection";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { IMG } from "@/lib/images";

export const metadata: Metadata = {
  title: "Manufacturing — Excellence Through Trusted Partnerships",
  description:
    "Krion International does not claim ownership of manufacturing facilities. We work with manufacturing partners and evaluate relevant capabilities based on product requirements.",
  alternates: { canonical: "/manufacturing" },
};

const cards = [
  { icon: Gauge, title: "Capability Assessment", body: "Product and process capability review." },
  { icon: ShieldCheck, title: "Quality Systems", body: "Review of applicable quality documentation." },
  { icon: Layers, title: "Scale & Consistency", body: "Assessment of supply and batch capability." },
  { icon: Wrench, title: "Technical Coordination", body: "Product-specific information and support." },
];

export default function ManufacturingPage() {
  return (
    <>
      <PageHero
        title="Manufacturing Excellence Through Trusted Partnerships"
        subtitle="Strong Manufacturing Capabilities. Responsible Partner Evaluation."
        image={IMG.manufacturing}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Manufacturing" }]}
      />

      <section className="bg-white">
        <div className="container-page py-20 md:py-24">
          <Reveal>
            <div className="mx-auto max-w-3xl text-center">
              <p className="eyebrow">MANUFACTURING APPROACH</p>
              <h2 className="section-title mt-3">Strong Manufacturing Capabilities. Responsible Partner Evaluation.</h2>
              <p className="mt-5 text-[#4a5a68]">
                Krion International does not claim ownership of manufacturing facilities. We work with manufacturing partners
                and evaluate relevant capabilities based on product requirements.
              </p>
            </div>
          </Reveal>

          <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
            {cards.map((c) => (
              <RevealItem key={c.title}>
                <div className="h-full rounded-xl border border-[#dbe5e8] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy-deep text-teal-light">
                    <c.icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-navy-deep">{c.title}</h3>
                  <p className="mt-2 text-sm text-[#4a5a68]">{c.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section className="bg-offwhite">
        <div className="container-page grid items-center gap-12 py-16 lg:grid-cols-2 lg:gap-16">
          <Reveal direction="right">
            <div className="relative aspect-[16/10] overflow-hidden rounded-2xl shadow-soft">
              <Image src={IMG.lab} alt="Manufacturing partner capability" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </Reveal>
          <Reveal direction="left">
            <h3 className="text-2xl font-semibold text-navy-deep">Partner-Led, Requirement-Driven</h3>
            <p className="mt-4 text-[#4a5a68]">
              For each requirement, we evaluate relevant partner capabilities — product and process suitability, applicable
              quality documentation, supply and batch consistency, and the technical coordination needed to support your
              order responsibly.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaSection heading="Have a Manufacturing-Backed Requirement?" body="Share your product and specification and we'll evaluate suitable partner capabilities." />
    </>
  );
}
