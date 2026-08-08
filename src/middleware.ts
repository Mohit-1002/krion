import { NextResponse } from "next/server";

// Admin is now protected client-side via Firebase Auth + Firestore security rules,
// so middleware is disabled (matcher intentionally matches nothing).
export function middleware() {
  return NextResponse.next();
}

export const config = { matcher: ["/__mw_disabled"] };
