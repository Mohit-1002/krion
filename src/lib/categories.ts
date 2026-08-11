// Fixed category list (products reference these by slug), configured from the
// company's product sheet. Order here controls the display order everywhere.

export type Category = {
  slug: string;
  name: string;
  shortDescription: string;
  intro: string;
};

export const CATEGORIES: Category[] = [
  {
    slug: "excipients",
    name: "Excipients",
    shortDescription: "Pharma & nutraceutical excipients and ingredients.",
    intro:
      "Functional excipients and ingredients supporting pharmaceutical and nutraceutical formulations. Share your specification, grade and quantity for suitable options.",
  },
  {
    slug: "api-intermediates",
    name: "API Intermediates",
    shortDescription: "Intermediates for API synthesis.",
    intro:
      "Intermediates supporting the synthesis of active pharmaceutical ingredients. Share your product, specification and quantity for sourcing support.",
  },
  {
    slug: "fine-chemicals",
    name: "Fine Chemicals",
    shortDescription: "Intermediates and derivatives for synthesis.",
    intro:
      "Fine chemicals and intermediates across bromine, lithium, pyridine, boronic acid, organosilane and related derivatives. Share your requirement for suitable options.",
  },
  {
    slug: "specialty-chemicals",
    name: "Specialty Chemicals",
    shortDescription: "Performance-oriented specialty chemicals.",
    intro:
      "Performance-oriented specialty chemicals for diverse applications. Share your requirement for suitable sourcing options.",
  },
  {
    slug: "herbal-extract-phytochemicals",
    name: "Herbal Extract & Phytochemicals",
    shortDescription: "Standardized extracts and phytochemicals.",
    intro:
      "Standardized herbal extracts and phytochemical active ingredients for nutraceutical and wellness applications. Share your specification for suitable options.",
  },
  {
    slug: "essential-oils-aroma-chemicals",
    name: "Essential Oils & Aroma Chemicals",
    shortDescription: "Natural oils and aroma ingredients.",
    intro:
      "Natural essential oils and aroma chemicals for flavour, fragrance and personal care applications. Share your requirement for suitable options.",
  },
  {
    slug: "requirement-based-sourcing",
    name: "Requirement-Based Sourcing",
    shortDescription: "Sourcing beyond the published portfolio.",
    intro:
      "Products beyond the published portfolio may be evaluated through our network. Share your requirement and our team will explore suitable sourcing options.",
  },
];

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function categoryName(slug: string): string {
  return getCategory(slug)?.name ?? slug;
}
