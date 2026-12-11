import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import type { Metadata } from "next";
import { createClient } from "@sanity/client";
import { apiVersion, dataset, projectId } from "@/lib/sanity/client";
import { DEFAULT_SEO_SETTINGS } from "./seo-defaults";
import type { PageSeoEntry, SeoSettings } from "./seo-types";
import { DEFAULT_OG_IMAGES, SITE_LOCALE, SITE_NAME } from "./site";

const DATA_DIR = path.join(process.cwd(), "data");
const SETTINGS_PATH = path.join(DATA_DIR, "seo-settings.json");
const TMP_SETTINGS_PATH = path.join(os.tmpdir(), "dizitalgrow-seo-settings.json");
const PUBLIC_DIR = path.join(process.cwd(), "public");
const SANITY_DOC_ID = "dizitalgrow-seo-settings";

const globalForSeo = globalThis as unknown as {
  __dgSeoSettings?: SeoSettings;
};

function getSanityWriteClient() {
  const token = process.env.SANITY_API_TOKEN;
  if (!token) return null;
  return createClient({
    projectId,
    dataset,
    apiVersion,
    token,
    useCdn: false,
  });
}

function mergeSettings(raw: Partial<SeoSettings> | null | undefined): SeoSettings {
  if (!raw) return DEFAULT_SEO_SETTINGS;
  return {
    updatedAt: raw.updatedAt || DEFAULT_SEO_SETTINGS.updatedAt,
    global: { ...DEFAULT_SEO_SETTINGS.global, ...(raw.global || {}) },
    pages:
      Array.isArray(raw.pages) && raw.pages.length > 0
        ? raw.pages
        : DEFAULT_SEO_SETTINGS.pages,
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
  // 1. Sanity CMS persistence (always read fresh when SANITY_API_TOKEN is configured)
  const sanityWrite = getSanityWriteClient();
  if (sanityWrite) {
    try {
      const doc = await sanityWrite.fetch<{ payload?: string } | null>(
        `*[_id == $id][0]{ payload }`,
        { id: SANITY_DOC_ID }
      );
      if (doc?.payload) {
        return mergeSettings(JSON.parse(doc.payload) as Partial<SeoSettings>);
      }
    } catch {
      // Fall through to local/tmp fallback
    }
  }

  // 2. In-memory hot cache (for local / single-instance fallback without Sanity)
  if (globalForSeo.__dgSeoSettings) {
    return globalForSeo.__dgSeoSettings;
  }

  // 3. /tmp override (serverless writable fallback)
  try {
    const tmpContent = await fs.readFile(TMP_SETTINGS_PATH, "utf8");
    const parsed = mergeSettings(JSON.parse(tmpContent) as Partial<SeoSettings>);
    globalForSeo.__dgSeoSettings = parsed;
    return parsed;
  } catch {
    // Ignore if not present
  }

  // 4. Project data/seo-settings.json
  try {
    const content = await fs.readFile(SETTINGS_PATH, "utf8");
    const parsed = mergeSettings(JSON.parse(content) as Partial<SeoSettings>);
    globalForSeo.__dgSeoSettings = parsed;
    return parsed;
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

export interface SaveSeoResult {
  settings: SeoSettings;
  storage: "sanity" | "filesystem" | "tmp";
}

export async function saveDynamicSeoSettings(
  nextSettings: SeoSettings
): Promise<SaveSeoResult> {
  const merged = mergeSettings({
    ...nextSettings,
    updatedAt: new Date().toISOString(),
  });

  globalForSeo.__dgSeoSettings = merged;
  const serialized = JSON.stringify(merged, null, 2);

  // 1. Try Sanity if SANITY_API_TOKEN is configured
  const sanityWrite = getSanityWriteClient();
  if (sanityWrite) {
    await sanityWrite.createOrReplace({
      _id: SANITY_DOC_ID,
      _type: "seoSettings",
      payload: serialized,
      updatedAt: merged.updatedAt,
    });
    return { settings: merged, storage: "sanity" };
  }

  // 2. Try project data/seo-settings.json (works locally & on persistent Node/VPS)
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(SETTINGS_PATH, serialized, "utf8");
    try {
      await fs.mkdir(PUBLIC_DIR, { recursive: true });
      await fs.writeFile(path.join(PUBLIC_DIR, "llms.txt"), merged.aiSearch.llmsTxt, "utf8");
      await fs.writeFile(
        path.join(PUBLIC_DIR, "llms-full.txt"),
        buildLlmsFullTxt(merged),
        "utf8"
      );
    } catch {
      // public/ may be read-only; /llms.txt & /llms-full.txt route handlers serve live data
    }
    return { settings: merged, storage: "filesystem" };
  } catch {
    // 3. Fallback to /tmp on read-only serverless filesystems (e.g. Vercel)
    await fs.writeFile(TMP_SETTINGS_PATH, serialized, "utf8");
    return { settings: merged, storage: "tmp" };
  }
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
  return pagePath.startsWith("/")
    ? pagePath.replace(/\/+$/, "")
    : `/${pagePath.replace(/\/+$/, "")}`;
}

function stripBrandSuffix(rawTitle: string): string {
  return rawTitle
    .replace(/\s*\|\s*DizitalGrow\s*$/i, "")
    .replace(/\s*—\s*DizitalGrow\s*$/i, "")
    .trim();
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
  const rawTitle = override?.title || fallback.title;
  const isHome = normalized === "/";
  const cleanTitle = isHome ? rawTitle : stripBrandSuffix(rawTitle);
  const fullSocialTitle = isHome
    ? rawTitle
    : rawTitle.includes("DizitalGrow")
      ? rawTitle
      : `${cleanTitle} | ${settings.schema.name || SITE_NAME}`;
  const description = override?.description || fallback.description;
  const canonical =
    override?.canonicalUrl ||
    (normalized === "/" ? baseUrl : `${baseUrl}${normalized}`);
  const ogImageUrl = override?.ogImage || fallback.image || settings.global.defaultOgImage;
  const images = ogImageUrl
    ? [{ url: ogImageUrl, width: 1200, height: 630, alt: fallback.imageAlt || fullSocialTitle }]
    : DEFAULT_OG_IMAGES;
  const noIndex = override ? override.noIndex : Boolean(fallback.noindex);
  const keywords =
    override?.keywords && override.keywords.length > 0
      ? override.keywords
      : fallback.keywords;
  const twitterHandle = settings.global.twitterHandle || undefined;

  return {
    title: isHome ? { absolute: cleanTitle } : cleanTitle,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: { canonical },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title: fullSocialTitle,
      description,
      url: canonical,
      siteName: settings.schema.name || SITE_NAME,
      locale: SITE_LOCALE,
      type: fallback.type || "website",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: fullSocialTitle,
      description,
      ...(twitterHandle ? { site: twitterHandle, creator: twitterHandle } : {}),
      ...(ogImageUrl ? { images: [ogImageUrl] } : {}),
    },
  };
}
