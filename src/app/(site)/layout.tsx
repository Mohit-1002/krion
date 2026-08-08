import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ScrollProgress } from "@/components/site/ScrollProgress";
import { BackToTop } from "@/components/site/BackToTop";
import { FloatingInquiry } from "@/components/site/FloatingInquiry";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { CONTACT, FOOTER_ABOUT } from "@/lib/content";
import { CATEGORIES } from "@/lib/categories";
import { SITE_URL } from "@/lib/utils";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const categories = CATEGORIES.map((c) => ({ name: c.name, slug: c.slug }));

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "Krion International",
        url: SITE_URL,
        slogan: "Guided by Trust",
        email: CONTACT.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Ahmedabad",
          addressRegion: "Gujarat",
          addressCountry: "IN",
        },
        description:
          "India-based chemical and ingredient solutions company focused on responsible sourcing, quality-focused coordination and reliable supply.",
      },
      { "@type": "WebSite", name: "Krion International", url: SITE_URL },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ScrollProgress />
      <Header email={CONTACT.email} location={CONTACT.location} />
      <main className="pt-[76px]">{children}</main>
      <Footer email={CONTACT.email} location={CONTACT.location} about={FOOTER_ABOUT} categories={categories} />
      <BackToTop />
      <WhatsAppButton />
      <FloatingInquiry />
    </>
  );
}
