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
export const PUBLISH_GATE_ENABLED = process.env.BLOG_PUBLISH_GATE === "true";

const GATE_CONDITION = PUBLISH_GATE_ENABLED
  ? ` && editorialStatus == "published" && defined(publishedAt)`
  : "";

/** Base filter for every visible post. */
export const POST_FILTER = `_type == "post" && defined(slug.current) && !(_id in path("drafts.**"))${GATE_CONDITION}`;

/** Sort key: publishedAt, falling back to creation time for posts without a date. */
const POST_ORDER = `order(coalesce(publishedAt, _createdAt) desc)`;

// Author projection fields
export const AUTHOR_FIELDS = `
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
export const POST_CARD_FIELDS = `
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
export const POST_DETAIL_FIELDS = `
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

// Posts filtered by author slug or author string
export const POSTS_BY_AUTHOR_QUERY = `
  *[${POST_FILTER} && (authorRef->slug.current == $authorSlug || lower(author) == lower($authorName))] 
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

// Get author profile by slug
export const AUTHOR_BY_SLUG_QUERY = `
  *[_type == "author" && slug.current == $slug][0] {
    ${AUTHOR_FIELDS}
  }
`;

// Get all authors
export const ALL_AUTHORS_QUERY = `
  *[_type == "author" && defined(slug.current)] {
    ${AUTHOR_FIELDS}
  }
`;

// Global site settings singleton query
export const SITE_SETTINGS_QUERY = `
  *[_type == "siteSettings"][0] {
    _id,
    _type,
    showTopStrip,
    topStripAnnouncement,
    topStripEmail,
    topStripButtonLabel,
    topStripButtonUrl,
    navbarLogo { asset, alt },
    navbarLogoAlt,
    textLogo,
    navLinks[] {
      label,
      url,
      openInNewTab,
      children[] {
        label,
        url,
        description,
        openInNewTab
      }
    },
    primaryCtaLabel,
    primaryCtaUrl,
    secondaryCtaLabel,
    secondaryCtaUrl,
    footerLogo { asset, alt },
    footerDescription,
    footerContactEmail,
    whatsappChannelUrl,
    whatsappNumber,
    footerColumns[] {
      heading,
      links[] {
        label,
        url,
        openInNewTab
      }
    },
    footerCtaHeading,
    footerCtaButtonLabel,
    footerCtaButtonUrl,
    socialLinks[] {
      platform,
      url,
      label
    },
    copyrightText,
    legalLinks[] {
      label,
      url,
      openInNewTab
    },
    defaultSeoTitle,
    defaultMetaDescription,
    defaultSocialImage { asset, alt }
  }
`;

// Approved, real testimonials only (renders nothing when empty)
export const TESTIMONIALS_QUERY = `
  *[_type == "testimonial" && approved == true && defined(quote) && defined(clientName)] | order(coalesce(order, 999) asc, _createdAt desc) {
    _id,
    quote,
    clientName,
    clientRole,
    company,
    city,
    service,
    result,
    photo { asset, alt }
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
