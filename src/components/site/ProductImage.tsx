import Image from "next/image";
import { FlaskConical } from "lucide-react";
import { cn } from "@/lib/utils";

export function ProductImage({
  src,
  alt,
  className,
  sizes,
  priority = false,
}: {
  src?: string | null;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (!src) {
    return (
      <div
        className={cn(
          "flex items-center justify-center bg-gradient-to-br from-navy via-navy-deep to-[#0a3d5c]",
          className
        )}
        aria-label={`${alt} — no image available`}
        role="img"
      >
        <FlaskConical className="h-1/3 w-1/3 max-h-16 max-w-16 text-teal-light/50" />
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes || "(max-width: 768px) 100vw, 33vw"}
      priority={priority}
      className={cn("object-cover", className)}
    />
  );
}
