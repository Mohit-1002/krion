// Deprecated: product writes are now done client-side via the Firebase SDK.
export function GET() {
  return new Response("Gone", { status: 410 });
}
