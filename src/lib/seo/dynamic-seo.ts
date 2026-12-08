import { promises as fs } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { DEFAULT_SEO_SETTINGS } from "./seo-defaults";
import type { PageSeoEntry, SeoSettings } from "./seo-types";
import { DEFAULT_OG_IMAGES, SITE_LOCALE, SITE_NAME } from "./site";

const DATA_DIR = path.join(process.cwd(), "data");
const SETTINGS_PATH = path.join(DATA_DIR, "seo-settings.json");
const PUBLIC_DIR = path.join(process.cwd(), "public");

function mergeSettings(raw: Partial<SeoSettings> | null | undefined): SeoSettings {
  if (!raw) return DEFAULT_SEO_SETTINGS;
  return {
    updatedAt: raw.updatedAt || DEFAULT_SEO_SETTINGS.updatedAt,
    global: { ...DEFAULT_SEO_SETTINGS.global, ...(raw.global || {}) },
    pages: Array.isArray(raw.pages) && raw.pages.length > 0 ? raw.pages : DEFAULT_SEO_SETTINGS.pages,
    keywords: Array.isArray(raw.keywords) ? raw.keywords : DEFAULT_SEO_SETTINGS.keywords,
    aiSearch: {
      ...DEFAULT_SEO_SETTINGS.aiSearch,
      ...(raw.aiSearch || {}),
      bots:
        Array.isArray(raw.aiSearch?.bots) && raw.aiSearch.bots.length > 0
          ? raw.aiSearch.bots
          : DEFAULT_SEO_SETTINGS.aiSearch.bots,
      faqs: Array.isArray(raw.aiSearch?.faqs)
        ? raw.aiSearch.faqs
        : DEFAULT_SEO_SETTINGS.aiSearch.faqs,
    },
    schema: { ...DEFAULT_SEO_SETTINGS.schema, ...(raw.schema || {}) },
    robots: { ...DEFAULT_SEO_SETTINGS.robots, ...(raw.robots || {}) },
  };
}

export async function getDynamicSeoSettings(): Promise<SeoSettings> {
  try {
    const content = await fs.readFile(SETTINGS_PATH, "utf8");
    const parsed = JSON.parse(content) as Partial<SeoSettings>;
    return mergeSettings(parsed);
  } catch {
    return DEFAULT_SEO_SETTINGS;
  }
}

export function buildLlmsFullTxt(settings: SeoSettings): string {
  const base = settings.aiSearch.llmsTxt.trim();
  const faqSection =
    settings.aiSearch.faqs.length > 0
      ? [
          "",
          "## Frequently Asked Questions (AI Grounding)",
          ...settings.aiSearch.faqs.map(
            (faq) => `### [${faq.category}] ${faq.question}\n${faq.answer}`
          ),
        ].join("\n\n")
      : "";

  const servicesSection =
    settings.pages.length > 0
      ? [
          "",
          "## Indexed Service & Solution Pages",
          ...settings.pages
            .filter((p) => !p.noIndex)
            .map(
              (p) =>
                `- **${p.label}** (${p.canonicalUrl || `${settings.global.baseUrl}${p.path}`}): ${p.description}`
            ),
        ].join("\n")
      : "";

  return `${base}\n${servicesSection}\n${faqSection}\n`;
}

export async function saveDynamicSeoSettings(nextSettings: SeoSettings): Promise<SeoSettings> {
  const merged = mergeSettings({
    ...nextSettings,
    updatedAt: new Date().toISOString(),
  });

  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(SETTINGS_PATH, JSON.stringify(merged, null, 2), "utf8");

  // Sync /llms.txt and /llms-full.txt to public/
  try {
    await fs.mkdir(PUBLIC_DIR, { recursive: true });
    await fs.writeFile(path.join(PUBLIC_DIR, "llms.txt"), merged.aiSearch.llmsTxt, "utf8");
    await fs.writeFile(
      path.join(PUBLIC_DIR, "llms-full.txt"),
      buildLlmsFullTxt(merged),
      "utf8"
    );
  } catch {
    // Read-only filesystem fallback handled by route handlers if needed
  }

  return merged;
}

export interface PageSeoFallback {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
  keywords?: string[];
}

export function normalizePagePath(pagePath: string): string {
  if (!pagePath || pagePath === "/") return "/";
  return pagePath.startsWith("/") ? pagePath.replace(/\/+$/, "") : `/${pagePath.replace(/\/+$/, "")}`;
}

export async function getDynamicPageSeo(
  pagePath: string,
  fallback: PageSeoFallback
): Promise<Metadata> {
  const settings = await getDynamicSeoSettings();
  const normalized = normalizePagePath(pagePath);
  const override: PageSeoEntry | undefined = settings.pages.find(
    (p) => normalizePagePath(p.path) === normalized
  );

  const baseUrl = (settings.global.baseUrl || "https://dizitalgrow.in").replace(/\/+$/, "");
  const title = override?.title || fallback.title;
  const description = override?.description || fallback.description;
  const canonical =
    override?.canonicalUrl ||
    (normalized === "/" ? baseUrl : `${baseUrl}${normalized}`);
  const ogImageUrl = override?.ogImage || fallback.image || settings.global.defaultOgImage;
  const images = ogImageUrl
    ? [{ url: ogImageUrl, width: 1200, height: 630, alt: fallback.imageAlt || title }]
    : DEFAULT_OG_IMAGES;
  const noIndex = override ? override.noIndex : Boolean(fallback.noindex);
  const keywords =
    override?.keywords && override.keywords.length > 0
      ? override.keywords
      : fallback.keywords;
  const twitterHandle = settings.global.twitterHandle || undefined;

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: { canonical },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: settings.schema.name || SITE_NAME,
      locale: SITE_LOCALE,
      type: fallback.type || "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(twitterHandle ? { site: twitterHandle, creator: twitterHandle } : {}),
      ...(ogImageUrl ? { images: [ogImageUrl] } : {}),
    },
  };
}
