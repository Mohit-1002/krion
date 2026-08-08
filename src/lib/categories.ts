// Fixed category list (products reference these by slug). Edit here to change
// categories — they rarely change, so they live in code (not the database).

export type Category = {
  slug: string;
  name: string;
  shortDescription: string;
  intro: string;
};

export const CATEGORIES: Category[] = [
  {
    slug: "pharmaceutical-intermediates",
    name: "Pharmaceutical Intermediates",
    shortDescription: "Specialized building blocks and intermediates.",
    intro:
      "Pharmaceutical intermediates are the specialized building blocks used in the synthesis of active pharmaceutical ingredients. Krion International supports sourcing and supply of intermediates against your specification, quantity and application.",
  },
  {
    slug: "fine-chemicals",
    name: "Fine Chemicals",
    shortDescription: "For research, pharmaceutical and industrial use.",
    intro:
      "Fine chemicals for research, pharmaceutical and industrial applications, sourced against your required grade and specification through our supply network.",
  },
  {
    slug: "specialty-chemicals",
    name: "Specialty Chemicals",
    shortDescription: "Performance-oriented chemical solutions.",
    intro:
      "Performance-oriented specialty chemicals supporting diverse industrial applications. Share your requirement for suitable sourcing options.",
  },
  {
    slug: "pharmaceutical-excipients",
    name: "Pharmaceutical Excipients",
    shortDescription: "Functional formulation ingredients.",
    intro:
      "Pharmaceutical excipients support the stability, delivery and performance of formulations across solid, liquid and semi-solid dosage forms. We supply excipients against your specification and documentation requirements.",
  },
  {
    slug: "nutraceutical-ingredients",
    name: "Nutraceutical Ingredients",
    shortDescription: "Nutrition and wellness ingredients.",
    intro:
      "Nutraceutical ingredients for nutrition and wellness products, supplied against your required grade, specification and application.",
  },
  {
    slug: "herbal-extracts-phytoextracts",
    name: "Herbal Extracts & Phytoextracts",
    shortDescription: "Botanical and standardized extracts.",
    intro:
      "Botanical and standardized herbal extracts and phytoextracts for nutraceutical, food and personal care applications, sourced to your specification.",
  },
  {
    slug: "essential-oils-aroma-chemicals",
    name: "Essential Oils & Aroma Chemicals",
    shortDescription: "Natural oils and aroma ingredients.",
    intro:
      "Natural essential oils and aroma chemicals for flavour, fragrance and personal care applications. Share your requirement for suitable options.",
  },
  {
    slug: "feed-ingredients",
    name: "Feed Ingredients",
    shortDescription: "Selected animal nutrition ingredients.",
    intro:
      "Selected feed ingredients for animal nutrition, supplied against your required specification and application.",
  },
];

export function getCategory(slug: string): Category | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}

export function categoryName(slug: string): string {
  return getCategory(slug)?.name ?? slug;
}
