"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { sendGAEvent } from "@/components/analytics/GoogleAnalytics";
import type { ArticleCtaConfig } from "@/lib/sanity";

interface EditorialCTAProps {
  config?: ArticleCtaConfig;
  variant?: "inline" | "bottom";
  /** Extra content under the buttons (share links) in the bottom variant. */
  children?: ReactNode;
}

const SERVICE_PRESETS: Record<
  string,
  {
    title: string;
    description: string;
    buttonText: string;
    href: string;
  }
> = {
  "web-development": {
    title: "Need a high-performance business website that converts?",
    description:
      "We design and build fast, modern, search-optimized websites that turn visitors into inbound client inquiries.",
    buttonText: "Explore website development",
    href: "/services/web-development",
  },
  "web-applications": {
    title: "Planning a custom web application or software platform?",
    description:
      "From database architecture to full-stack Next.js and API integrations, we engineer production web applications built to scale.",
    buttonText: "Explore web app development",
    href: "/services/web-applications",
  },
  "mobile-apps": {
    title: "Have a mobile application idea for iOS and Android?",
    description:
      "We build cross-platform mobile apps with native speed, reliable offline sync, and seamless cloud backends.",
    buttonText: "Explore mobile app development",
    href: "/services/mobile-apps",
  },
  "google-ads": {
    title: "Want more qualified leads and lower acquisition costs from Google?",
    description:
      "Structured search, performance max, and remarketing campaigns managed with rigorous negative keyword lists and high-intent bidding.",
    buttonText: "Explore Google Ads management",
    href: "/services/google-ads",
  },
  "meta-ads": {
    title: "Want to grow your revenue with Facebook & Instagram ads?",
    description:
      "Creative testing frameworks, lookalike models, and audience segmentations designed for predictable customer acquisition.",
    buttonText: "Explore Meta Ads management",
    href: "/services/meta-ads",
  },
  "meta-capi": {
    title: "Measure marketing performance accurately with Server-Side Meta CAPI",
    description:
      "Send conversions from your server as well as the browser, so Meta sees leads that ad blockers and cookie limits would otherwise hide.",
    buttonText: "Explore Conversions API setup",
    href: "/meta-capi",
  },
  "seo-visibility": {
    title: "Want more customers to find you on Google and Maps?",
    description:
      "Technical SEO, local search and content planned around what your customers actually search for.",
    buttonText: "Explore SEO services",
    href: "/services/seo-visibility",
  },
  "conversion-tracking": {
    title: "Not sure which ads and pages bring in your leads?",
    description:
      "We set up GA4, Google Ads and Meta conversion tracking for calls, forms and WhatsApp clicks, so every lead is counted once.",
    buttonText: "Explore conversion tracking",
    href: "/services/conversion-tracking",
  },
};

export function EditorialCTA({ config, variant = "bottom", children }: EditorialCTAProps) {
  const targetKey = config?.targetService || "web-development";
  const preset = SERVICE_PRESETS[targetKey] || SERVICE_PRESETS["web-development"];

  const headline = config?.customTitle || preset.title;
  const description = config?.customDescription || preset.description;
  const buttonText = config?.customButtonText || preset.buttonText;
  const buttonUrl = config?.customButtonUrl || preset.href;

  const track = (ctaType: string, destination: string) =>
    sendGAEvent("editorial_cta_click", {
      cta_type: ctaType,
      target_service: targetKey,
      button_text: buttonText,
      destination,
    });

  if (variant === "inline") {
    return (
      <aside className="box lime row g3" style={{ justifyContent: "space-between" }}>
        <span style={{ flex: "1 1 260px" }}>
          <span className="mono">Recommended</span>
          <br />
          <strong>{headline}</strong>
        </span>
        <Link className="btn sm" href={buttonUrl} onClick={() => track(variant, buttonUrl)}>
          {buttonText}
        </Link>
      </aside>
    );
  }

  return (
    <div className="ink stack g3" style={{ padding: "clamp(28px,4vw,40px)", borderRadius: 14 }}>
      <h2 className="no-label" style={{ fontSize: "clamp(26px,3vw,32px)" }}>
        {headline}
      </h2>
      <p style={{ color: "#C4C4C8", maxWidth: 680 }}>{description}</p>
      <div className="row g2">
        <Link className="btn p" href={buttonUrl} onClick={() => track(variant, buttonUrl)}>
          {buttonText}
        </Link>
        <Link className="btn" href="/contact" onClick={() => track("discuss_project_secondary", "/contact")}>
          Discuss your project
        </Link>
      </div>
      {children && <div style={{ marginTop: 8 }}>{children}</div>}
    </div>
  );
}
