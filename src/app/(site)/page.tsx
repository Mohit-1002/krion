import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, FileCheck2 } from "lucide-react";
import { getCategoryCounts } from "@/lib/products";
import { CATEGORIES } from "@/lib/categories";
import { HERO, ABOUT, CTA, STATS } from "@/lib/content";
import { IMG } from "@/lib/images";
import { Hero } from "@/components/home/Hero";
import { TrustStrip } from "@/components/home/TrustStrip";
import { WhyKrion } from "@/components/home/WhyKrion";
import { StatsSection } from "@/components/home/StatsSection";
import { CategoryCard } from "@/components/site/CategoryCard";
import { ProcessTimeline } from "@/components/site/ProcessTimeline";
import { CtaSection } from "@/components/site/CtaSection";
import { WorldMap } from "@/components/site/WorldMap";
import { Reveal } from "@/components/motion/Reveal";

export const revalidate = 60;

const processSteps = [
  { num: "01", title: "Understand", description: "Review product and specification." },
  { num: "02", title: "Identify", description: "Find suitable sources." },
  { num: "03", title: "Evaluate", description: "Coordinate quality and commercial details." },
  { num: "04", title: "Coordinate", description: "Support order and dispatch." },
  { num: "05", title: "Deliver", description: "Support logistics and delivery." },
];

const qualityDocs = [
  "Certificate of Analysis",
  "Technical Data Sheet",
  "Safety Data Sheet",
  "Product Specifications",
  "Certificate of Origin",
  "Applicable Manufacturer Documents",
];

export default async function HomePage() {
  const counts = await getCategoryCounts();

  return (
    <>
      <Hero
        tag={HERO.tag}
        heading={HERO.heading}
        subheading={HERO.subheading}
        primaryCta={HERO.primaryCta}
        secondaryCta={HERO.secondaryCta}
      />

      <TrustStrip />

      {/* About */}
      <section className="bg-white">
        <div className="container-page grid items-center gap-12 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
          <Reveal direction="right">
            <p className="eyebrow">{ABOUT.tag}</p>
            <h2 className="section-title mt-3">{ABOUT.heading}</h2>
            <p className="mt-5 text-[#4a5a68]">{ABOUT.body}</p>
            <Link href="/about" className="btn-primary mt-8">
              {ABOUT.cta} <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal direction="left">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-soft">
              <Image src={IMG.about} alt="Krion International — laboratory and sourcing" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
              <div className="absolute inset-0 ring-1 ring-inset ring-navy/10" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Product Categories */}
      <section className="bg-offwhite">
        <div className="container-page py-14 md:py-20">
          <div className="max-w-2xl">
            <p className="eyebrow">OUR PRODUCTS</p>
            <h2 className="section-title mt-3">Diverse Products. One Trusted Connection.</h2>
            <p className="mt-4 text-[#4a5a68]">
              Explore our categories and share your specification, quantity and application for suitable sourcing options.
            </p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORIES.map((c, i) => (
              <CategoryCard key={c.slug} category={{ ...c, count: counts[c.slug] }} index={i} />
            ))}
          </div>
          <div className="mt-10">
            <Link href="/products" className="btn-secondary">
              View All Products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <WhyKrion />

      {/* Sourcing Process */}
      <section className="bg-white">
        <div className="container-page py-14 md:py-20">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow">OUR APPROACH</p>
              <h2 className="section-title mt-3">From Requirement to Reliable Delivery.</h2>
            </div>
          </Reveal>
          <div className="mt-14">
            <ProcessTimeline steps={processSteps} />
          </div>
        </div>
      </section>

      {/* Quality & Documentation */}
      <section className="bg-offwhite">
        <div className="container-page grid items-center gap-12 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
          <Reveal direction="right">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-soft">
              <Image src={IMG.quality} alt="Quality documentation" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
            </div>
          </Reveal>
          <Reveal direction="left">
            <p className="eyebrow">QUALITY & COMPLIANCE</p>
            <h2 className="section-title mt-3">Quality Creates Confidence. Consistency Builds Trust.</h2>
            <p className="mt-5 text-[#4a5a68]">
              We consider product specifications, technical suitability, quality systems, documentation availability and
              customer requirements while evaluating supply options.
            </p>
            <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {qualityDocs.map((d) => (
                <li key={d} className="flex items-center gap-2 text-sm text-navy-deep">
                  <FileCheck2 className="h-4 w-4 shrink-0 text-teal" /> {d}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-[#7a8b98]">
              Documentation is subject to product availability, manufacturer capability and customer requirements.
            </p>
            <Link href="/quality-compliance" className="link-underline mt-6">
              Learn about our quality approach <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Global Markets preview */}
      <section className="bg-navy-deep">
        <div className="container-page grid items-center gap-12 py-14 md:py-20 lg:grid-cols-2 lg:gap-16">
          <Reveal direction="right">
            <p className="eyebrow text-teal-light">GLOBAL MARKETS</p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Trust Beyond Borders.</h2>
            <p className="mt-5 text-[#c9d8df]">
              We support domestic and international customers through responsive communication, product-focused sourcing,
              documentation coordination and shipment support — connecting India's chemical and ingredient capabilities with
              global opportunities.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              {["India Based", "Global Supply Support", "International Customers"].map((t) => (
                <span key={t} className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-white">
                  <CheckCircle2 className="h-4 w-4 text-teal-light" /> {t}
                </span>
              ))}
            </div>
            <Link href="/global-markets" className="btn-ghost-light mt-8">
              Explore Global Markets <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal direction="left">
            <WorldMap />
          </Reveal>
        </div>
      </section>

      <StatsSection stats={STATS} />

      <CtaSection heading={CTA.heading} body={CTA.body} primaryLabel={CTA.primary} secondaryLabel={CTA.secondary} />
    </>
  );
}
