import type { Metadata } from "next";
import { getCategoryCounts } from "@/lib/products";
import { CATEGORIES } from "@/lib/categories";
import { PageHero } from "@/components/site/PageHero";
import { CategoryCard } from "@/components/site/CategoryCard";
import { CtaSection } from "@/components/site/CtaSection";
import { IMG } from "@/lib/images";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Products — Comprehensive Ingredients for Diverse Industries",
  description:
    "Explore Krion International's product categories across pharmaceutical, fine, specialty chemicals, excipients, nutraceuticals, herbal extracts, essential oils and feed ingredients.",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage() {
  const counts = await getCategoryCounts();

  return (
    <>
      <PageHero
        title="Our Product Portfolio"
        subtitle="Comprehensive ingredients for diverse industries. Choose a category to view the product list, then share your requirement."
        image={IMG.banner}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />

      <section className="bg-white">
        <div className="container-page py-16 md:py-20">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((c, i) => (
              <CategoryCard key={c.slug} category={{ ...c, count: counts[c.slug] }} index={i} />
            ))}
          </div>
        </div>
      </section>

      <CtaSection
        heading="Can't Find What You Need?"
        body="Our sourcing network extends beyond this catalog. Tell us your requirement and we'll help you find it."
      />
    </>
  );
}
