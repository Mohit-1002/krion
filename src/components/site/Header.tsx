"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Mail, ArrowRight, ChevronDown } from "lucide-react";
import { Logo } from "./Logo";
import { navLinks } from "./nav-links";
import { CATEGORIES } from "@/lib/categories";
import { cn } from "@/lib/utils";

export function Header({
  email,
  location,
  ctaLabel = "Send Inquiry",
}: {
  email: string;
  location: string;
  ctaLabel?: string;
}) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mProducts, setMProducts] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Main bar */}
      <div
        className={cn(
          "border-b bg-white transition-all duration-300",
          scrolled ? "border-transparent shadow-[0_2px_20px_-8px_rgba(6,45,71,0.25)]" : "border-[#e6eef0]"
        )}
      >
        <div className="mx-auto flex h-[76px] w-full items-center justify-between gap-6 px-5 sm:px-8 lg:px-14">
          <Logo />

          <nav className="hidden items-center gap-4 xl:gap-6 lg:flex" aria-label="Primary">
            {navLinks.map((l) =>
              l.href === "/products" ? (
                <div
                  key={l.href}
                  className="relative"
                  onMouseEnter={() => setProductsOpen(true)}
                  onMouseLeave={() => setProductsOpen(false)}
                >
                  <Link
                    href="/products"
                    className={cn(
                      "relative inline-flex items-center gap-1 whitespace-nowrap text-[15px] font-semibold transition-colors",
                      isActive(l.href) ? "text-teal" : "text-navy-deep hover:text-teal"
                    )}
                  >
                    {l.label}
                    <ChevronDown className={cn("h-4 w-4 transition-transform", productsOpen && "rotate-180")} />
                    {isActive(l.href) && (
                      <motion.span layoutId="nav-underline" className="absolute -bottom-1.5 left-0 h-0.5 w-full rounded-full bg-teal" />
                    )}
                  </Link>

                  <AnimatePresence>
                    {productsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-4"
                      >
                        <div className="w-72 overflow-hidden rounded-xl border border-[#e2ecef] bg-white p-2 shadow-[0_20px_50px_-20px_rgba(6,45,71,0.35)]">
                          {CATEGORIES.map((c) => (
                            <Link
                              key={c.slug}
                              href={`/products/${c.slug}`}
                              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-navy-deep transition-colors hover:bg-offwhite hover:text-teal"
                            >
                              {c.name}
                            </Link>
                          ))}
                          <Link
                            href="/products"
                            className="mt-1 flex items-center justify-between rounded-lg bg-navy-deep px-3 py-2.5 text-sm font-semibold text-white hover:bg-navy"
                          >
                            View All Products <ArrowRight className="h-4 w-4" />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={l.href}
                  href={l.href}
                  className={cn(
                    "relative whitespace-nowrap text-[15px] font-semibold transition-colors",
                    isActive(l.href) ? "text-teal" : "text-navy-deep hover:text-teal"
                  )}
                >
                  {l.label}
                  {isActive(l.href) && (
                    <motion.span layoutId="nav-underline" className="absolute -bottom-1.5 left-0 h-0.5 w-full rounded-full bg-teal" />
                  )}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/contact" className="btn-primary hidden whitespace-nowrap px-5 py-2.5 lg:inline-flex">
              {ctaLabel} <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-navy/15 text-navy-deep lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-navy-deep text-white lg:hidden"
          >
            <div className="mx-auto flex h-[76px] w-full items-center justify-between px-5 sm:px-8">
              <Logo light />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="container-page mt-4 flex flex-col" aria-label="Mobile">
              {navLinks.map((l, i) =>
                l.href === "/products" ? (
                  <motion.div
                    key={l.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                    className="border-b border-white/10"
                  >
                    <div className="flex items-center justify-between">
                      <Link
                        href="/products"
                        className={cn("block py-4 text-2xl font-semibold", isActive(l.href) ? "text-teal-light" : "text-white")}
                      >
                        {l.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMProducts((v) => !v)}
                        aria-label="Toggle product categories"
                        className="p-2 text-white"
                      >
                        <ChevronDown className={cn("h-6 w-6 transition-transform", mProducts && "rotate-180")} />
                      </button>
                    </div>
                    <AnimatePresence>
                      {mProducts && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pb-3">
                            {CATEGORIES.map((c) => (
                              <Link
                                key={c.slug}
                                href={`/products/${c.slug}`}
                                className="block py-2.5 pl-3 text-base text-[#c9d8df] hover:text-teal-light"
                              >
                                {c.name}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                ) : (
                  <motion.div
                    key={l.href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                  >
                    <Link
                      href={l.href}
                      className={cn(
                        "block border-b border-white/10 py-4 text-2xl font-semibold",
                        isActive(l.href) ? "text-teal-light" : "text-white"
                      )}
                    >
                      {l.label}
                    </Link>
                  </motion.div>
                )
              )}
              <Link href="/contact" className="btn-primary mt-6">
                {ctaLabel} <ArrowRight className="h-4 w-4" />
              </Link>
              <a href={`mailto:${email}`} className="mt-6 inline-flex items-center gap-2 text-sm text-teal-light">
                <Mail className="h-4 w-4" /> {email}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
