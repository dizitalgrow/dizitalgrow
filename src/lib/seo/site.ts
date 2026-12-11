import type { Metadata } from "next";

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

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
  /** Use "article" for blog posts. */
  type?: "website" | "article";
  /** Absolute image URL; when omitted the generated app/opengraph-image is used. */
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
}

function stripBrandSuffix(rawTitle: string): string {
  return rawTitle
    .replace(/\s*\|\s*DizitalGrow\s*$/i, "")
    .replace(/\s*—\s*DizitalGrow\s*$/i, "")
    .trim();
}

/**
 * Standard metadata for a page: self-referencing absolute canonical,
 * og:locale en_IN, Open Graph and Twitter cards.
 */
export function pageMetadata({
  title,
  description,
  path,
  type = "website",
  image,
  imageAlt,
  noindex,
}: PageMetadataInput): Metadata {
  const url = absoluteUrl(path);
  const images = image ? [{ url: image, width: 1200, height: 630, alt: imageAlt || title }] : DEFAULT_OG_IMAGES;
  const isHome = path === "/" || path === "";
  const cleanTitle = isHome ? title : stripBrandSuffix(title);

  return {
    title: isHome ? { absolute: cleanTitle } : cleanTitle,
    description,
    alternates: { canonical: url },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      type,
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
  };
}
