"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";

type Cat = { name: string; slug: string };

export function ProductFilters({ categories }: { categories: Cat[] }) {
  const router = useRouter();
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [isPending, startTransition] = useTransition();
  const debounce = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const category = params.get("category") ?? "";
  const sort = params.get("sort") ?? "featured";

  const push = (next: Record<string, string>) => {
    const sp = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(next)) {
      if (v) sp.set(k, v);
      else sp.delete(k);
    }
    startTransition(() => router.push(`/products?${sp.toString()}`, { scroll: false }));
  };

  useEffect(() => {
    if (debounce.current) clearTimeout(debounce.current);
    debounce.current = setTimeout(() => {
      if ((params.get("q") ?? "") !== q) push({ q });
    }, 350);
    return () => debounce.current && clearTimeout(debounce.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const select =
    "rounded-lg border border-[#ccd9de] bg-white px-3 py-2.5 text-sm text-navy-deep focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal-light/40";

  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center">
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8ba3af]" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search products, chemicals or CAS number..."
          aria-label="Search products"
          className="w-full rounded-lg border border-[#ccd9de] bg-white py-2.5 pl-10 pr-9 text-sm text-navy-deep placeholder:text-[#8ba3af] focus:border-teal focus:outline-none focus:ring-2 focus:ring-teal-light/40"
        />
        {q && (
          <button
            onClick={() => setQ("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8ba3af] hover:text-navy-deep"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <select value={category} onChange={(e) => push({ category: e.target.value })} className={select} aria-label="Filter by category">
        <option value="">All Categories</option>
        {categories.map((c) => (
          <option key={c.slug} value={c.slug}>{c.name}</option>
        ))}
      </select>

      <select value={sort} onChange={(e) => push({ sort: e.target.value })} className={select} aria-label="Sort products">
        <option value="featured">Featured</option>
        <option value="az">A–Z</option>
        <option value="newest">Newest</option>
      </select>

      {isPending && <span className="text-xs text-[#8ba3af]">Updating…</span>}
    </div>
  );
}
