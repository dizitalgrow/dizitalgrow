import type { MetadataRoute } from "next";
import { getDynamicSeoSettings } from "@/lib/seo/dynamic-seo";

export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const settings = await getDynamicSeoSettings();
  const baseUrl = (settings.global.baseUrl || "https://dizitalgrow.in").replace(/\/+$/, "");

  const allowed =
    settings.robots.allowedPaths.length > 0 ? settings.robots.allowedPaths : ["/"];
  const disallowed =
    settings.robots.disallowedPaths.length > 0
      ? settings.robots.disallowedPaths
      : ["/api/", "/admin-seo", "/login", "/admin"];

  const aiRules = settings.aiSearch.bots.map((bot) => ({
    userAgent: bot.userAgent,
    ...(settings.aiSearch.globalIngestionEnabled && bot.allowed
      ? { allow: allowed, disallow: disallowed }
      : { disallow: "/" }),
  }));

  return {
    rules: [
      {
        userAgent: "*",
        allow: allowed,
        disallow: disallowed,
        ...(settings.robots.crawlDelay ? { crawlDelay: settings.robots.crawlDelay } : {}),
      },
      ...aiRules,
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
