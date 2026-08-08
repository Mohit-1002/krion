import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { IMG } from "@/lib/images";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms governing the use of the Krion International website.",
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms & Conditions" image={IMG.banner} breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]} />
      <section className="bg-white">
        <div className="container-page max-w-3xl space-y-5 py-16 text-[#4a5a68]">
          <p>
            By using this website you agree to these terms. Content is provided for general information about Krion
            International's sourcing and supply services.
          </p>
          <h2 className="text-xl font-semibold text-navy-deep">Product Information</h2>
          <p>
            Product listings represent categories and items available through our sourcing network. Availability,
            specification and documentation are confirmed on a per-requirement basis and are subject to product availability
            and manufacturer capability.
          </p>
          <h2 className="text-xl font-semibold text-navy-deep">No Warranty</h2>
          <p>
            Information is provided in good faith. Nothing on this site constitutes a binding offer; enquiries are handled
            individually.
          </p>
          <p className="text-sm text-[#7a8b98]">This is a general template. Please review with legal counsel before launch.</p>
        </div>
      </section>
    </>
  );
}
