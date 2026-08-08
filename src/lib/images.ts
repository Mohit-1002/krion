/**
 * Hero / section imagery. These are the same Unsplash sources referenced in the
 * company's original site. Swap for licensed brand photography before launch, or
 * host on Cloudinary and update these URLs.
 */
export const IMG = {
  hero: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1920&q=80",
  about: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=1200&q=80",
  partnership: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80",
  quality: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1200&q=80",
  global: "https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=1920&q=80",
  manufacturing: "https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=1200&q=80",
  lab: "https://images.unsplash.com/photo-1554475901-4538ddfbccc2?auto=format&fit=crop&w=1200&q=80",
  banner: "https://images.unsplash.com/photo-1494412651409-8963ce7935a7?auto=format&fit=crop&w=1920&q=80",
};

// Representative image per category slug (used on cards when no DB image is set).
export const CATEGORY_IMAGES: Record<string, string> = {
  "pharmaceutical-intermediates": "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=900&q=80",
  "fine-chemicals": "https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?auto=format&fit=crop&w=900&q=80",
  "specialty-chemicals": "https://images.unsplash.com/photo-1616196334218-3b1b6f1e1b0b?auto=format&fit=crop&w=900&q=80",
  "pharmaceutical-excipients": "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?auto=format&fit=crop&w=900&q=80",
  "nutraceutical-ingredients": "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=80",
  "herbal-extracts-phytoextracts": "https://images.unsplash.com/photo-1471193945509-9ad0617afabf?auto=format&fit=crop&w=900&q=80",
  "essential-oils-aroma-chemicals": "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=80",
  "feed-ingredients": "https://images.unsplash.com/photo-1560493676-04071c5f467b?auto=format&fit=crop&w=900&q=80",
};

export function categoryImage(slug: string, dbImage?: string | null): string | undefined {
  return dbImage || CATEGORY_IMAGES[slug];
}
