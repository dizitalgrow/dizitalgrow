/**
 * Reusable GROQ queries for Dizital Grow Editorial System
 * Only returns published documents (excluding drafts) with valid slugs.
 */

/**
 * Publishing gate. When BLOG_PUBLISH_GATE=true, only posts with
 * editorialStatus == "published" AND a publishedAt date are shown anywhere
 * (listing, post pages, sitemap, related posts). Off by default until the
 * existing posts are backfilled in Sanity; see docs/seo/blog-pipeline.md.
 */
const PUBLISH_GATE_ENABLED = process.env.BLOG_PUBLISH_GATE === "true";

const GATE_CONDITION = PUBLISH_GATE_ENABLED
  ? ` && editorialStatus == "published" && defined(publishedAt)`
  : "";

/** Base filter for every visible post. */
const POST_FILTER = `_type == "post" && defined(slug.current) && !(_id in path("drafts.**"))${GATE_CONDITION}`;

/** Sort key: publishedAt, falling back to creation time for posts without a date. */
const POST_ORDER = `order(coalesce(publishedAt, _createdAt) desc)`;

// Author projection fields
const AUTHOR_FIELDS = `
  _id,
  _type,
  name,
  slug,
  designation,
  bio,
  expertise,
  experience,
  linkedinUrl,
  websiteUrl,
  photo {
    asset,
    alt,
    caption,
    hotspot,
    crop
  }
`;

// Common fields projected for blog listing and cards
const POST_CARD_FIELDS = `
  _id,
  _type,
  title,
  slug,
  excerpt,
  category,
  tags,
  author,
  "authorProfile": authorRef-> {
    ${AUTHOR_FIELDS}
  },
  publishedAt,
  updatedAt,
  _createdAt,
  _updatedAt,
  editorialStatus,
  featured,
  readingTime,
  articleType,
  searchIntent,
  featuredImage {
    asset,
    alt,
    caption,
    hotspot,
    crop
  }
`;

// Detailed fields projected for single article page
const POST_DETAIL_FIELDS = `
  ${POST_CARD_FIELDS},
  body,
  seoTitle,
  metaDescription,
  canonicalUrl,
  primaryKeyword,
  secondaryKeywords,
  socialImage {
    asset,
    alt,
    caption,
    hotspot,
    crop
  },
  hideFromSearchEngines,
  tableOfContentsEnabled,
  quickAnswer,
  keyTakeaways,
  faqItems,
  references,
  ctaConfiguration,
  sourceInformation,
  "coAuthors": coAuthors[]-> {
    ${AUTHOR_FIELDS}
  },
  "relatedArticles": relatedArticles[]-> {
    ${POST_CARD_FIELDS}
  }
`;

// Published blog listing query with pagination
export const POSTS_QUERY = `
  *[${POST_FILTER}] 
  | ${POST_ORDER} [$offset...$limit] {
    ${POST_CARD_FIELDS}
  }
`;

// Total count of published posts (for crawlable pagination calculation)
export const POSTS_COUNT_QUERY = `
  count(*[${POST_FILTER}])
`;

// Total count of posts in category
export const POSTS_BY_CATEGORY_COUNT_QUERY = `
  count(*[${POST_FILTER} && lower(category) == lower($category)])
`;

// Single post query by slug
export const POST_BY_SLUG_QUERY = `
  *[${POST_FILTER} && slug.current == $slug][0] {
    ${POST_DETAIL_FIELDS}
  }
`;

// Posts filtered by category (case-insensitive)
export const POSTS_BY_CATEGORY_QUERY = `
  *[${POST_FILTER} && lower(category) == lower($category)] 
  | ${POST_ORDER} [$offset...$limit] {
    ${POST_CARD_FIELDS}
  }
`;

// Related posts by category & tags (excluding current post)
export const RELATED_POSTS_QUERY = `
  *[${POST_FILTER} && slug.current != $currentSlug && (lower(category) == lower($category) || count((tags[])[@ in $tags]) > 0)]
  | ${POST_ORDER} [0...$limit] {
    ${POST_CARD_FIELDS}
  }
`;

// Get all unique categories dynamically from published posts
export const ALL_CATEGORIES_QUERY = `
  array::unique(*[${POST_FILTER} && defined(category)].category)
`;

// Sitemap entries: every visible, indexable post with its real modification dates
export const SITEMAP_POSTS_QUERY = `
  *[${POST_FILTER} && hideFromSearchEngines != true] | ${POST_ORDER} {
    "slug": slug.current,
    category,
    publishedAt,
    updatedAt,
    _updatedAt
  }
`;

// Latest posts in any of the given categories (case-insensitive), for "Related reading"
export const POSTS_IN_CATEGORIES_QUERY = `
  *[${POST_FILTER} && lower(category) in $categories] | ${POST_ORDER} [0...$limit] {
    _id,
    title,
    slug,
    excerpt,
    category
  }
`;
