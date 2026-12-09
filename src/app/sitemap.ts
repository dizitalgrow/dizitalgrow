import type { MetadataRoute } from "next";
import { getSitemapPosts } from "@/lib/sanity";
import { categoryToSlug } from "@/lib/editorial/category-utils";
import { SERVICE_DETAIL_PAGES } from "@/constants/site-data";
import { SOLUTIONS_DATA } from "@/constants/solutions-data";
import { INDUSTRIES_DATA } from "@/constants/industries-data";
import { TOOL_CATEGORIES, TOOLS_DATA } from "@/constants/tools-data";
import { getDynamicSeoSettings, normalizePagePath } from "@/lib/seo/dynamic-seo";

export const dynamic = "force-dynamic";

type Entry = MetadataRoute.Sitemap[number];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const settings = await getDynamicSeoSettings();
  const baseUrl = (settings.global.baseUrl || "https://dizitalgrow.in").replace(/\/+$/, "");

  const overrideMap = new Map(
    settings.pages.map((p) => [normalizePagePath(p.path), p])
  );

  const buildEntry = (
    path: string,
    defaultFreq: Entry["changeFrequency"],
    defaultPriority: number
  ): Entry | null => {
    const norm = normalizePagePath(path);
    const override = overrideMap.get(norm);
    if (override?.noIndex) return null;

    return {
      url: norm === "/" ? baseUrl : `${baseUrl}${norm}`,
      changeFrequency: override?.changeFrequency || defaultFreq,
      priority: override?.sitemapPriority ?? defaultPriority,
    };
  };

  const staticPaths: [string, Entry["changeFrequency"], number][] = [
    ["/", "weekly", 1.0],
    ["/services", "monthly", 0.95],
    ["/solutions", "monthly", 0.9],
    ["/industries", "monthly", 0.9],
    ["/tools", "monthly", 0.9],
    ["/meta-capi", "monthly", 0.9],
    ["/blog", "daily", 0.9],
    ["/about", "monthly", 0.8],
    ["/work", "monthly", 0.7],
    ["/process", "monthly", 0.7],
    ["/contact", "monthly", 0.85],
    ["/blog/editorial-policy", "yearly", 0.5],
    ["/privacy-policy", "yearly", 0.3],
    ["/terms", "yearly", 0.3],
  ];

  const staticRoutes = staticPaths
    .map(([p, freq, prio]) => buildEntry(p, freq, prio))
    .filter((e): e is Entry => e !== null);

  const dataPaths: [string, Entry["changeFrequency"], number][] = [
    ...Object.keys(SERVICE_DETAIL_PAGES).map(
      (slug): [string, Entry["changeFrequency"], number] => [`/services/${slug}`, "monthly", 0.9]
    ),
    ...Object.keys(SOLUTIONS_DATA).map(
      (slug): [string, Entry["changeFrequency"], number] => [`/solutions/${slug}`, "monthly", 0.8]
    ),
    ...Object.keys(INDUSTRIES_DATA).map(
      (slug): [string, Entry["changeFrequency"], number] => [`/industries/${slug}`, "monthly", 0.8]
    ),
    ...Object.keys(TOOL_CATEGORIES).map(
      (slug): [string, Entry["changeFrequency"], number] => [`/tools/${slug}`, "monthly", 0.7]
    ),
    ...Object.keys(TOOLS_DATA).map(
      (slug): [string, Entry["changeFrequency"], number] => [`/tools/${slug}`, "monthly", 0.8]
    ),
  ];

  const dataRoutes = dataPaths
    .map(([p, freq, prio]) => buildEntry(p, freq, prio))
    .filter((e): e is Entry => e !== null);

  // Custom pages added in Page SEO Studio
  const customRoutes = settings.pages
    .filter((p) => p.isCustom && !p.noIndex)
    .map((p) => buildEntry(p.path, p.changeFrequency, p.sitemapPriority))
    .filter((e): e is Entry => e !== null);

  const posts = await getSitemapPosts();

  const postRoutes: Entry[] = posts.map((post) => {
    const lastModified = post.updatedAt || post._updatedAt || post.publishedAt;
    return {
      url: `${baseUrl}/blog/${post.slug}`,
      ...(lastModified ? { lastModified: new Date(lastModified) } : {}),
      changeFrequency: "monthly",
      priority: 0.75,
    };
  });

  const categoryLatest = new Map<string, number>();
  for (const post of posts) {
    if (!post.category) continue;
    const slug = categoryToSlug(post.category);
    const ts = Date.parse(post.updatedAt || post._updatedAt || post.publishedAt || "") || 0;
    categoryLatest.set(slug, Math.max(categoryLatest.get(slug) ?? 0, ts));
  }
  const categoryRoutes: Entry[] = [...categoryLatest.entries()].map(([slug, ts]) => ({
    url: `${baseUrl}/blog/category/${slug}`,
    ...(ts ? { lastModified: new Date(ts) } : {}),
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  const newest = Math.max(
    0,
    ...categoryLatest.values(),
    ...posts.map((p) => Date.parse(p.updatedAt || p._updatedAt || "") || 0)
  );
  if (newest) {
    const blog = staticRoutes.find((r) => r.url === `${baseUrl}/blog`);
    if (blog) blog.lastModified = new Date(newest);
  }

  const unique = new Map<string, Entry>();
  for (const entry of [
    ...staticRoutes,
    ...dataRoutes,
    ...customRoutes,
    ...postRoutes,
    ...categoryRoutes,
  ]) {
    if (!unique.has(entry.url)) unique.set(entry.url, entry);
  }
  return [...unique.values()];
}
