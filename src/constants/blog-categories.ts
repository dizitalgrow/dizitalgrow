import { canonicalCategoryName, normalizeCategories } from "@/lib/editorial/category-utils";

/**
 * Fixed blog category list. Keep in sync with the `category` options in
 * sanity/schemaTypes/post.ts. The site matches categories case-insensitively,
 * so legacy case variants in Sanity still land on the right category page.
 */
export const BLOG_CATEGORIES = [
  "Web Development",
  "Mobile & Web Apps",
  "Meta Ads and Conversions API Tracking",
  "Google Ads",
  "SEO and AI Search",
  "AI Tools and Automation for Business",
  "AI & Digital Marketing",
] as const;

export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

/** Merge case variants of categories, using the fixed list's spelling. */
export function normalizeBlogCategories(categories: unknown[]): string[] {
  return normalizeCategories(categories, BLOG_CATEGORIES);
}

/** Display name for a post's category, using the fixed list's spelling when it matches. */
export function blogCategoryName(category?: string): string | undefined {
  return canonicalCategoryName(category, BLOG_CATEGORIES);
}

export interface RelatedServiceLink {
  label: string;
  href: string;
  description: string;
}

/** Category -> service pages for the "Related service" block on posts. */
export const CATEGORY_SERVICE_LINKS: Record<string, RelatedServiceLink[]> = {
  "web development": [
    {
      label: "Website Development",
      href: "/services/web-development",
      description: "Fast business websites built to turn visitors into enquiries.",
    },
  ],
  "mobile & web apps": [
    {
      label: "Web Application Development",
      href: "/services/web-applications",
      description: "Custom portals, dashboards and business software.",
    },
    {
      label: "Mobile App Development",
      href: "/services/mobile-apps",
      description: "Android and iOS apps for your customers or team.",
    },
  ],
  "meta ads and conversions api tracking": [
    {
      label: "Meta Conversions API Setup",
      href: "/meta-capi",
      description: "Server-side tracking so Meta counts the leads you really get.",
    },
    {
      label: "Meta Ads Management",
      href: "/services/meta-ads",
      description: "Facebook and Instagram campaigns measured on real leads.",
    },
  ],
  "google ads": [
    {
      label: "Google Ads Management",
      href: "/services/google-ads",
      description: "Search campaigns for people already looking for you.",
    },
    {
      label: "Conversion Tracking",
      href: "/services/conversion-tracking",
      description: "Track calls, forms and WhatsApp clicks as conversions.",
    },
  ],
  "seo and ai search": [
    {
      label: "SEO & Digital Visibility",
      href: "/services/seo-visibility",
      description: "Get found on Google, Maps and AI search.",
    },
  ],
  "ai tools and automation for business": [
    {
      label: "Web Application Development",
      href: "/services/web-applications",
      description: "Automate repeat work with custom tools and integrations.",
    },
  ],
  "ai & digital marketing": [
    {
      label: "SEO & Digital Visibility",
      href: "/services/seo-visibility",
      description: "Get found on Google, Maps and AI search.",
    },
    {
      label: "Meta Ads Management",
      href: "/services/meta-ads",
      description: "Facebook and Instagram campaigns measured on real leads.",
    },
  ],
};

export function relatedServicesForCategory(category?: string): RelatedServiceLink[] {
  if (!category) return [];
  return CATEGORY_SERVICE_LINKS[category.trim().toLowerCase()] ?? [];
}

/** Page -> blog categories for the "Related reading" block on service, solution, industry and tool pages. */
const C = {
  web: "Web Development",
  apps: "Mobile & Web Apps",
  meta: "Meta Ads and Conversions API Tracking",
  google: "Google Ads",
  seo: "SEO and AI Search",
  ai: "AI Tools and Automation for Business",
  growth: "AI & Digital Marketing",
} as const;

export const SERVICE_READING: Record<string, string[]> = {
  "web-development": [C.web],
  "web-applications": [C.apps, C.ai],
  "mobile-apps": [C.apps],
  "meta-ads": [C.meta],
  "google-ads": [C.google],
  "seo-visibility": [C.seo],
  "conversion-tracking": [C.google, C.meta],
};

export const SOLUTION_READING: Record<string, string[]> = {
  "web-applications": [C.apps, C.ai],
  "mobile-applications": [C.apps],
  "saas-development": [C.apps, C.ai],
  "landing-pages": [C.google, C.meta],
  "ecommerce-websites": [C.web, C.meta],
};
export const SOLUTION_READING_DEFAULT = [C.web, C.seo];

export const INDUSTRY_READING_DEFAULT = [C.seo, C.web, C.growth];

/** Tool category -> reading. Career tools get none (they link to career tools and /blog instead). */
export const TOOL_CATEGORY_READING: Record<string, string[]> = {
  "marketing-seo": [C.seo, C.google],
  "creators-social-media": [C.meta, C.growth],
  "business-freelancers": [C.web, C.ai],
  "developer-utilities": [C.web],
  "everyday-calculators": [C.growth, C.web],
  "career-students": [],
};
