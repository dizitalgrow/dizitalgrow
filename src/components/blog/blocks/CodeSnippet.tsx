"use client";

import { useEffect, useState } from "react";
import type { CodeBlockItem } from "@/lib/sanity";

interface CodeSnippetProps {
  value: CodeBlockItem;
}

export function CodeSnippet({ value }: CodeSnippetProps) {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) return;
    const timer = window.setTimeout(() => setIsCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [isCopied]);

  if (!value || !value.code) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value.code);
      setIsCopied(true);
    } catch {
      setIsCopied(false);
    }
  };

  return (
    <div className="code">
      <div className="bar2">
        <span className="mono">{value.filename || value.language || "Code"}</span>
        <button type="button" className="btn sm" onClick={copy} aria-live="polite">
          {isCopied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre>
        <code>{value.code}</code>
      </pre>
    </div>
  );
}
