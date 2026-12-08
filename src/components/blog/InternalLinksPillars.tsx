import Link from "next/link";

interface InternalLinkItem {
  label: string;
  href: string;
  description: string;
  badge: string;
}

interface InternalLinksPillarsProps {
  category?: string;
  tags?: string[];
}

// Map categories to relevant service pillars, solution hubs, and tools
export function getContextualInternalLinks(category = "", tags: string[] = []): InternalLinkItem[] {
  const cat = category.toLowerCase();
  const tagList = tags.map((t) => t.toLowerCase());

  const links: InternalLinkItem[] = [];

  // 1. Web & Development Hub
  if (
    cat.includes("web") ||
    cat.includes("tech") ||
    cat.includes("software") ||
    cat.includes("app") ||
    tagList.some((t) => t.includes("web") || t.includes("code") || t.includes("dev"))
  ) {
    links.push({
      label: "Web application development",
      href: "/services/web-applications",
      description: "Portals, dashboards and booking systems built around how you work.",
      badge: "Core service",
    });
    links.push({
      label: "Website development",
      href: "/services/web-development",
      description: "Fast websites that explain what you do and bring in enquiries.",
      badge: "Core service",
    });
    links.push({
      label: "Mobile app development",
      href: "/services/mobile-apps",
      description: "Android and iOS apps with the backend they need.",
      badge: "Core service",
    });
  }

  // 2. Advertising & Paid Media Hub
  if (
    cat.includes("ad") ||
    cat.includes("marketing") ||
    cat.includes("social") ||
    tagList.some((t) => t.includes("ad") || t.includes("google") || t.includes("meta") || t.includes("roi"))
  ) {
    links.push({
      label: "Google Ads management",
      href: "/services/google-ads",
      description: "Search campaigns for people ready to buy.",
      badge: "Core service",
    });
    links.push({
      label: "Meta Ads (Facebook and Instagram)",
      href: "/services/meta-ads",
      description: "Creative testing and lead campaigns.",
      badge: "Core service",
    });
  }

  // 3. Tracking, Analytics & CAPI Hub
  if (
    cat.includes("tracking") ||
    cat.includes("capi") ||
    cat.includes("data") ||
    cat.includes("analytics") ||
    cat.includes("ai") ||
    tagList.some((t) => t.includes("capi") || t.includes("pixel") || t.includes("gtm") || t.includes("tracking"))
  ) {
    links.push({
      label: "Meta Conversions API",
      href: "/meta-capi",
      description: "Server-side events Meta can trust.",
      badge: "Tracking",
    });
  }

  // 4. Free Growth Tools
  links.push({
    label: "Free marketing and SEO tools",
    href: "/tools/marketing-seo",
    description: "UTM builders, slug generators and ad calculators.",
    badge: "Free tool",
  });

  return links.slice(0, 3);
}

export function InternalLinksPillars({ category = "", tags = [] }: InternalLinksPillarsProps) {
  const recommendations = getContextualInternalLinks(category, tags);
  if (recommendations.length === 0) return null;

  return (
    <section className="sec sm sand">
      <div className="wrap stack g4">
        <p className="mono">Related services and tools</p>
        <div className="grid3">
          {recommendations.map((item) => (
            <Link key={item.href} className="card" href={item.href}>
              <span className="mono muted">{item.badge}</span>
              <h3>{item.label}</h3>
              <p className="muted">{item.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
