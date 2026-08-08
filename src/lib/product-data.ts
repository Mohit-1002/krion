// Product catalog shown on the site (no database needed). Grouped by category slug.
// The admin panel (Firestore) can add more or override these by name + category.
//
// NOTE: The items below are an editable STARTER SET (real substances / real CAS
// numbers) so the category tables are populated. Replace them with your own
// "Product List1.xlsx" data — just edit the rows here (or send the list as CSV
// and it will be dropped in for you).
//
// Category slugs (must match src/lib/categories.ts):
//   pharmaceutical-intermediates, fine-chemicals, specialty-chemicals,
//   pharmaceutical-excipients, nutraceutical-ingredients,
//   herbal-extracts-phytoextracts, essential-oils-aroma-chemicals, feed-ingredients

export type SeedProduct = {
  name: string;
  category: string; // category slug
  casNumber?: string;
  grade?: string;
  application?: string;
  packaging?: string;
  featured?: boolean;
};

export const PRODUCT_SEED: SeedProduct[] = [
  // ── Pharmaceutical Intermediates ──────────────────────────────
  { name: "Paracetamol (Acetaminophen)", category: "pharmaceutical-intermediates", casNumber: "103-90-2", application: "Analgesic / antipyretic active ingredient", featured: true },
  { name: "4-Aminophenol", category: "pharmaceutical-intermediates", casNumber: "123-30-8", application: "Key intermediate in paracetamol synthesis" },
  { name: "Salicylic Acid", category: "pharmaceutical-intermediates", casNumber: "69-72-7", application: "Intermediate for pharmaceuticals and personal care" },
  { name: "Ibuprofen", category: "pharmaceutical-intermediates", casNumber: "15687-27-1", application: "Non-steroidal anti-inflammatory active ingredient" },
  { name: "Benzocaine", category: "pharmaceutical-intermediates", casNumber: "94-09-7", application: "Local anaesthetic intermediate" },

  // ── Fine Chemicals ────────────────────────────────────────────
  { name: "Citric Acid Anhydrous", category: "fine-chemicals", casNumber: "77-92-9", application: "Acidulant, chelating and buffering agent", featured: true },
  { name: "Acetic Acid Glacial", category: "fine-chemicals", casNumber: "64-19-7", application: "Solvent and chemical intermediate" },
  { name: "Oxalic Acid", category: "fine-chemicals", casNumber: "144-62-7", application: "Bleaching, cleaning and metal treatment" },
  { name: "Sodium Benzoate", category: "fine-chemicals", casNumber: "532-32-1", application: "Preservative and intermediate" },
  { name: "Tartaric Acid", category: "fine-chemicals", casNumber: "87-69-4", application: "Acidulant and stabiliser" },

  // ── Specialty Chemicals ───────────────────────────────────────
  { name: "Titanium Dioxide", category: "specialty-chemicals", casNumber: "13463-67-7", application: "White pigment and opacifier", featured: true },
  { name: "Zinc Oxide", category: "specialty-chemicals", casNumber: "1314-13-2", application: "UV protection, rubber and personal care" },
  { name: "Sodium Lauryl Sulfate", category: "specialty-chemicals", casNumber: "151-21-3", application: "Surfactant and foaming agent" },
  { name: "Calcium Chloride", category: "specialty-chemicals", casNumber: "10043-52-4", application: "Desiccant, de-icing and industrial use" },
  { name: "Propylene Glycol", category: "specialty-chemicals", casNumber: "57-55-6", application: "Solvent, humectant and carrier" },

  // ── Pharmaceutical Excipients ─────────────────────────────────
  { name: "Microcrystalline Cellulose", category: "pharmaceutical-excipients", casNumber: "9004-34-6", application: "Binder, filler and disintegrant", featured: true },
  { name: "Lactose Monohydrate", category: "pharmaceutical-excipients", casNumber: "64044-51-5", application: "Diluent / filler in tablets and capsules" },
  { name: "Magnesium Stearate", category: "pharmaceutical-excipients", casNumber: "557-04-0", application: "Lubricant and anti-adherent" },
  { name: "Povidone (PVP K30)", category: "pharmaceutical-excipients", casNumber: "9003-39-8", application: "Binder and film former" },
  { name: "Croscarmellose Sodium", category: "pharmaceutical-excipients", casNumber: "74811-65-7", application: "Super-disintegrant for tablets and capsules" },
  { name: "Colloidal Silicon Dioxide", category: "pharmaceutical-excipients", casNumber: "7631-86-9", application: "Glidant and anti-caking agent" },

  // ── Nutraceutical Ingredients ─────────────────────────────────
  { name: "Ascorbic Acid (Vitamin C)", category: "nutraceutical-ingredients", casNumber: "50-81-7", application: "Antioxidant and nutritional supplement", featured: true },
  { name: "Calcium Carbonate", category: "nutraceutical-ingredients", casNumber: "471-34-1", application: "Calcium source and antacid" },
  { name: "Zinc Sulfate Monohydrate", category: "nutraceutical-ingredients", casNumber: "7446-19-7", application: "Zinc supplement" },
  { name: "Biotin", category: "nutraceutical-ingredients", casNumber: "58-85-5", application: "Vitamin B7 for nutrition and wellness" },
  { name: "Nicotinamide (Vitamin B3)", category: "nutraceutical-ingredients", casNumber: "98-92-0", application: "Vitamin supplement" },

  // ── Herbal Extracts & Phytoextracts ───────────────────────────
  { name: "Curcumin (Turmeric Extract)", category: "herbal-extracts-phytoextracts", casNumber: "458-37-7", application: "Standardised turmeric extract", featured: true },
  { name: "Green Tea Extract (EGCG)", category: "herbal-extracts-phytoextracts", casNumber: "989-51-5", application: "Antioxidant polyphenol extract" },
  { name: "Quercetin", category: "herbal-extracts-phytoextracts", casNumber: "117-39-5", application: "Flavonoid for nutraceutical use" },
  { name: "Rutin", category: "herbal-extracts-phytoextracts", casNumber: "153-18-4", application: "Bioflavonoid extract" },
  { name: "Boswellia Serrata Extract", category: "herbal-extracts-phytoextracts", application: "Standardised botanical extract" },

  // ── Essential Oils & Aroma Chemicals ──────────────────────────
  { name: "Menthol", category: "essential-oils-aroma-chemicals", casNumber: "89-78-1", application: "Flavour, fragrance and topical use", featured: true },
  { name: "Eucalyptol (1,8-Cineole)", category: "essential-oils-aroma-chemicals", casNumber: "470-82-6", application: "Aroma and personal care" },
  { name: "Vanillin", category: "essential-oils-aroma-chemicals", casNumber: "121-33-5", application: "Flavour and fragrance ingredient" },
  { name: "Limonene", category: "essential-oils-aroma-chemicals", casNumber: "138-86-3", application: "Citrus aroma and solvent" },
  { name: "Citral", category: "essential-oils-aroma-chemicals", casNumber: "5392-40-5", application: "Lemon aroma chemical" },

  // ── Feed Ingredients ──────────────────────────────────────────
  { name: "DL-Methionine", category: "feed-ingredients", casNumber: "59-51-8", application: "Essential amino acid for animal nutrition", featured: true },
  { name: "L-Lysine HCl", category: "feed-ingredients", casNumber: "657-27-2", application: "Essential amino acid feed additive" },
  { name: "Choline Chloride", category: "feed-ingredients", casNumber: "67-48-1", application: "Feed additive / vitamin source" },
  { name: "Betaine Anhydrous", category: "feed-ingredients", casNumber: "107-43-7", application: "Methyl donor and osmolyte for feed" },
  { name: "Calcium Propionate", category: "feed-ingredients", casNumber: "4075-81-4", application: "Preservative / mould inhibitor in feed" },
];
