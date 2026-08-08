// Deprecated: categories are a static list now.
export function GET() {
  return new Response("Gone", { status: 410 });
}
