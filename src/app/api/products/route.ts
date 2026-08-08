// Deprecated: products are now read via Firestore REST in src/lib/products.ts.
export function GET() {
  return new Response("Gone", { status: 410 });
}
