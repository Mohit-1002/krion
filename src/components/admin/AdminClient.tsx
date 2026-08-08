"use client";

import dynamic from "next/dynamic";

// Load the Firebase-powered admin only in the browser (ssr: false), so Firebase
// never initializes during the production build / prerender.
const FirebaseAdmin = dynamic(() => import("./FirebaseAdmin").then((m) => m.FirebaseAdmin), {
  ssr: false,
  loading: () => (
    <div className="flex min-h-screen items-center justify-center bg-slate-900 text-slate-300">Loading admin…</div>
  ),
});

export default function AdminClient() {
  return <FirebaseAdmin />;
}
