"use client";

import { useEffect, useState } from "react";

interface SocialShareProps {
  url: string;
  title: string;
  /** "row" shows labelled pill buttons; "icons" shows a column of round logo buttons. */
  variant?: "row" | "icons";
}

const LOGOS = {
  linkedin: (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#0A66C2" }}>
      <path
        fill="currentColor"
        d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1-.02-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.66 4.8 6.13V21h-4v-4.9c0-1.17-.02-2.68-1.63-2.68-1.64 0-1.89 1.28-1.89 2.6V21h-4V9.75Z"
      />
    </svg>
  ),
  whatsapp: (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#1FA855" }}>
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3.9 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2.1.7 2.8.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z"
      />
    </svg>
  ),
  x: (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#0A0A0A" }}>
      <path
        fill="currentColor"
        d="M18.9 2H22l-6.8 7.8L23 22h-6.2l-4.8-6.3L6.4 22H3.3l7.3-8.3L1 2h6.3l4.4 5.8L18.9 2Zm-1.1 18h1.7L6.3 3.9H4.5L17.8 20Z"
      />
    </svg>
  ),
  facebook: (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style={{ color: "#1877F2" }}>
      <path
        fill="currentColor"
        d="M13.5 22v-8h2.7l.4-3.2h-3.1V8.8c0-.9.3-1.5 1.6-1.5h1.7V4.4c-.3 0-1.3-.1-2.5-.1-2.4 0-4.1 1.5-4.1 4.2v2.3H7.5V14h2.7v8h3.3Z"
      />
    </svg>
  ),
  link: (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
      <path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1 1" />
      <path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1-1" />
    </svg>
  ),
};

/** Share links (LinkedIn, WhatsApp, X, Facebook) plus a copy-link button. */
export function SocialShareButtons({ url, title, variant = "row" }: SocialShareProps) {
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    if (!isCopied) return;
    const timer = window.setTimeout(() => setIsCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [isCopied]);

  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { key: "linkedin", label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
    { key: "whatsapp", label: "WhatsApp", href: `https://api.whatsapp.com/send?text=${t}%20${u}` },
    { key: "x", label: "X", href: `https://twitter.com/intent/tweet?text=${t}&url=${u}` },
    { key: "facebook", label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}` },
  ] as const;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setIsCopied(true);
    } catch {
      setIsCopied(false);
    }
  };

  const isIcons = variant === "icons";
  const copyLabel = isCopied ? "Link copied" : "Copy link";

  return (
    <div className={`share${isIcons ? " col" : ""}`}>
      {links.map((link) => (
        <a
          key={link.key}
          className={`sbtn${isIcons ? " ic" : ""}`}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Share on ${link.label}`}
          title={isIcons ? `Share on ${link.label}` : undefined}
        >
          {LOGOS[link.key]}
          {!isIcons && link.label}
        </a>
      ))}
      <button
        type="button"
        className={`sbtn${isIcons ? " ic" : ""}`}
        onClick={copy}
        data-copied={isCopied}
        aria-label={isIcons ? copyLabel : undefined}
        title={isIcons ? copyLabel : undefined}
      >
        {LOGOS.link}
        {!isIcons && <span aria-live="polite">{copyLabel}</span>}
      </button>
    </div>
  );
}
