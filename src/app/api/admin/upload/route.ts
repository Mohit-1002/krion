// Deprecated: no product images / uploads in the current design.
export function GET() {
  return new Response("Gone", { status: 410 });
}
