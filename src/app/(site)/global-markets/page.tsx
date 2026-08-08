import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { WorldMap } from "@/components/site/WorldMap";
import { CtaSection } from "@/components/site/CtaSection";
import { Reveal } from "@/components/motion/Reveal";
import { IMG } from "@/lib/images";

export const metadata: Metadata = {
  title: "Global Markets — Trust Beyond Borders",
  description:
    "Supporting domestic and international customers through responsive communication, product-focused sourcing, documentation coordination and shipment support.",
  alternates: { canonical: "/global-markets" },
};

export default function GlobalMarketsPage() {
  return (
    <>
      <PageHero
        title="Global Markets"
        subtitle="Trust Beyond Borders."
        image={IMG.global}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Global Markets" }]}
      />

      <section className="bg-navy-deep">
        <div className="container-page grid items-center gap-12 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
          <Reveal direction="right">
            <p className="eyebrow text-teal-light">INTERNATIONAL REACH</p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Trust Beyond Borders.</h2>
            <p className="mt-5 text-[#c9d8df]">
              We support domestic and international customers through responsive communication, product-focused sourcing,
              documentation coordination and shipment support.
            </p>
            <p className="mt-4 text-[#c9d8df]">
              Connecting India's chemical and ingredient capabilities with global opportunities.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              {["India Based", "Global Supply Support", "International Customers"].map((t) => (
                <span key={t} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white">
                  <CheckCircle2 className="h-4 w-4 text-teal-light" /> {t}
                </span>
              ))}
            </div>
            <Link href="/contact" className="btn-primary mt-8">
              Connect With Us <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal direction="left">
            <WorldMap />
          </Reveal>
        </div>
      </section>

      <CtaSection heading="Sourcing Across Borders?" body="Tell us your destination and requirement — we coordinate documentation and shipment support." />
    </>
  );
}
