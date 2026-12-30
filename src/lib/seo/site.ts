export const SITE_URL = "https://dizitalgrow.in";
export const SITE_NAME = "DizitalGrow";
export const SITE_LOCALE = "en_IN";

/**
 * Generated brand image (src/app/opengraph-image.tsx). Pages that set their own
 * `openGraph` replace the inherited one (Next merges metadata shallowly), so they
 * must list this explicitly when they have no image of their own.
 */
export const DEFAULT_OG_IMAGES = [
  {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: "DizitalGrow: websites, ads and conversion tracking for growing Indian businesses",
  },
];

/** Absolute URL for a site path ("/blog" -> "https://dizitalgrow.in/blog"). */
export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//.test(path)) return path;
  if (path === "/" || path === "") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
