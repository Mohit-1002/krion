import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-navy-deep px-6 text-center text-white">
      <p className="text-sm font-bold uppercase tracking-[0.3em] text-teal-light">404</p>
      <h1 className="mt-4 text-4xl font-bold sm:text-5xl">Page Not Found</h1>
      <p className="mt-4 max-w-md text-[#c9d8df]">
        The page you're looking for doesn't exist or has moved. Let's get you back on track.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className="btn-primary">Back to Home</Link>
        <Link href="/products" className="btn-ghost-light">Browse Products</Link>
      </div>
    </main>
  );
}
