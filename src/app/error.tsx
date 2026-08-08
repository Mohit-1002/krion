"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RefreshCw } from "lucide-react";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-navy-deep px-6 text-center text-white">
      <p className="text-sm font-bold uppercase tracking-[0.3em] text-teal-light">500</p>
      <h1 className="mt-4 text-4xl font-bold sm:text-5xl">Something Went Wrong</h1>
      <p className="mt-4 max-w-md text-[#c9d8df]">
        An unexpected error occurred. Please try again, or email us directly at info@krioninternational.com.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <button onClick={reset} className="btn-primary">
          <RefreshCw className="h-4 w-4" /> Try Again
        </button>
        <Link href="/" className="btn-ghost-light">Back to Home</Link>
      </div>
    </main>
  );
}
