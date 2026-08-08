// Deprecated: inquiries are emailed (no database). See src/app/api/inquiries/route.ts.
export function GET() {
  return new Response("Gone", { status: 410 });
}
