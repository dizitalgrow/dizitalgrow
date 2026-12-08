import { sanityClient } from "./client";
import {
  POSTS_QUERY,
  POSTS_COUNT_QUERY,
  POSTS_BY_CATEGORY_COUNT_QUERY,
  POST_BY_SLUG_QUERY,
  POSTS_BY_CATEGORY_QUERY,
  POSTS_BY_AUTHOR_QUERY,
  RELATED_POSTS_QUERY,
  ALL_CATEGORIES_QUERY,
  AUTHOR_BY_SLUG_QUERY,
  ALL_AUTHORS_QUERY,
  SITE_SETTINGS_QUERY,
  SITEMAP_POSTS_QUERY,
  TESTIMONIALS_QUERY,
  POSTS_IN_CATEGORIES_QUERY,
} from "./queries";
import { normalizeBlogCategories } from "@/constants/blog-categories";
import type {
  SanityPost,
  SanityPostDetail,
  SanityAuthor,
  SanitySiteSettings,
  PostsQueryParams,
  SitemapPost,
  SanityTestimonial,
} from "./types";

// Default editorial author fallback when document does not have a linked author reference
export const DEFAULT_AUTHOR: SanityAuthor = {
  _id: "default-editorial-author",
  _type: "author",
  name: "Dizital Grow Editorial",
  slug: { current: "dizital-grow-editorial" },
  designation: "Digital Growth & Engineering Practice",
  bio: "Guides from the DizitalGrow team on websites, ads, SEO and conversion tracking for Indian businesses. Every post cites its sources.",
  websiteUrl: "https://dizitalgrow.in",
};

/** True when the profile comes from a real Sanity author document (not the fallback). */
export function isRealAuthor(author?: SanityAuthor | null): author is SanityAuthor {
  return Boolean(author && author._id !== DEFAULT_AUTHOR._id);
}

/**
 * Fetch published blog articles with optional category filtering and pagination.
 * Always returns an array (empty on error or when no articles exist).
 */
export async function getBlogPosts(
  params: PostsQueryParams = {}
): Promise<SanityPost[]> {
  const { limit = 12, offset = 0, category } = params;

  try {
    if (category && category.trim() !== "" && category.toLowerCase() !== "all") {
      const posts = await sanityClient.fetch<SanityPost[]>(
        POSTS_BY_CATEGORY_QUERY,
        {
          category: category.trim(),
          offset,
          limit: offset + limit,
        },
        { next: { revalidate: 60, tags: ["sanity-posts"] } }
      );
      return Array.isArray(posts) ? posts : [];
    }

    const posts = await sanityClient.fetch<SanityPost[]>(
      POSTS_QUERY,
      {
        offset,
        limit: offset + limit,
      },
      { next: { revalidate: 60, tags: ["sanity-posts"] } }
    );
    return Array.isArray(posts) ? posts : [];
  } catch (err) {
    console.warn("[Sanity API] Error fetching blog posts:", err);
    return [];
  }
}

/**
 * Count total published blog posts (optionally filtered by category)
 */
export async function getBlogPostsCount(category?: string): Promise<number> {
  try {
    if (category && category.trim() !== "" && category.toLowerCase() !== "all") {
      const count = await sanityClient.fetch<number>(
        POSTS_BY_CATEGORY_COUNT_QUERY,
        { category: category.trim() },
        { next: { revalidate: 60, tags: ["sanity-posts"] } }
      );
      return typeof count === "number" ? count : 0;
    }

    const count = await sanityClient.fetch<number>(
      POSTS_COUNT_QUERY,
      {},
      { next: { revalidate: 60, tags: ["sanity-posts"] } }
    );
    return typeof count === "number" ? count : 0;
  } catch (err) {
    console.warn("[Sanity API] Error counting blog posts:", err);
    return 0;
  }
}

/**
 * Fetch a single published blog article by slug.
 * Returns null if the article is missing, unpublished, or a draft.
 */
export async function getBlogPostBySlug(
  slug: string
): Promise<SanityPostDetail | null> {
  if (!slug || typeof slug !== "string") return null;

  try {
    const post = await sanityClient.fetch<SanityPostDetail | null>(
      POST_BY_SLUG_QUERY,
      { slug },
      { next: { revalidate: 60, tags: [`sanity-post-${slug}`] } }
    );

    if (!post) return null;

    // Provide default fallback author profile if none linked
    if (!post.authorProfile) {
      post.authorProfile = {
        ...DEFAULT_AUTHOR,
        name: post.author || DEFAULT_AUTHOR.name,
      };
    }

    return post;
  } catch (err) {
    console.warn(`[Sanity API] Error fetching post by slug "${slug}":`, err);
    return null;
  }
}

/**
 * Fetch related articles using semantic topic affinity (category & matching tags)
 * Excludes the current post.
 */
export async function getRelatedPosts(
  currentSlug: string,
  category = "",
  tags: string[] = [],
  limit = 3
): Promise<SanityPost[]> {
  try {
    const posts = await sanityClient.fetch<SanityPost[]>(
      RELATED_POSTS_QUERY,
      {
        currentSlug,
        category: category || "",
        tags: Array.isArray(tags) ? tags : [],
        limit,
      },
      { next: { revalidate: 60, tags: ["sanity-posts"] } }
    );
    return Array.isArray(posts) ? posts : [];
  } catch (err) {
    console.warn("[Sanity API] Error fetching related posts:", err);
    return [];
  }
}

/**
 * Fetch all distinct categories present in published posts.
 */
