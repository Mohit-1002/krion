import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, MessageSquarePlus, PackageSearch } from "lucide-react";
import { getCategory, CATEGORIES } from "@/lib/categories";
import { getProductsByCategory } from "@/lib/products";
import { PageHero } from "@/components/site/PageHero";
import { CtaSection } from "@/components/site/CtaSection";
import { IMG } from "@/lib/images";

export const revalidate = 60;

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return { title: "Category Not Found" };
  return {
    title: `${category.name} — Sourcing & Supply`,
    description: `${category.name} sourcing and supply support from Krion International. ${category.shortDescription} Share your requirement for suitable options.`,
    alternates: { canonical: `/products/${category.slug}` },
  };
}

export default async function CategoryPage({ params }: { params: Params }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  const products = await getProductsByCategory(slug);
  const showCas = products.some((p) => p.casNumber);
  const showApplication = products.some((p) => p.application);

  // Group products by their sub-group heading, preserving order.
  const groups: { name: string; items: typeof products }[] = [];
  for (const p of products) {
    const g = p.group || "";
    let bucket = groups.find((x) => x.name === g);
    if (!bucket) {
      bucket = { name: g, items: [] };
      groups.push(bucket);
    }
    bucket.items.push(p);
  }

  return (
    <>
      <PageHero
        title={category.name}
        subtitle={category.shortDescription}
        image={IMG.banner}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: category.name }]}
      />

      <section className="bg-white">
        <div className="container-page py-14 md:py-16">
          <div className="grid gap-8 lg:grid-cols-[290px_1fr] lg:gap-12">
            {/* Left category sidebar */}
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="overflow-hidden rounded-2xl border border-[#dbe5e8] bg-offwhite p-2">
                <p className="px-3 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-navy-deep/50">
                  Product Categories
                </p>
                <nav className="flex flex-col gap-0.5" aria-label="Product categories">
                  {CATEGORIES.map((c) => {
                    const active = c.slug === slug;
                    return (
                      <Link
                        key={c.slug}
                        href={`/products/${c.slug}`}
                        aria-current={active ? "page" : undefined}
                        className={`group flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                          active
                            ? "bg-white font-semibold text-teal shadow-sm ring-1 ring-teal/20"
                            : "text-navy-deep hover:bg-white/70 hover:text-teal"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span className={`h-1.5 w-1.5 rounded-full ${active ? "bg-teal" : "bg-navy-deep/25 group-hover:bg-teal"}`} />
                          {c.name}
                        </span>
                        <ChevronRight className={`h-4 w-4 shrink-0 transition-transform ${active ? "text-teal" : "text-navy-deep/30 group-hover:translate-x-0.5 group-hover:text-teal"}`} />
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="mt-4 rounded-2xl bg-navy-deep p-5 text-white">
                <p className="font-semibold">Need a specific product?</p>
                <p className="mt-1 text-sm text-[#c9d8df]">
                  Share your requirement and our team will identify suitable options.
                </p>
                <Link href="/contact" className="btn-primary mt-4 w-full justify-center">
                  Send Inquiry <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>

            {/* Right content */}
            <div className="min-w-0">
              <p className="eyebrow">OUR PRODUCTS</p>
              <h2 className="section-title mt-2">{category.name}</h2>
              <p className="mt-4 max-w-3xl text-[#4a5a68]">{category.intro}</p>

              {products.length > 0 ? (
                <>
                  <div className="mt-8 space-y-8">
                    {groups.map((grp) => (
                      <div key={grp.name || "default"}>
                        {grp.name && (
                          <h3 className="mb-3 flex items-center gap-2 text-lg font-semibold text-navy-deep">
                            <span className="h-4 w-1 rounded-full bg-teal" />
                            {grp.name}
                            <span className="text-sm font-medium text-[#7a8b98]">({grp.items.length})</span>
                          </h3>
                        )}
                        <div className="overflow-hidden rounded-xl border border-[#dbe5e8]">
                          <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                              <thead>
                                <tr className="bg-navy-deep text-left text-white">
                                  <th className="px-4 py-3.5 font-semibold">Product Name</th>
                                  {showCas && <th className="px-4 py-3.5 font-semibold">CAS Number</th>}
                                  {showApplication && <th className="px-4 py-3.5 font-semibold">Application</th>}
                                  <th className="px-4 py-3.5 text-right font-semibold">Enquiry</th>
                                </tr>
                              </thead>
                              <tbody>
                                {grp.items.map((p, i) => (
                                  <tr key={p.id} className={i % 2 ? "bg-offwhite/60" : "bg-white"}>
                                    <td className="px-4 py-3 font-semibold text-navy-deep">{p.name}</td>
                                    {showCas && <td className="px-4 py-3 text-[#4a5a68]">{p.casNumber || "—"}</td>}
                                    {showApplication && <td className="px-4 py-3 text-[#4a5a68]">{p.application || "—"}</td>}
                                    <td className="px-4 py-3 text-right">
                                      <Link
                                        href={`/contact?product=${encodeURIComponent(p.name)}${p.casNumber ? `&cas=${encodeURIComponent(p.casNumber)}` : ""}`}
                                        className="inline-flex items-center gap-1 whitespace-nowrap text-xs font-semibold text-teal hover:underline"
                                      >
                                        <MessageSquarePlus className="h-3.5 w-3.5" /> Enquire
                                      </Link>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="mt-4 text-xs text-[#7a8b98]">
                    Listing is indicative. Availability, grade and documentation are confirmed per requirement.
                  </p>
                </>
              ) : (
                <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#ccd9de] bg-offwhite px-6 py-16 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-teal shadow-sm">
                    <PackageSearch className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-navy-deep">Products available on request</h3>
                  <p className="mt-2 max-w-md text-sm text-[#4a5a68]">
                    Share your requirement for {category.name.toLowerCase()} and our team will identify suitable options from
                    our sourcing network.
                  </p>
                  <Link href="/contact" className="btn-primary mt-6">
                    Share Your Requirement <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <CtaSection
        heading={`Need a ${category.name} Product?`}
        body="Share the product name, specification, quantity and destination and our team will get back to you shortly."
      />
    </>
  );
}
