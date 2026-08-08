// Deprecated: inquiries are emailed (no database).
export function GET() {
  return new Response("Gone", { status: 410 });
}