export async function getAllCategories(): Promise<string[]> {
  try {
    const categories = await sanityClient.fetch<string[]>(
      ALL_CATEGORIES_QUERY,
      {},
      { next: { revalidate: 120, tags: ["sanity-categories"] } }
    );
    return Array.isArray(categories) ? normalizeBlogCategories(categories) : [];
  } catch (err) {
    console.warn("[Sanity API] Error fetching categories:", err);
    return [];
  }
}

/**
 * Posts for the sitemap: every visible, indexable post with real dates.
 */
export async function getSitemapPosts(): Promise<SitemapPost[]> {
  try {
    const posts = await sanityClient.fetch<SitemapPost[]>(
      SITEMAP_POSTS_QUERY,
      {},
      { next: { revalidate: 3600, tags: ["sanity-posts"] } }
    );
    return Array.isArray(posts) ? posts.filter((p) => Boolean(p?.slug)) : [];
  } catch (err) {
    console.warn("[Sanity API] Error fetching sitemap posts:", err);
    return [];
  }
}

/**
 * Fetch author profile by slug
 */
export async function getAuthorBySlug(slug: string): Promise<SanityAuthor | null> {
  if (!slug || typeof slug !== "string") return null;

  if (slug === DEFAULT_AUTHOR.slug.current) {
    return DEFAULT_AUTHOR;
  }

  try {
    const author = await sanityClient.fetch<SanityAuthor | null>(
      AUTHOR_BY_SLUG_QUERY,
      { slug },
      { next: { revalidate: 120, tags: [`sanity-author-${slug}`] } }
    );
    return author || null;
  } catch (err) {
    console.warn(`[Sanity API] Error fetching author by slug "${slug}":`, err);
    return null;
  }
}

/**
 * Fetch all authors
 */
export async function getAllAuthors(): Promise<SanityAuthor[]> {
  try {
    const authors = await sanityClient.fetch<SanityAuthor[]>(
      ALL_AUTHORS_QUERY,
      {},
      { next: { revalidate: 120, tags: ["sanity-authors"] } }
    );
    const list = Array.isArray(authors) ? authors : [];
    // Ensure default author is included
    if (!list.some((a) => a.slug.current === DEFAULT_AUTHOR.slug.current)) {
      list.push(DEFAULT_AUTHOR);
    }
    return list;
  } catch (err) {
    console.warn("[Sanity API] Error fetching authors:", err);
    return [DEFAULT_AUTHOR];
  }
}

/**
 * Fetch posts written by an author
 */
export async function getPostsByAuthor(
  authorSlug: string,
  authorName = "",
  limit = 12
): Promise<SanityPost[]> {
  try {
    const posts = await sanityClient.fetch<SanityPost[]>(
      POSTS_BY_AUTHOR_QUERY,
      {
        authorSlug,
        authorName: authorName || "Dizital Grow",
        offset: 0,
        limit,
      },
      { next: { revalidate: 60, tags: ["sanity-posts"] } }
    );
    return Array.isArray(posts) ? posts : [];
  } catch (err) {
    console.warn("[Sanity API] Error fetching posts by author:", err);
    return [];
  }
}

/**
 * Fetch global layout settings (siteSettings singleton).
 */
export async function getSiteSettings(): Promise<SanitySiteSettings | null> {
  try {
    const settings = await sanityClient.fetch<SanitySiteSettings | null>(
      SITE_SETTINGS_QUERY,
      {},
      { next: { revalidate: 60, tags: ["sanity-site-settings"] } }
    );
    return settings || null;
  } catch (err) {
    console.warn("[Sanity API] Error fetching site settings:", err);
    return null;
  }
}

/**
 * Approved testimonials. Empty array when none exist (the proof section then renders nothing).
 */
export async function getTestimonials(): Promise<SanityTestimonial[]> {
  try {
    const items = await sanityClient.fetch<SanityTestimonial[]>(
      TESTIMONIALS_QUERY,
      {},
      { next: { revalidate: 3600, tags: ["sanity-testimonials"] } }
    );
    return Array.isArray(items) ? items : [];
  } catch (err) {
    console.warn("[Sanity API] Error fetching testimonials:", err);
    return [];
  }
}

/**
 * Real author documents only (no fallback), for the team block on /about.
 */
export async function getTeamAuthors(): Promise<SanityAuthor[]> {
  try {
    const authors = await sanityClient.fetch<SanityAuthor[]>(
      ALL_AUTHORS_QUERY,
      {},
      { next: { revalidate: 3600, tags: ["sanity-authors"] } }
    );
    return Array.isArray(authors) ? authors.filter((a) => a?.name) : [];
  } catch (err) {
    console.warn("[Sanity API] Error fetching team authors:", err);
    return [];
  }
}

/**
 * Latest posts in any of the given categories (for "Related reading" on marketing pages).
 */
export async function getPostsInCategories(
  categories: string[],
  limit = 2
): Promise<Pick<SanityPost, "_id" | "title" | "slug" | "excerpt" | "category">[]> {
  if (categories.length === 0) return [];
  try {
    const posts = await sanityClient.fetch<Pick<SanityPost, "_id" | "title" | "slug" | "excerpt" | "category">[]>(
      POSTS_IN_CATEGORIES_QUERY,
      { categories: categories.map((c) => c.toLowerCase()), limit },
      { next: { revalidate: 3600, tags: ["sanity-posts"] } }
    );
    return Array.isArray(posts) ? posts.filter((p) => p?.slug?.current) : [];
  } catch (err) {
    console.warn("[Sanity API] Error fetching posts in categories:", err);
    return [];
  }
}
