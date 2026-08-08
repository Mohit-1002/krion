import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { InquiryForm } from "@/components/site/InquiryForm";
import { CONTACT } from "@/lib/content";
import { IMG } from "@/lib/images";

export const metadata: Metadata = {
  title: "Contact Us — Tell Us What You Need",
  description:
    "Share your product name, CAS number, specification, quantity, application and destination. Krion International — Ahmedabad, Gujarat, India.",
  alternates: { canonical: "/contact" },
};

type SearchParams = Promise<{ product?: string; cas?: string }>;

export default async function ContactPage({ searchParams }: { searchParams: SearchParams }) {
  const { product = "", cas = "" } = await searchParams;
  const waHref = `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(
    "Hello Krion International, I have a product requirement."
  )}`;

  return (
    <>
      <PageHero
        title="Tell Us What You Need."
        subtitle="Share your requirement and our team will help you identify the right sourcing solution."
        image={IMG.banner}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <section className="bg-white">
        <div className="container-page grid gap-12 py-20 md:py-24 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <p className="eyebrow">GET IN TOUCH</p>
            <h2 className="section-title mt-3">Share Your Requirement</h2>
            <p className="mt-4 text-[#4a5a68]">
              Share product name, CAS number, specification, quantity, application, destination and documentation
              requirements. We respond as promptly as possible.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-teal/10 text-teal">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-navy-deep">Email</p>
                  <a href={`mailto:${CONTACT.email}`} className="text-sm text-[#4a5a68] hover:text-teal">{CONTACT.email}</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-teal/10 text-teal">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-navy-deep">Location</p>
                  <p className="text-sm text-[#4a5a68]">{CONTACT.location}</p>
                </div>
              </div>
              <a href={waHref} target="_blank" rel="noopener noreferrer" className="flex items-start gap-4 group">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#25D366]/10 text-[#128C7E]">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-navy-deep group-hover:text-teal">WhatsApp</p>
                  <p className="text-sm text-[#4a5a68]">Chat with our team</p>
                </div>
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-[#e2ecef] bg-offwhite p-6 shadow-sm sm:p-8">
            <InquiryForm presetProduct={product} />
          </div>
        </div>
      </section>
    </>
  );
}
