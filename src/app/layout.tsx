import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Toaster } from "sonner";
import { SITE_URL } from "@/lib/utils";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Krion International | Chemical & Ingredient Sourcing — Guided by Trust",
    template: "%s | Krion International",
  },
  description:
    "Krion International is an India-based chemical and ingredient solutions company connecting customers with dependable pharmaceutical, chemical, nutraceutical, botanical and specialty ingredients.",
  keywords: [
    "chemical supplier India",
    "ingredient sourcing",
    "pharmaceutical intermediates",
    "specialty chemicals",
    "nutraceutical ingredients",
    "Ahmedabad chemical company",
  ],
  openGraph: {
    type: "website",
    siteName: "Krion International",
    title: "Krion International — Guided by Trust",
    description:
      "Reliable chemicallllllll and ingredient sourcing supported by responsible sourcing and quality-focused coordination.",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "Krion International — Guided by Trust",
    description:
      "Reliable chemical and ingredient sourcing supported by responsible sourcing and quality-focused coordination.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="font-sans">
        {children}
        <Toaster richColors position="top-center" closeButton />
      </body>
    </html>
  );
}
