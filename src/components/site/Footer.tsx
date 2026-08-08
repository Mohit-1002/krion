import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { Logo } from "./Logo";

type Cat = { name: string; slug: string };

export function Footer({
  email,
  location,
  about,
  categories,
}: {
  email: string;
  location: string;
  about: string;
  categories: Cat[];
}) {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-navy-deep text-[#c9d8df]">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:pr-6">
          <Logo light />
          <p className="mt-5 text-sm leading-relaxed text-[#a9bdc7]">{about}</p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">Company</h3>
          <ul className="space-y-3 text-sm">
            <li><Link href="/about" className="hover:text-teal-light">About Us</Link></li>
            <li><Link href="/quality-compliance" className="hover:text-teal-light">Quality & Compliance</Link></li>
            <li><Link href="/manufacturing" className="hover:text-teal-light">Manufacturing</Link></li>
            <li><Link href="/sourcing" className="hover:text-teal-light">Sourcing & Supply</Link></li>
            <li><Link href="/global-markets" className="hover:text-teal-light">Global Markets</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">Products</h3>
          <ul className="space-y-3 text-sm">
            {categories.slice(0, 6).map((c) => (
              <li key={c.slug}>
                <Link href={`/products/${c.slug}`} className="hover:text-teal-light">
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/products" className="font-semibold text-teal-light">
                View all products →
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-bold uppercase tracking-widest text-white">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-light" /> {location}
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-teal-light" />
              <a href={`mailto:${email}`} className="hover:text-teal-light">{email}</a>
            </li>
          </ul>
          <Link href="/contact" className="btn-primary mt-6">Share Your Requirement</Link>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-6 text-xs text-[#8ba3af] sm:flex-row">
          <p>© {year} Krion International. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="hover:text-teal-light">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-teal-light">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
