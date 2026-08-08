"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Uses the real brand logo at /public/logo.png.
 * Save your logo there (transparent PNG recommended). Until it exists, it
 * gracefully falls back to a clean typographic wordmark.
 */
export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  // Handle the case where the image already errored before React attached onError.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <Link
      href="/"
      aria-label="Krion International — Home"
      className={cn("inline-flex shrink-0 items-center", className)}
    >
      {!failed ? (
        <span className={cn("inline-flex items-center", light && "rounded-md bg-white px-3 py-1.5")}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={ref}
            src="/logo.png"
            alt="Krion International — Guided by Trust"
            onError={() => setFailed(true)}
            className="h-12 w-auto md:h-14"
          />
        </span>
      ) : (
        <span className="inline-flex items-center gap-3">
          <span
            className={cn(
              "flex h-12 w-12 items-center justify-center rounded-lg text-xl font-extrabold shadow-sm",
              light ? "bg-white text-navy-deep" : "bg-navy-deep text-white"
            )}
          >
            K
          </span>
          <span className="leading-none">
            <span className={cn("block whitespace-nowrap text-2xl font-extrabold tracking-tight", light ? "text-white" : "text-navy-deep")}>
              KRION <span className={light ? "text-teal-light" : "text-teal"}>International</span>
            </span>
            <span className={cn("mt-1 block whitespace-nowrap text-[0.6rem] font-semibold uppercase tracking-[0.34em]", light ? "text-teal-light/80" : "text-slate-400")}>
              Guided by Trust
            </span>
          </span>
        </span>
      )}
    </Link>
  );
}
