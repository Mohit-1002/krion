import type { Metadata } from "next";
import { PageHero } from "@/components/site/PageHero";
import { IMG } from "@/lib/images";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Krion International handles the information you share through our website and inquiry forms.",
  alternates: { canonical: "/privacy-policy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" image={IMG.banner} breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <section className="bg-white">
        <div className="container-page prose-krion max-w-3xl space-y-5 py-16 text-[#4a5a68]">
          <p>
            This Privacy Policy explains how Krion International handles information you provide through our website,
            including details submitted via inquiry and contact forms.
          </p>
          <h2 className="text-xl font-semibold text-navy-deep">Information We Collect</h2>
          <p>
            When you submit a requirement, we collect the details you choose to share — such as your name, company, email,
            phone, product interest and message — so that we can respond to your enquiry.
          </p>
          <h2 className="text-xl font-semibold text-navy-deep">How We Use It</h2>
          <p>
            We use your information solely to respond to your enquiry, coordinate sourcing and supply, and maintain business
            communication. We do not sell your information.
          </p>
          <h2 className="text-xl font-semibold text-navy-deep">Contact</h2>
          <p>For any privacy questions, email info@krioninternational.com.</p>
          <p className="text-sm text-[#7a8b98]">This is a general template. Please review with legal counsel before launch.</p>
        </div>
      </section>
    </>
  );
}
