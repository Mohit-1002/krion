import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductImage } from "./ProductImage";

export type ProductCardData = {
  name: string;
  slug: string;
  shortDescription?: string | null;
  imageUrl?: string | null;
  casNumber?: string | null;
  featured?: boolean;
  category?: { name: string } | null;
};

export function ProductCard({ product }: { product: ProductCardData }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-[#dbe5e8] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <ProductImage
          src={product.imageUrl}
          alt={product.name}
          className="transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width:768px) 50vw, 25vw"
        />
        {product.featured && (
          <span className="absolute left-3 top-3 rounded-full bg-teal px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            Featured
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {product.category?.name && (
          <span className="text-[11px] font-semibold uppercase tracking-wider text-teal">{product.category.name}</span>
        )}
        <h3 className="mt-1 text-base font-semibold text-navy-deep">{product.name}</h3>
        {product.casNumber && <p className="mt-0.5 text-xs text-[#7a8b98]">CAS {product.casNumber}</p>}
        {product.shortDescription && (
          <p className="mt-2 line-clamp-2 text-sm text-[#4a5a68]">{product.shortDescription}</p>
        )}
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal">
          View Details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
