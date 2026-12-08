import type { MetadataRoute } from "next";
import { getSitemapPosts } from "@/lib/sanity";
import { categoryToSlug } from "@/lib/editorial/category-utils";
import { SERVICE_DETAIL_PAGES } from "@/constants/site-data";
import { SOLUTIONS_DATA } from "@/constants/solutions-data";
import { INDUSTRIES_DATA } from "@/constants/industries-data";
import { TOOL_CATEGORIES, TOOLS_DATA } from "@/constants/tools-data";
import { SITE_URL } from "@/lib/seo/site";

/**
 * Dynamic sitemap. Static and data-driven routes come from the constants;
 * blog posts and categories are read from Sanity (ISR, at most 1 hour old,
 * and refreshed immediately by the Sanity webhook at /api/revalidate).
 *
 * lastmod is only set where a real date exists (posts and their categories).
 * Static pages carry no lastmod rather than a fake "now" date.
 */
export const revalidate = 3600;

type Entry = MetadataRoute.Sitemap[number];

const page = (
  path: string,
  changeFrequency: Entry["changeFrequency"],
  priority: number
): Entry => ({
  url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
  changeFrequency,
  priority,
});

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: Entry[] = [
    page("/", "weekly", 1.0),
    page("/services", "monthly", 0.95),
    page("/solutions", "monthly", 0.9),
    page("/industries", "monthly", 0.9),
    page("/tools", "monthly", 0.9),
    page("/meta-capi", "monthly", 0.9),
    page("/blog", "daily", 0.9),
    page("/about", "monthly", 0.8),
    page("/work", "monthly", 0.7),
    page("/process", "monthly", 0.7),
    page("/contact", "monthly", 0.85),
    page("/blog/editorial-policy", "yearly", 0.5),
    page("/privacy-policy", "yearly", 0.3),
    page("/terms", "yearly", 0.3),
  ];

  const dataRoutes: Entry[] = [
    ...Object.keys(SERVICE_DETAIL_PAGES).map((slug) => page(`/services/${slug}`, "monthly", 0.9)),
    ...Object.keys(SOLUTIONS_DATA).map((slug) => page(`/solutions/${slug}`, "monthly", 0.8)),
    ...Object.keys(INDUSTRIES_DATA).map((slug) => page(`/industries/${slug}`, "monthly", 0.8)),
    ...Object.keys(TOOL_CATEGORIES).map((slug) => page(`/tools/${slug}`, "monthly", 0.7)),
    ...Object.keys(TOOLS_DATA).map((slug) => page(`/tools/${slug}`, "monthly", 0.8)),
  ];

  const posts = await getSitemapPosts();

  const postRoutes: Entry[] = posts.map((post) => {
    const lastModified = post.updatedAt || post._updatedAt || post.publishedAt;
    return {
      url: `${SITE_URL}/blog/${post.slug}`,
      ...(lastModified ? { lastModified: new Date(lastModified) } : {}),
      changeFrequency: "monthly",
      priority: 0.75,
    };
  });

  // Categories that have posts; lastmod = newest post in the category.
  // Case variants ("Meta ads…" vs "Meta Ads…") share one slug and are merged here.
  const categoryLatest = new Map<string, number>();
  for (const post of posts) {
    if (!post.category) continue;
    const slug = categoryToSlug(post.category);
    const ts = Date.parse(post.updatedAt || post._updatedAt || post.publishedAt || "") || 0;
    categoryLatest.set(slug, Math.max(categoryLatest.get(slug) ?? 0, ts));
  }
  const categoryRoutes: Entry[] = [...categoryLatest.entries()].map(([slug, ts]) => ({
    url: `${SITE_URL}/blog/category/${slug}`,
    ...(ts ? { lastModified: new Date(ts) } : {}),
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  // Blog index lastmod = newest post
  const newest = Math.max(0, ...categoryLatest.values(), ...posts.map((p) => Date.parse(p.updatedAt || p._updatedAt || "") || 0));
  if (newest) {
    const blog = staticRoutes.find((r) => r.url === `${SITE_URL}/blog`);
    if (blog) blog.lastModified = new Date(newest);
  }

  const unique = new Map<string, Entry>();
  for (const entry of [...staticRoutes, ...dataRoutes, ...postRoutes, ...categoryRoutes]) {
    if (!unique.has(entry.url)) unique.set(entry.url, entry);
  }
  return [...unique.values()];
}
