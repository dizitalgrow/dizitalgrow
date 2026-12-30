/**
 * Typed JSON-LD builders. Pure functions (no React) so they can be unit tested.
 *
 * The Organization node is emitted once in the root layout with a stable @id;
 * other nodes reference it with { "@id": ORGANIZATION_ID } instead of repeating it.
 * Never add Review / AggregateRating without real, verifiable data.
 */
import { SITE_NAME, SITE_URL, absoluteUrl } from "./site";

export type JsonLdNode = Record<string, unknown>;

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const LOGO_URL = `${SITE_URL}/android-chrome-512x512.png`;

const orgRef = { "@id": ORGANIZATION_ID };

function withContext(node: JsonLdNode): JsonLdNode {
  return { "@context": "https://schema.org", ...node };
}

/** Drop undefined / empty-array values so the output stays clean. */
function compact<T extends JsonLdNode>(node: T): T {
  return Object.fromEntries(
    Object.entries(node).filter(
      ([, v]) => v !== undefined && v !== null && v !== "" && !(Array.isArray(v) && v.length === 0)
    )
  ) as T;
}

export function websiteJsonLd(): JsonLdNode {
  return withContext({
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "en-IN",
    publisher: orgRef,
  });
}

interface BreadcrumbItem {
  name: string;
  /** Site path or absolute URL. The last item may omit it (current page). */
  path?: string;
}

/** BreadcrumbList. "Home" is added automatically as position 1. */
export function breadcrumbJsonLd(items: BreadcrumbItem[], currentPath?: string): JsonLdNode {
  const all: BreadcrumbItem[] = [{ name: "Home", path: "/" }, ...items];
  return withContext({
    "@type": "BreadcrumbList",
    itemListElement: all.map((item, i) => {
      const path = item.path ?? (i === all.length - 1 ? currentPath : undefined);
      return compact({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        item: path ? absoluteUrl(path) : undefined,
      });
    }),
  });
}

export function serviceJsonLd(input: {
  name: string;
  description: string;
  path: string;
  serviceType?: string;
}): JsonLdNode {
  return withContext(
    compact({
      "@type": "Service",
      name: input.name,
      description: input.description,
      serviceType: input.serviceType,
      url: absoluteUrl(input.path),
      provider: orgRef,
      areaServed: { "@type": "Country", name: "India" },
    })
  );
}

interface FaqEntry {
  question: string;
  answer: string;
}

/** FAQPage. Only pass FAQs that are visible on the page. Returns null when empty. */
export function faqPageJsonLd(faqs: FaqEntry[] | undefined | null): JsonLdNode | null {
  const valid = (faqs || []).filter((f) => f?.question && f?.answer);
  if (valid.length === 0) return null;
  return withContext({
    "@type": "FAQPage",
    mainEntity: valid.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  });
}

/** A directory page and the pages it lists, in the order shown. */
export function collectionPageJsonLd(input: {
  name: string;
  description: string;
  path: string;
  items: { name: string; path: string }[];
}): JsonLdNode {
  return withContext({
    "@type": "CollectionPage",
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: input.items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        url: absoluteUrl(item.path),
      })),
    },
  });
}

export function webApplicationJsonLd(input: {
  name: string;
  description: string;
  path: string;
  category?: string;
}): JsonLdNode {
  return withContext(
    compact({
      "@type": "WebApplication",
      name: input.name,
      description: input.description,
      url: absoluteUrl(input.path),
      applicationCategory: input.category || "BusinessApplication",
      operatingSystem: "Any (web browser)",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
      provider: orgRef,
    })
  );
}

interface BlogPostingAuthor {
  name: string;
  /** Present only when a real author document exists. */
  isPerson: boolean;
  url?: string;
  jobTitle?: string;
  image?: string;
  sameAs?: string[];
}

export function blogPostingJsonLd(input: {
  headline: string;
  description?: string;
  path: string;
  image?: string | null;
  datePublished?: string;
  dateModified?: string;
  author: BlogPostingAuthor;
  section?: string;
  keywords?: string[];
}): JsonLdNode {
  const url = absoluteUrl(input.path);
  const author = input.author.isPerson
    ? compact({
        "@type": "Person",
        name: input.author.name,
        url: input.author.url,
        jobTitle: input.author.jobTitle,
        image: input.author.image,
        sameAs: input.author.sameAs,
      })
    : { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE_NAME, url: SITE_URL };

  return withContext(
    compact({
      "@type": "BlogPosting",
      headline: input.headline.slice(0, 110),
      description: input.description,
      image: input.image ? [input.image] : undefined,
      datePublished: input.datePublished,
      dateModified: input.dateModified || input.datePublished,
      author,
      publisher: { "@type": "Organization", "@id": ORGANIZATION_ID, name: SITE_NAME, logo: { "@type": "ImageObject", url: LOGO_URL } },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      url,
      articleSection: input.section,
      keywords: input.keywords && input.keywords.length > 0 ? input.keywords.join(", ") : undefined,
      inLanguage: "en-IN",
    })
  );
}

/** Serialise for a <script type="application/ld+json"> tag, escaping "<" to keep it inert. */
export function serializeJsonLd(data: JsonLdNode | JsonLdNode[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
