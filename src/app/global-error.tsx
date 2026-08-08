"use client";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", background: "#052438", color: "#fff", margin: 0 }}>
        <main style={{ minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px", textAlign: "center" }}>
          <h1 style={{ fontSize: "2rem", margin: 0 }}>Something went wrong</h1>
          <p style={{ color: "#c9d8df", maxWidth: 420 }}>
            A critical error occurred. Please refresh the page or contact info@krioninternational.com.
          </p>
          <button
            onClick={reset}
            style={{ marginTop: 16, background: "#159B92", color: "#fff", border: 0, padding: "12px 22px", borderRadius: 8, cursor: "pointer", fontWeight: 600 }}
          >
            Try Again
          </button>
        </main>
      </body>
    </html>
  );
}
