// Deprecated: authentication now handled by Firebase Auth on the client.
export function GET() {
  return new Response("Gone", { status: 410 });
}
