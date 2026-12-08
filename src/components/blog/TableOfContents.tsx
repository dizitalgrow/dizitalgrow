"use client";

import { useEffect, useState } from "react";

export interface TocItem {
  id: string;
  text: string;
  level: number; // 2 for h2, 3 for h3
}

interface TableOfContentsProps {
  items: TocItem[];
  /** "side" is the sticky desktop list; "mobile" is a collapsible box above the article. */
  variant?: "side" | "mobile";
}

/** "In this guide" list that marks the section in view. */
export function TableOfContents({ items, variant = "side" }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");

  useEffect(() => {
    if (variant !== "side" || items.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: "0px 0px -70% 0px", threshold: 0 }
    );
    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [items, variant]);

  if (items.length === 0) return null;

  const list = items.map((item) => (
    <a
      key={item.id}
      href={`#${item.id}`}
      aria-current={variant === "side" && activeId === item.id ? "true" : undefined}
      style={item.level === 3 ? { paddingLeft: 24, fontSize: 14 } : undefined}
    >
      {item.text}
    </a>
  ));

  if (variant === "mobile") {
    return (
      <details className="toc toc-m">
        <summary>In this guide ({items.length} sections)</summary>
        <nav aria-label="Table of contents">{list}</nav>
      </details>
    );
  }

  return (
    <nav className="toc" aria-label="Table of contents">
      <p className="mono" style={{ marginBottom: 12 }}>
        In this guide
      </p>
      {list}
    </nav>
  );
}
