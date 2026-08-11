import "server-only";
import { PRODUCT_SEED } from "./product-data";
import { slugify } from "./utils";

// Server-side product reads via the Firestore REST API — no heavy SDK, SEO-friendly.
// Requires Firestore security rules to allow public read of the `products` collection.

export type Product = {
  id: string;
  name: string;
  category: string; // category slug
  group: string; // sub-group heading
  casNumber: string;
  grade: string;
  application: string;
  packaging: string;
  featured: boolean;
  active: boolean;
  order: number;
};

type FsValue = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  booleanValue?: boolean;
};

type FsDocument = {
  name: string; // projects/.../documents/products/<id>
  fields?: Record<string, FsValue>;
};

const PROJECT = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
const KEY = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;

const str = (f?: FsValue): string => f?.stringValue ?? "";
const bool = (f?: FsValue): boolean => f?.booleanValue ?? false;
const int = (f?: FsValue): number =>
  f?.integerValue !== undefined ? parseInt(f.integerValue, 10) : f?.doubleValue ?? 0;

function mapDoc(doc: FsDocument): Product {
  const id = doc.name.split("/").pop() || "";
  const f = doc.fields || {};
  return {
    id,
    name: str(f.name),
    category: str(f.category),
    group: str(f.group),
    casNumber: str(f.casNumber),
    grade: str(f.grade),
    application: str(f.application),
    packaging: str(f.packaging),
    featured: bool(f.featured),
    active: f.active?.booleanValue ?? true, // default visible
    order: int(f.order),
  };
}

function seedProducts(): Product[] {
  return PRODUCT_SEED.map((p, i) => ({
    id: `seed-${slugify(p.name)}`,
    name: p.name,
    category: p.category,
    group: p.group ?? "",
    casNumber: p.casNumber ?? "",
    grade: p.grade ?? "",
    application: p.application ?? "",
    packaging: p.packaging ?? "",
    featured: Boolean(p.featured),
    active: true,
    order: i,
  }));
}

async function fetchFirestore(): Promise<Product[]> {
  if (!PROJECT || !KEY) return [];
  const base = `https://firestore.googleapis.com/v1/projects/${PROJECT}/databases/(default)/documents/products`;
  const products: Product[] = [];
  let pageToken: string | undefined;
  try {
    do {
      const url = new URL(base);
      url.searchParams.set("pageSize", "300");
      url.searchParams.set("key", KEY);
      if (pageToken) url.searchParams.set("pageToken", pageToken);
      const res = await fetch(url.toString(), { next: { revalidate: 60 } });
      if (!res.ok) break;
      const data: { documents?: FsDocument[]; nextPageToken?: string } = await res.json();
      for (const doc of data.documents || []) products.push(mapDoc(doc));
      pageToken = data.nextPageToken;
    } while (pageToken);
  } catch {
    return products;
  }
  return products;
}

/**
 * All products = the static Excel catalog (product-data.ts) merged with any
 * products managed in Firestore. Firestore entries override the seed by
 * name + category, so admins can edit or hide (active:false) seeded items.
 */
export async function getAllProducts(): Promise<Product[]> {
  const firestore = await fetchFirestore();
  const map = new Map<string, Product>();
  const key = (p: Product) => `${slugify(p.name)}|${p.category}`;
  for (const p of seedProducts()) map.set(key(p), p);
  for (const p of firestore) map.set(key(p), p); // Firestore wins

  return [...map.values()]
    .filter((p) => p.active && p.name)
    .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));
}

export async function getProductsByCategory(slug: string): Promise<Product[]> {
  const all = await getAllProducts();
  return all.filter((p) => p.category === slug);
}

export async function getCategoryCounts(): Promise<Record<string, number>> {
  const all = await getAllProducts();
  const counts: Record<string, number> = {};
  for (const p of all) counts[p.category] = (counts[p.category] || 0) + 1;
  return counts;
}
