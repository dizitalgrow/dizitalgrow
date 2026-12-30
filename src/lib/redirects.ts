/**
 * Every address that has moved, and the rules that tidy mistyped ones.
 *
 * Used twice: next.config.ts turns REDIRECTS into 301s that the host answers
 * without running any code, and src/proxy.ts calls resolveRedirect for the
 * addresses that need working out (www, capitals, trailing slashes, .html).
 * Keep this file free of "@/" imports so the config and the tests can load it.
 *
 * Rules when adding an entry:
 * - point it at the final page, never at another old address
 * - only redirect to a page that answers the same need; otherwise leave the 404
 */

export const SITE_HOST = "dizitalgrow.in";
export const WWW_HOST = `www.${SITE_HOST}`;

export const REDIRECTS: Record<string, string> = {
  // Pages merged in the December 2026 clean-up
  "/solutions/web-applications": "/services/web-applications",
  "/solutions/mobile-applications": "/services/mobile-apps",
  "/solutions/business-websites": "/services/web-development",
  "/solutions/professional-websites": "/industries/professional-services",
  "/solutions/personal-websites": "/solutions/portfolio-websites",
  "/industries/ecommerce-retail": "/solutions/ecommerce-websites",
  "/tools/career-students": "/tools#career-students",
  "/tools/business-freelancers": "/tools#business-freelancers",
  "/tools/marketing-seo": "/tools#marketing-seo",
  "/tools/creators-social-media": "/tools#creators-social-media",
  "/tools/everyday-calculators": "/tools#everyday-calculators",
  "/tools/developer-utilities": "/tools",
  "/tools/json-formatter": "/tools",
  "/tools/css-gradient-generator": "/tools",
  "/tools/box-shadow-generator": "/tools",

  // Earlier versions of the site
  "/faq": "/#faq",
  "/privacy": "/privacy-policy",
  "/terms-of-service": "/terms",
  "/services/website-development": "/services/web-development",
  "/services/web-application-development": "/services/web-applications",
  "/services/mobile-app-development": "/services/mobile-apps",
  "/services/seo": "/services/seo-visibility",
  "/services/meta-conversions-api": "/meta-capi",
  "/services/ga4-gtm": "/services/conversion-tracking",
  "/services/conversion-optimization": "/services/conversion-tracking",
  "/solutions/personal-brand-authority": "/solutions/portfolio-websites",
  "/solutions/professional-services": "/industries/professional-services",
  "/solutions/corporate-website": "/services/web-development",
  "/solutions/landing-page-funnel": "/solutions/landing-pages",
  "/solutions/ecommerce-store": "/solutions/ecommerce-websites",
  "/solutions/saas-mvp": "/solutions/saas-development",
  "/solutions/portal-dashboard": "/services/web-applications",
  "/solutions/workflow-automation": "/services/web-applications",
  "/solutions/local-lead-engine": "/services/web-development",
  "/tools/hourly-rate-calculator": "/tools/freelance-rate-calculator",
  "/tools/project-cost-estimator": "/tools/service-pricing-calculator",
  "/tools/simple-invoice-generator": "/tools/invoice-generator",
  "/tools/meta-tag-serp-previewer": "/tools/serp-preview",
  "/tools/opengraph-preview": "/tools/open-graph-preview",
  "/blog/category/saas-and-enterprise": "/blog/category/web-development",

  // Addresses people and old links commonly guess
  "/home": "/",
  "/index": "/",
  "/faqs": "/#faq",
  "/pricing": "/#faq",
  "/about-us": "/about",
  "/contact-us": "/contact",
  "/get-a-quote": "/contact",
  "/our-work": "/work",
  "/portfolio": "/work",
  "/case-studies": "/work",
  "/projects": "/work",
  "/our-process": "/process",
  "/how-we-work": "/process",
  "/blogs": "/blog",
  "/guides": "/blog",
  "/blog/category": "/blog",
  "/blog/page": "/blog",
  "/feed": "/blog",
  "/rss": "/blog",
  "/rss.xml": "/blog",
  "/feed.xml": "/blog",
  "/blog/feed": "/blog",
  "/terms-and-conditions": "/terms",
  "/terms-of-use": "/terms",
  "/editorial-policy": "/blog/editorial-policy",
  "/sitemap": "/sitemap.xml",
  "/sitemap_index.xml": "/sitemap.xml",
  "/web-development": "/services/web-development",
  "/website-development": "/services/web-development",
  "/web-applications": "/services/web-applications",
  "/mobile-apps": "/services/mobile-apps",
  "/meta-ads": "/services/meta-ads",
  "/google-ads": "/services/google-ads",
  "/seo": "/services/seo-visibility",
  "/conversion-tracking": "/services/conversion-tracking",
  "/services/meta-capi": "/meta-capi",
  "/services/meta-conversion-api": "/meta-capi",
  "/services/facebook-ads": "/services/meta-ads",
  "/services/web-design": "/services/web-development",
  "/ecommerce-websites": "/solutions/ecommerce-websites",
  "/landing-pages": "/solutions/landing-pages",
  "/gst-calculator": "/tools/gst-calculator",
};

/** Files are served as they are; page addresses never end like this. */
const FILE = /\.(?!html?$)[a-z0-9]{2,5}$/i;

/** Lower case, without touching percent-encoded letters. */
function lower(path: string) {
  return path.replace(/%[0-9a-f]{2}|[A-Z]+/gi, (part) => (part[0] === "%" ? part : part.toLowerCase()));
}

/** Removes what copying and old servers add: double slashes, .html, /index, stray punctuation. */
export function cleanPath(pathname: string) {
  if (FILE.test(pathname)) return pathname;
  let path = lower(pathname).replace(/\/{2,}/g, "/");
  let before = "";
  while (path !== before) {
    before = path;
    path = path
      .replace(/(?:%20|%22|%27|%e2%80%9d|[.,;:)\]'"\s])+$/i, "")
      .replace(/\.html?$/, "")
      .replace(/\/index$/, "/")
      .replace(/(.)\/+$/, "$1");
  }
  return path || "/";
}

/**
 * The final address for a request, or null when it is already right.
 * Always one step: the answer never needs another redirect.
 */
export function resolveRedirect({ host, pathname, search = "" }: { host: string; pathname: string; search?: string }) {
  const params = new URLSearchParams(search);
  let path = REDIRECTS[pathname] ?? cleanPath(pathname);
  let isQueryChanged = false;

  const numbered = path.match(/^\/blog\/page\/(\d+)$/);
  if (numbered) {
    path = "/blog";
    params.set("page", numbered[1]);
    isQueryChanged = true;
  }
  path = REDIRECTS[path] ?? path;

  if (path === "/blog" && params.get("page") === "1") {
    params.delete("page");
    isQueryChanged = true;
  }

  const isWww = host.toLowerCase().split(":")[0] === WWW_HOST;
  if (!isWww && !isQueryChanged && path === pathname) return null;

  const [page, hash] = path.split("#");
  const query = isQueryChanged ? params.toString() : search.replace(/^\?/, "");
  return `${isWww ? `https://${SITE_HOST}` : ""}${page}${query ? `?${query}` : ""}${hash ? `#${hash}` : ""}`;
}
