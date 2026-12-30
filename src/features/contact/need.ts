import type { GOAL_OPTIONS } from "./schemas";

export type Need = (typeof GOAL_OPTIONS)[number];

/** What a visitor was reading about, matched to the choices on the enquiry form. */
const NEED_BY_PATH: Record<string, Need> = {
  "/services/web-development": "Website development",
  "/services/web-applications": "Web application",
  "/services/mobile-apps": "Mobile app",
  "/services/meta-ads": "Meta Ads",
  "/services/google-ads": "Google Ads",
  "/services/seo-visibility": "SEO",
  "/services/conversion-tracking": "Conversion tracking and analytics",
  "/meta-capi": "Conversion tracking and analytics",
  "/solutions/ecommerce-websites": "Website development",
  "/solutions/landing-pages": "Website development",
  "/solutions/portfolio-websites": "Website development",
  "/solutions/saas-development": "Web application",
};

/** Short names for ad links, such as /contact?need=google-ads. */
const NEED_BY_KEY: Record<string, Need> = {
  website: "Website development",
  "web-app": "Web application",
  "mobile-app": "Mobile app",
  "meta-ads": "Meta Ads",
  "google-ads": "Google Ads",
  tracking: "Conversion tracking and analytics",
  seo: "SEO",
};

export function needForPath(pathname: string): Need | null {
  return NEED_BY_PATH[pathname] ?? null;
}

// Kept in memory only, for this visit. Nothing is stored on the device or sent
// anywhere: it just preselects a choice the visitor can see and change.
let lastNeed: Need | null = null;

export function rememberNeed(need: Need) {
  lastNeed = need;
}

export function suggestedNeed(search: string): Need | null {
  const key = new URLSearchParams(search).get("need");
  return (key && NEED_BY_KEY[key]) || lastNeed;
}
