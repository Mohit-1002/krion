"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Renders `primary` (e.g. a local /public file the user can drop in) and, if it
 * fails to load, falls back to `fallback`. Fills its (relative) parent.
 */
export function FallbackImage({
  primary,
  fallback,
  alt,
  className,
}: {
  primary: string;
  fallback: string;
  alt: string;
  className?: string;
}) {
  const [src, setSrc] = useState(primary);
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      onError={() => src !== fallback && setSrc(fallback)}
      className={cn("absolute inset-0 h-full w-full object-cover", className)}
    />
  );
}
