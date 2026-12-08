"use client";

import { useEffect } from "react";
import Link from "next/link";

interface RootErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function RootError({ error, reset }: RootErrorProps) {
  useEffect(() => {
    console.error("[Root Error Boundary]:", error);
  }, [error]);

  return (
    <section className="wrap" style={{ paddingTop: 96, paddingBottom: 120 }}>
      <div className="stack g3" style={{ maxWidth: 640 }}>
        <span className="tag">Something went wrong</span>
        <h1>
          This page didn&apos;t <span className="hl">load.</span>
        </h1>
        <p className="lead">Try again, or go back to the homepage.</p>
        <div className="row g2">
          <button type="button" className="btn p" onClick={reset}>
            Try again
          </button>
          <Link className="btn" href="/">
            Go to the homepage
          </Link>
        </div>
      </div>
    </section>
  );
}
